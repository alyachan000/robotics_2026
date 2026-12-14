// src/workers/simulation.worker.js
import { CPU, avrInstruction, AVRTimer, timer0Config, timer1Config, timer2Config, AVRUSART, usart0Config, AVRADC, adcConfig } from 'avr8js';
import Matter from 'matter-js';

let cpu = null;
let engine = null;
let robot = null;
let arenaBodies = [];
let isRunning = false;

const TICK_RATE = 60;
const MS_PER_TICK = 1000 / TICK_RATE;
const CPU_CYCLES_PER_TICK = Math.floor(16000000 / TICK_RATE);

let lastTime = 0;
let accumulator = 0;
let serialBuffer = '';
let config = null;

// Pin state helpers
const getPinState = (cpu, pin) => {
  let portAddr, bit;
  if (pin >= 0 && pin <= 7) { portAddr = 0x2B; bit = pin; }
  else if (pin >= 8 && pin <= 13) { portAddr = 0x25; bit = pin - 8; }
  else if (pin >= 14 && pin <= 19) { portAddr = 0x28; bit = pin - 14; }
  else { return false; }
  return (cpu.data[portAddr] & (1 << bit)) !== 0;
};

const getPinPWM = (cpu, pin) => {
  if (pin === 3) { if (cpu.data[0xB0] & (1 << 5)) return cpu.data[0xB4]; }
  else if (pin === 5) { if (cpu.data[0x44] & (1 << 5)) return cpu.data[0x48]; }
  else if (pin === 6) { if (cpu.data[0x44] & (1 << 7)) return cpu.data[0x47]; }
  else if (pin === 9) { if (cpu.data[0x80] & (1 << 7)) return cpu.data[0x88]; }
  else if (pin === 10) { if (cpu.data[0x80] & (1 << 5)) return cpu.data[0x8A]; }
  else if (pin === 11) { if (cpu.data[0xB0] & (1 << 7)) return cpu.data[0xB3]; }
  return getPinState(cpu, pin) ? 255 : 0;
};

const loadHex = (source, target) => {
  for (const line of source.split('\n')) {
    if (line[0] === ':' && line.substring(7, 9) === '00') {
      const bytes = parseInt(line.substring(1, 3), 16);
      const addr = parseInt(line.substring(3, 7), 16);
      for (let i = 0; i < bytes; i++) {
        target[addr + i] = parseInt(line.substring(9 + i * 2, 11 + i * 2), 16);
      }
    }
  }
};

const buildRobot = (buildConfig, x = 200, y = 250, angle = 0) => {
  const w = Math.max(10, buildConfig.chassisW || 50);
  const h = Math.max(10, buildConfig.chassisH || 30);
  const ROBOT_GROUP = -1;

  const chassis = Matter.Bodies.rectangle(x, y, w, h, {
    render: { fillStyle: buildConfig.chassisColor || '#3b82f6' },
    collisionFilter: { group: ROBOT_GROUP }
  });

  const partsArray = [chassis];
  buildConfig.parts.forEach(p => {
    const pAngleRad = (p.angle || 0) * (Math.PI / 180);
    let pW = 6, pH = 6;
    if (p.type === 'dc_motor') { pW = 14; pH = 6; }
    else if (p.type === 'ultrasonic') { pW = 6; pH = 12; }
    else if (p.type === 'ir_sensor') { pW = 4; pH = 4; }
    else if (p.type === 'grabber') { pW = 10; pH = 8; }

    partsArray.push(Matter.Bodies.rectangle(x + p.offsetX, y + p.offsetY, pW, pH, {
      angle: pAngleRad,
      render: { fillStyle: p.color || '#000000' },
      collisionFilter: { group: ROBOT_GROUP }
    }));
  });

  const robotBody = Matter.Body.create({
    parts: partsArray,
    frictionAir: 0.1,
    inertia: Infinity,
    collisionFilter: { group: ROBOT_GROUP }
  });

  Matter.Body.setPosition(robotBody, { x, y });
  Matter.Body.setAngle(robotBody, angle);

  return robotBody;
};

const buildArena = (objects) => {
  return objects.map(obj => {
    const w = Math.max(5, obj.w || 20);
    const h = Math.max(5, obj.h || 20);
    return Matter.Bodies.rectangle(obj.x, obj.y, w, h, {
      isStatic: obj.isStatic,
      angle: (obj.angle || 0) * (Math.PI / 180),
      friction: 0.5,
      restitution: 0.2,
      render: { fillStyle: obj.color || (obj.isStatic ? '#52525b' : '#a855f7') }
    });
  });
};

const applyMotorForces = () => {
  if (!cpu || !robot || !config) return;

  let localVx = 0;
  let localVy = 0;
  let angularVelocity = 0;

  config.robotBuild.parts.forEach(part => {
    if (part.type === 'dc_motor') {
      const pwmVal = getPinPWM(cpu, part.pin);
      let power = pwmVal / 255.0;
      if (part.pinDir !== undefined && getPinState(cpu, part.pinDir)) {
        power = -power;
      }

      if (Math.abs(power) > 0) {
        const pAngleRad = (part.angle || 0) * (Math.PI / 180);
        const forceX = Math.cos(pAngleRad) * 1 * power;
        const forceY = Math.sin(pAngleRad) * 1 * power;
        localVx += forceX;
        localVy += forceY;

        const torque = (part.offsetX * forceY) - (part.offsetY * forceX);
        angularVelocity += torque * 0.0032;
      }
    }
  });

  if (localVx !== 0 || localVy !== 0 || angularVelocity !== 0) {
    const globalVx = localVx * Math.cos(robot.angle) - localVy * Math.sin(robot.angle);
    const globalVy = localVx * Math.sin(robot.angle) + localVy * Math.cos(robot.angle);

    Matter.Body.setVelocity(robot, { x: globalVx, y: globalVy });
    Matter.Body.setAngle(robot, robot.angle + angularVelocity);
  } else {
    Matter.Body.setVelocity(robot, { x: 0, y: 0 });
  }
};

const runLoop = () => {
  if (!isRunning) return;

  const now = performance.now();
  const delta = now - lastTime;
  lastTime = now;
  accumulator += delta;

  if (accumulator > 1000) accumulator = 1000;

  while (accumulator >= MS_PER_TICK) {
    for (let i = 0; i < CPU_CYCLES_PER_TICK; i++) {
      avrInstruction(cpu);
      cpu.tick();
    }

    applyMotorForces();
    Matter.Engine.update(engine, MS_PER_TICK);
    accumulator -= MS_PER_TICK;
  }

  self.postMessage({
    type: 'STATE_UPDATE',
    robot: {
      x: robot.position.x,
      y: robot.position.y,
      angle: robot.angle
    },
    serial: serialBuffer,
    portB: cpu.data[0x25]
  });

  serialBuffer = '';
  setTimeout(runLoop, 0);
};

self.onmessage = (e) => {
  const { type, payload } = e.data;

  if (type === 'INIT') {
    config = payload.config;
    engine = Matter.Engine.create({ positionIterations: 16, velocityIterations: 16 });
    engine.world.gravity.y = 0;

    const width = payload.width || 800;
    const height = payload.height || 600;

    const walls = [
      Matter.Bodies.rectangle(width / 2, 0, width, 20, { isStatic: true, render: { fillStyle: '#52525b' } }),
      Matter.Bodies.rectangle(width / 2, height, width, 20, { isStatic: true, render: { fillStyle: '#52525b' } }),
      Matter.Bodies.rectangle(0, height / 2, 20, height, { isStatic: true, render: { fillStyle: '#52525b' } }),
      Matter.Bodies.rectangle(width, height / 2, 20, height, { isStatic: true, render: { fillStyle: '#52525b' } })
    ];

    robot = buildRobot(config.robotBuild, config.robotX || 200, config.robotY || 250, config.robotAngle || 0);
    arenaBodies = buildArena(config.arenaObjects || []);

    Matter.World.add(engine.world, [...walls, robot, ...arenaBodies]);

    self.postMessage({ type: 'INIT_COMPLETE' });
  }

  if (type === 'FLASH_AND_RUN') {
    const { hexData } = payload;
    const program = new Uint16Array(16384);
    loadHex(hexData, new Uint8Array(program.buffer));

    cpu = new CPU(program);
    new AVRTimer(cpu, timer0Config);
    new AVRTimer(cpu, timer1Config);
    new AVRTimer(cpu, timer2Config);
    const usart = new AVRUSART(cpu, usart0Config, 16e6);
    new AVRADC(cpu, adcConfig);

    usart.onByteTransmit = (byte) => {
      if (byte === 13) return;
      serialBuffer += String.fromCharCode(byte);
    };

    isRunning = true;
    lastTime = performance.now();
    accumulator = 0;
    serialBuffer = '';
    runLoop();
  }

  if (type === 'STOP') {
    isRunning = false;
    if (robot) Matter.Body.setVelocity(robot, { x: 0, y: 0 });
  }

  if (type === 'UPDATE_CONFIG') {
    config = payload.config;
  }
};