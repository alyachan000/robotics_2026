// src/services/compiler.js
const KRUMON_LIB = `
#define Binary_h
#include <Arduino.h>
#include <stdarg.h>

#define KRUMON_MOTOR_L_PWM 9
#define KRUMON_MOTOR_L_DIR 7
#define KRUMON_MOTOR_R_PWM 10
#define KRUMON_MOTOR_R_DIR 4
#define KRUMON_BUZZER 8
#define KRUMON_GRABBER 5

void _krumon_init() {
  pinMode(KRUMON_MOTOR_L_PWM, OUTPUT); pinMode(KRUMON_MOTOR_L_DIR, OUTPUT);
  pinMode(KRUMON_MOTOR_R_PWM, OUTPUT); pinMode(KRUMON_MOTOR_R_DIR, OUTPUT);
  pinMode(KRUMON_BUZZER, OUTPUT);
  pinMode(KRUMON_GRABBER, OUTPUT);
}
void sleep(int ms) { delay(ms); }
void fd(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, LOW); digitalWrite(KRUMON_MOTOR_R_DIR, LOW); analogWrite(KRUMON_MOTOR_L_PWM, v); analogWrite(KRUMON_MOTOR_R_PWM, v); }
void bk(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, HIGH); digitalWrite(KRUMON_MOTOR_R_DIR, HIGH); analogWrite(KRUMON_MOTOR_L_PWM, v); analogWrite(KRUMON_MOTOR_R_PWM, v); }
void ao() { analogWrite(KRUMON_MOTOR_L_PWM, 0); analogWrite(KRUMON_MOTOR_R_PWM, 0); }
void beep() { digitalWrite(KRUMON_BUZZER, HIGH); delay(100); digitalWrite(KRUMON_BUZZER, LOW); }
void keep_up() { digitalWrite(KRUMON_GRABBER, HIGH); }
void keep_down() { digitalWrite(KRUMON_GRABBER, LOW); }
void tl(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, LOW); digitalWrite(KRUMON_MOTOR_R_DIR, LOW); analogWrite(KRUMON_MOTOR_L_PWM, 0); analogWrite(KRUMON_MOTOR_R_PWM, v); }
void tr(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, LOW); digitalWrite(KRUMON_MOTOR_R_DIR, LOW); analogWrite(KRUMON_MOTOR_L_PWM, v); analogWrite(KRUMON_MOTOR_R_PWM, 0); }
void sl(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, HIGH); digitalWrite(KRUMON_MOTOR_R_DIR, LOW); analogWrite(KRUMON_MOTOR_L_PWM, v); analogWrite(KRUMON_MOTOR_R_PWM, v); }
void sr(int p) { int v=(p*255)/100; digitalWrite(KRUMON_MOTOR_L_DIR, LOW); digitalWrite(KRUMON_MOTOR_R_DIR, HIGH); analogWrite(KRUMON_MOTOR_L_PWM, v); analogWrite(KRUMON_MOTOR_R_PWM, v); }

void lcd(const char* format, ...) {
  va_list args;
  va_start(args, format);
  Serial.print("[LCD]");
  while (*format != '\\0') {
    if (*format == '%') {
      format++;
      bool zeroPad = false;
      int width = 0;
      if (*format == '0') { zeroPad = true; format++; }
      while (*format >= '0' && *format <= '9') { width = width * 10 + (*format - '0'); format++; }
      int decimals = 2;
      if (*format == '.') { format++; decimals = 0; while (*format >= '0' && *format <= '9') { decimals = decimals * 10 + (*format - '0'); format++; } }
      if (*format == 'd' || *format == 'i' || *format == 'u') { String s = String(va_arg(args, int)); while(s.length() < width) s = (zeroPad ? "0" : " ") + s; Serial.print(s); }
      else if (*format == 'f') { double val = va_arg(args, double); char buf[32]; dtostrf(val, width > 0 ? width : 1, decimals, buf); Serial.print(String(buf)); }
      else if (*format == 's') { Serial.print(va_arg(args, char*)); }
      else if (*format == '%') { Serial.print('%'); }
    } else if (*format == '\\n') { Serial.print("\\\\n"); }
    else { Serial.print(*format); }
    format++;
  }
  Serial.println();
  va_end(args);
}
`;

export async function compileCode(code, krumonMode = false) {
  let payloadSketch = code;

  if (krumonMode) {
    let cleanCode = code.replace(/#include\s*[<"][^>"]*(krumon|popbot|ipst)[^>"]*[>"]/gi, '// removed legacy include');
    const usesMain = /main\s*\(/.test(cleanCode);
    const usesSetup = /setup\s*\(/.test(cleanCode);

    if (usesMain) {
      payloadSketch = KRUMON_LIB + "\n#define main _krumon_main\n" + cleanCode + "\n#undef main\nint main(void) { init(); Serial.begin(9600); _krumon_init(); _krumon_main(); Serial.flush(); while(1); return 0; }\n";
    } else if (usesSetup) {
      payloadSketch = KRUMON_LIB + "\n#define setup _user_setup\n" + cleanCode + "\n#undef setup\nvoid setup() { Serial.begin(9600); _krumon_init(); _user_setup(); }\n";
    } else {
      payloadSketch = KRUMON_LIB + "\n" + cleanCode;
    }
  }

  const response = await fetch('https://hexi.wokwi.com/build', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sketch: payloadSketch, board: "uno" })
  });

  const data = await response.json();
  if (!data.hex) {
    throw new Error(data.stderr || 'Compilation failed');
  }

  return data.hex;
}