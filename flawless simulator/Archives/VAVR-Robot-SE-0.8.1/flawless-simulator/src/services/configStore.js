// src/services/configStore.js
export const generateId = () => Math.random().toString(36).substr(2, 9);

export const DEFAULT_COLORS = { chassis:'#3b82f6', dc_motor:'#000000', ultrasonic:'#ef4444', ir_sensor:'#22c55e', grabber:'#06b6d4', buzzer:'#f59e0b', imu:'#a855f7', lcd16x2:'#84cc16', oled128x64:'#0ea5e9', arena_static:'#52525b', arena_prop:'#a855f7' };

export const defaultBuild = () => ({ chassisW:50, chassisH:30, chassisColor:DEFAULT_COLORS.chassis, parts:[
  { id:generateId(), type:'dc_motor', name:'Front Left',  pin:9,  pinDir:7, offsetX:15,  offsetY:-18, angle:0, color:DEFAULT_COLORS.dc_motor },
  { id:generateId(), type:'dc_motor', name:'Back Left',   pin:9,  pinDir:7, offsetX:-15, offsetY:-18, angle:0, color:DEFAULT_COLORS.dc_motor },
  { id:generateId(), type:'dc_motor', name:'Front Right', pin:10, pinDir:4, offsetX:15,  offsetY:18,  angle:0, color:DEFAULT_COLORS.dc_motor },
  { id:generateId(), type:'dc_motor', name:'Back Right',  pin:10, pinDir:4, offsetX:-15, offsetY:18,  angle:0, color:DEFAULT_COLORS.dc_motor },
  { id:generateId(), type:'buzzer',   name:'Horn', pin:8, offsetX:0, offsetY:0, angle:0, color:DEFAULT_COLORS.buzzer } ]});

export const DEFAULT_CONFIG = { leftWidth:45, editorHeight:60, canvasHeight:65, customLabWidth:66, robotX:200, robotY:250, robotAngle:0, baudRate:'9600', krumonMode:false, robotBuild:defaultBuild(), arenaObjects:[] };

export const getConfig = () => { try { const s = localStorage.getItem('flawless-config'); if (s) return { ...DEFAULT_CONFIG, ...JSON.parse(s) }; } catch(e){} return DEFAULT_CONFIG; };
export const saveConfig = (cfg) => localStorage.setItem('flawless-config', JSON.stringify(cfg));

export const defaultCode = `int MOTOR_L_PWM = 9; int MOTOR_L_DIR = 7;\nint MOTOR_R_PWM = 10; int MOTOR_R_DIR = 4;\nint HORN_PIN = 8;\n\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(MOTOR_L_PWM, OUTPUT); pinMode(MOTOR_L_DIR, OUTPUT);\n  pinMode(MOTOR_R_PWM, OUTPUT); pinMode(MOTOR_R_DIR, OUTPUT);\n  pinMode(HORN_PIN, OUTPUT);\n  Serial.println("[LCD]System Online\\\\nReady.");\n}\n\nvoid loop() {\n  Serial.println("[LCD]Driving Forward");\n  digitalWrite(MOTOR_L_DIR, LOW); digitalWrite(MOTOR_R_DIR, LOW);\n  analogWrite(MOTOR_L_PWM, 180); analogWrite(MOTOR_R_PWM, 180);\n  delay(1000);\n  Serial.println("[LCD]Stopped & Honking");\n  analogWrite(MOTOR_L_PWM, 0); analogWrite(MOTOR_R_PWM, 0);\n  digitalWrite(HORN_PIN, HIGH); delay(500); digitalWrite(HORN_PIN, LOW);\n  delay(500);\n}`;