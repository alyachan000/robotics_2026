// src/workers/simulation.worker.js
import { CPU, avrInstruction, AVRTimer, timer0Config, timer1Config, timer2Config, AVRUSART, usart0Config, AVRADC, adcConfig } from 'avr8js';
import Matter from 'matter-js';

const MS = 1000 / 60, CYC = Math.floor(16e6 / 60);
let cpu = null, engine = null, robot = null, arena = [], walls = [], adc = null;
let cfg = null, running = false, baud = 9600;
let drag = null, dragTarget = { x: 0, y: 0 };
let mapPix = null, serialChunk = '', serialLine = '', lcdText = '', lcdDirty = false;
let usStates = {}, grabStates = {}, buzzerFlags = {};
let lastT = 0, acc = 0;

const loadHex = (src, tgt) => { for (const line of src.split('\n')) if (line[0] === ':' && line.substring(7, 9) === '00') { const b = parseInt(line.substring(1, 3), 16), a = parseInt(line.substring(3, 7), 16); for (let i = 0; i < b; i++) tgt[a + i] = parseInt(line.substring(9 + i * 2, 11 + i * 2), 16); } };
const pinPort = (pin) => pin <= 7 ? [0x2B, pin] : pin <= 13 ? [0x25, pin - 8] : [0x28, pin - 14];
const getPinState = (pin) => { const [a, b] = pinPort(pin); return (cpu.data[a] & (1 << b)) !== 0; };
const setExternalPin = (pin, high) => { const [a, b] = pinPort(pin); if (high) cpu.data[a] |= (1 << b); else cpu.data[a] &= ~(1 << b); };
const getPinPWM = (pin) => {
  if (pin === 3 && (cpu.data[0xB0] & (1 << 5))) return cpu.data[0xB4];
  if (pin === 5 && (cpu.data[0x44] & (1 << 5))) return cpu.data[0x48];
  if (pin === 6 && (cpu.data[0x44] & (1 << 7))) return cpu.data[0x47];
  if (pin === 9 && (cpu.data[0x80] & (1 << 7))) return cpu.data[0x88];
  if (pin === 10 && (cpu.data[0x80] & (1 << 5))) return cpu.data[0x8A];
  if (pin === 11 && (cpu.data[0xB0] & (1 << 7))) return cpu.data[0xB3];
  return getPinState(pin) ? 255 : 0;
};

const buildWalls = (w, h) => [
  Matter.Bodies.rectangle(w / 2, 0, w, 20, { isStatic: true }), Matter.Bodies.rectangle(w / 2, h, w, 20, { isStatic: true }),
  Matter.Bodies.rectangle(0, h / 2, 20, h, { isStatic: true }), Matter.Bodies.rectangle(w, h / 2, 20, h, { isStatic: true })
];
const buildRobot = (b, x, y, ang) => {
  const G = -1, w = Math.max(10, b.chassisW), h = Math.max(10, b.chassisH);
  const parts = [Matter.Bodies.rectangle(x, y, w, h, { collisionFilter: { group: G } })];
  b.parts.forEach(p => {
    let pw = 6, ph = 6;
    if (p.type === 'dc_motor') { pw = 14; ph = 6; } else if (p.type === 'ultrasonic') { pw = 6; ph = 12; }
    else if (p.type === 'ir_sensor') { pw = 4; ph = 4; } else if (p.type === 'grabber') { pw = 10; ph = 8; }
    parts.push(Matter.Bodies.rectangle(x + p.offsetX, y + p.offsetY, pw, ph, { angle: (p.angle || 0) * Math.PI / 180, collisionFilter: { group: G } }));
  });
  const r = Matter.Body.create({ parts, frictionAir: 0.1, inertia: Infinity, collisionFilter: { group: G } });
  Matter.Body.setPosition(r, { x, y }); Matter.Body.setAngle(r, ang);
  return r;
};
const buildArena = (objs) => objs.map(o => Matter.Bodies.rectangle(o.x, o.y, Math.max(5, o.w), Math.max(5, o.h), { isStatic: o.isStatic, angle: (o.angle || 0) * Math.PI / 180, friction: 0.5, restitution: 0.2, plugin: { id: o.id, isPickable: !!o.isPickable } }));

const raycast = (sx, sy, angRad, maxD) => {
  const valid = Matter.Composite.allBodies(engine.world).filter(b => b !== robot && !robot.parts.includes(b) && !b.isSensor);
  for (let d = 5; d <= maxD; d += 5) {
    if (Matter.Query.point(valid, { x: sx + Math.cos(angRad) * d, y: sy + Math.sin(angRad) * d }).length > 0) return d;
  }
  return maxD;
};
const partGlobal = (p, reach = 0) => {
  const c = Math.cos(robot.angle), s = Math.sin(robot.angle);
  const lx = p.offsetX + Math.cos((p.angle || 0) * Math.PI / 180) * reach, ly = p.offsetY + Math.sin((p.angle || 0) * Math.PI / 180) * reach;
  return [robot.position.x + lx * c - ly * s, robot.position.y + lx * s + ly * c];
};

const runCycles = () => {
  const usDefs = cfg.robotBuild.parts.filter(p => p.type === 'ultrasonic').map(p => { const [a, b] = pinPort(p.pinTrig); return { id: p.id, a, m: 1 << b, echo: p.pinEcho, max: p.range || 400, p }; });
  for (let i = 0; i < CYC; i++) {
    avrInstruction(cpu); cpu.tick();
    const cycle = cpu.cycles;
    if (i % 64 === 0) for (const sd of usDefs) {
      const high = (cpu.data[sd.a] & sd.m) !== 0;
      const st = usStates[sd.id] || { lastTrig: false, s: 0, e: 0, dist: sd.max };
      if (high && !st.lastTrig) {
        const [sx, sy] = partGlobal(sd.p);
        st.dist = raycast(sx, sy, robot.angle + (sd.p.angle || 0) * Math.PI / 180, sd.max);
        st.s = cycle + 7200; st.e = st.s + st.dist * 58 * 16;
      }
      st.lastTrig = high; usStates[sd.id] = st;
    }
    if (i % 16 === 0) for (const sd of usDefs) {
      const st = usStates[sd.id]; if (st) setExternalPin(sd.echo, cycle >= st.s && cycle <= st.e);
    }
  }
};

const applyActuators = () => {
  let lvx = 0, lvy = 0, av = 0;
  const ui = {};
  const rc = Math.cos(robot.angle), rs = Math.sin(robot.angle);
  for (const p of cfg.robotBuild.parts) {
    if (p.type === 'dc_motor') {
      let power = getPinPWM(p.pin) / 255;
      if (p.pinDir !== undefined && getPinState(p.pinDir)) power = -power;
      ui[p.id] = power > 0 ? { c: 'fwd', o: 0.4 + Math.abs(power) * 0.6 } : power < 0 ? { c: 'rev', o: 0.4 + Math.abs(power) * 0.6 } : { c: 'off', o: 1 };
      if (power !== 0) {
        const a = (p.angle || 0) * Math.PI / 180, fx = Math.cos(a) * power, fy = Math.sin(a) * power;
        lvx += fx; lvy += fy; av += (p.offsetX * fy - p.offsetY * fx) * 0.0032;
      }
    } else if (p.type === 'buzzer') {
      const high = getPinState(p.pin); buzzerFlags[p.id] = high;
      ui[p.id] = { c: high ? 'buzz' : 'off', o: 1 };
    } else if (p.type === 'ir_sensor') {
      const [sx, sy] = partGlobal(p); let det = false, gray = 255, dist = 40;
      if (p.irMode === 'object') {
        const valid = Matter.Composite.allBodies(engine.world).filter(b => b !== robot && !robot.parts.includes(b) && !b.isSensor);
        const a = robot.angle + (p.angle || 0) * Math.PI / 180;
        for (let d = 0; d <= 40; d += 5) if (Matter.Query.point(valid, { x: sx + Math.cos(a) * d, y: sy + Math.sin(a) * d }).length > 0) { dist = d; det = true; break; }
      } else if (mapPix) {
        const px = Math.floor(sx), py = Math.floor(sy);
        if (px >= 0 && px < mapPix.w && py >= 0 && py < mapPix.h) {
          const idx = (py * mapPix.w + px) * 4;
          gray = 0.299 * mapPix.data[idx] + 0.587 * mapPix.data[idx + 1] + 0.114 * mapPix.data[idx + 2];
        }
        det = gray < 128;
      }
      if (p.pin >= 14) adc.channelValues[p.pin - 14] = p.irMode === 'object' ? ((40 - dist) / 40) * 5 : ((255 - gray) / 255) * 5;
      else setExternalPin(p.pin, det);
      ui[p.id] = { c: det ? 'fwd' : 'off', o: 1 };
    } else if (p.type === 'imu') {
      if (p.pin >= 14) adc.channelValues[p.pin - 14] = ((((robot.angle + (p.angle || 0) * Math.PI / 180) * 180 / Math.PI) % 360 + 360) % 360 / 360) * 5;
      ui[p.id] = { c: 'imu', o: 1 };
    } else if (p.type === 'ultrasonic') {
      const st = usStates[p.id];
      ui[p.id] = { c: st && cpu.cycles >= st.s && cpu.cycles <= st.e ? 'rev' : 'off', o: 1 };
    } else if (p.type === 'grabber') {
      const high = getPinState(p.pin);
      const st = grabStates[p.id] || { isHigh: false, cons: null, target: null, m: 1, g: 0 };
      if (high && !st.isHigh) {
        const [tx, ty] = partGlobal(p, 20);
        const hits = Matter.Query.region(Matter.Composite.allBodies(engine.world).filter(b => b.plugin && b.plugin.isPickable && !b.isStatic), { min: { x: tx - 10, y: ty - 10 }, max: { x: tx + 10, y: ty + 10 } });
        if (hits.length) {
          const t = hits[0]; st.target = t; st.m = t.mass; st.g = t.collisionFilter.group;
          Matter.Body.setMass(t, 0.0001); t.collisionFilter.group = -1;
          const [bx, by] = partGlobal(p);
          const tc = Math.cos(-t.angle), ts = Math.sin(-t.angle), dx = bx - tx, dy = by - ty;
          const c1 = Matter.Constraint.create({ bodyA: robot, bodyB: t, pointA: { x: p.offsetX + Math.cos((p.angle || 0) * Math.PI / 180) * 20, y: p.offsetY + Math.sin((p.angle || 0) * Math.PI / 180) * 20 }, pointB: { x: 0, y: 0 }, stiffness: 1, length: 0 });
          const c2 = Matter.Constraint.create({ bodyA: robot, bodyB: t, pointA: { x: p.offsetX, y: p.offsetY }, pointB: { x: dx * tc - dy * ts, y: dx * ts + dy * tc }, stiffness: 1, length: 0 });
          Matter.World.add(engine.world, [c1, c2]); st.cons = [c1, c2];
        }
      } else if (!high && st.isHigh && st.cons) {
        Matter.World.remove(engine.world, st.cons);
        Matter.Body.setMass(st.target, st.m); st.target.collisionFilter.group = st.g || 0;
        st.cons = null; st.target = null;
      }
      st.isHigh = high; grabStates[p.id] = st;
      ui[p.id] = { c: st.cons ? 'hold' : high ? 'high' : 'off', o: 1 };
    }
  }
  if (lvx || lvy || av) {
    Matter.Body.setVelocity(robot, { x: lvx * rc - lvy * rs, y: lvx * rs + lvy * rc });
    Matter.Body.setAngle(robot, robot.angle + av);
  } else Matter.Body.setVelocity(robot, { x: 0, y: 0 });
  return ui;
};

let pendingUI = {};
const tick = () => {
  runCycles();
  pendingUI = applyActuators();
  Matter.Engine.update(engine, MS);
  if (drag) {
    const body = drag.kind === 'robot' ? robot : arena[drag.i];
    if (body) { Matter.Body.setPosition(body, dragTarget); Matter.Body.setVelocity(body, { x: 0, y: 0 }); Matter.Body.setAngularVelocity(body, 0); }
  }
};

const emit = (committed) => {
  self.postMessage({
    type: 'TICK', serial: serialChunk, lcd: lcdDirty ? lcdText : undefined, portB: cpu ? cpu.data[0x25] : 0,
    robot: { x: robot.position.x, y: robot.position.y, angle: robot.angle },
    arena: arena.map(b => ({ x: b.position.x, y: b.position.y, angle: b.angle })),
    ui: pendingUI, us: Object.fromEntries(Object.entries(usStates).map(([k, v]) => [k, v.dist])),
    buz: buzzerFlags, grab: Object.fromEntries(Object.entries(grabStates).map(([k, v]) => [k, !!v.cons])),
    committed
  });
  serialChunk = ''; lcdDirty = false;
};

const loop = () => {
  if (!running) return;
  const now = performance.now(); acc += Math.min(now - lastT, 1000); lastT = now;
  let committed = null;
  while (acc >= MS) { tick(); acc -= MS; }
  emit(committed);
  setTimeout(loop, 0);
};

self.onmessage = (e) => {
  const { type, payload } = e.data;
  if (type === 'INIT') {
    cfg = payload.config;
    engine = Matter.Engine.create({ positionIterations: 16, velocityIterations: 16 });
    engine.world.gravity.y = 0;
    walls = buildWalls(payload.width, payload.height);
    robot = buildRobot(cfg.robotBuild, cfg.robotX ?? 200, cfg.robotY ?? 250, cfg.robotAngle ?? 0);
    arena = buildArena(cfg.arenaObjects || []);
    Matter.World.add(engine.world, [...walls, robot, ...arena]);
  }
  if (type === 'RESIZE') { Matter.World.remove(engine.world, walls); walls = buildWalls(payload.width, payload.height); Matter.World.add(engine.world, walls); }
  if (type === 'UPDATE_CONFIG') {
    const x = robot.position.x, y = robot.position.y, a = robot.angle;
    Matter.World.remove(engine.world, robot);
    cfg = payload.config; robot = buildRobot(cfg.robotBuild, x, y, a);
    Matter.World.add(engine.world, robot);
  }
  if (type === 'ARENA_REBUILD') {
    Matter.World.remove(engine.world, arena);
    arena = buildArena(payload.objects); cfg.arenaObjects = payload.objects;
    Matter.World.add(engine.world, arena);
  }
  if (type === 'MAP_PIXELS') mapPix = { data: payload.data, w: payload.w, h: payload.h };
  if (type === 'SET_BAUD') baud = payload.baud;
  if (type === 'TELEPORT') { Matter.Body.setPosition(robot, { x: payload.x, y: payload.y }); Matter.Body.setAngle(robot, payload.angle); Matter.Body.setVelocity(robot, { x: 0, y: 0 }); Matter.Body.setAngularVelocity(robot, 0); }
  if (type === 'DRAG_START') { drag = payload; }
  if (type === 'DRAG_MOVE') dragTarget = { x: payload.x, y: payload.y };
  if (type === 'DRAG_END') {
    const committed = drag ? (drag.kind === 'robot'
      ? { kind: 'robot', x: robot.position.x, y: robot.position.y, angle: robot.angle }
      : { kind: 'arena', i: drag.i, x: arena[drag.i].position.x, y: arena[drag.i].position.y, angle: arena[drag.i].angle }) : null;
    drag = null; emit(committed);
  }
  if (type === 'FLASH_AND_RUN') {
    const program = new Uint16Array(16384); loadHex(payload.hex, new Uint8Array(program.buffer));
    cpu = new CPU(program);
    new AVRTimer(cpu, timer0Config); new AVRTimer(cpu, timer1Config); new AVRTimer(cpu, timer2Config);
    adc = new AVRADC(cpu, adcConfig);
    const usart = new AVRUSART(cpu, usart0Config, 16e6);
    usStates = {}; grabStates = {}; buzzerFlags = {}; serialChunk = ''; serialLine = ''; lcdText = '';
    usart.onByteTransmit = (byte) => {
      if (byte === 13) return;
      const u2 = (cpu.data[0xC0] & 2) ? 8 : 16, ubrr = cpu.data[0xC4] | (cpu.data[0xC5] << 8);
      if (Math.abs(Math.round(16e6 / (u2 * (ubrr + 1))) - baud) / baud > 0.05) return;
      const ch = String.fromCharCode(byte); serialChunk += ch;
      if (byte === 10) { if (serialLine.startsWith('[LCD]')) { lcdText = serialLine.substring(5).replace(/\\n/g, '\n'); lcdDirty = true; } serialLine = ''; }
      else serialLine += ch;
    };
    running = true; lastT = performance.now(); acc = 0; loop();
  }
  if (type === 'STOP') {
    running = false;
    Object.values(grabStates).forEach(st => { if (st.cons) { Matter.World.remove(engine.world, st.cons); Matter.Body.setMass(st.target, st.m); st.target.collisionFilter.group = st.g || 0; } });
    grabStates = {}; buzzerFlags = {};
    Matter.Body.setVelocity(robot, { x: 0, y: 0 });
    arena.forEach(b => { if (!b.isStatic) Matter.Body.setVelocity(b, { x: 0, y: 0 }); });
  }
  if (type === 'RESET') {
    Matter.World.remove(engine.world, arena); arena = buildArena(cfg.arenaObjects || []); Matter.World.add(engine.world, arena);
    Matter.Body.setPosition(robot, { x: cfg.robotX ?? 200, y: cfg.robotY ?? 250 }); Matter.Body.setAngle(robot, cfg.robotAngle ?? 0);
    Matter.Body.setVelocity(robot, { x: 0, y: 0 }); Matter.Body.setAngularVelocity(robot, 0);
    serialChunk = ''; lcdText = ''; lcdDirty = true; usStates = {};
  }
};