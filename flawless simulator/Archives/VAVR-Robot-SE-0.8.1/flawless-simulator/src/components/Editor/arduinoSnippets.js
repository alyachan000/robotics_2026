// src/components/Editor/arduinoSnippets.js
let registered = false;

export const registerArduinoIntelliSense = (monaco) => {
  if (registered) return;
  registered = true;
  const K = monaco.languages.CompletionItemKind;
  const R = monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet;

  const kw = (label) => ({ label, kind: K.Keyword, insertText: label });
  const fn = (label, insertText, documentation) => ({ label, kind: K.Function, insertText, insertTextRules: R, documentation });
  const md = (label, insertText, documentation) => ({ label, kind: K.Method, insertText, insertTextRules: R, documentation });

  const KEYWORDS = ['int','float','double','char','bool','boolean','void','long','short','byte','word','unsigned','signed','const','static','volatile','uint8_t','uint16_t','uint32_t','int8_t','int16_t','int32_t','size_t','String','true','false','NULL','HIGH','LOW','INPUT','OUTPUT','INPUT_PULLUP','LED_BUILTIN','PI','HALF_PI','TWO_PI'];
  const CONTROL = [
    fn('if', 'if (${1:cond}) {\n\t$0\n}', 'Conditional'),
    fn('ifelse', 'if (${1:cond}) {\n\t$2\n} else {\n\t$0\n}', 'Conditional + else'),
    fn('for', 'for (int ${1:i} = 0; ${1:i} < ${2:n}; ${1:i}++) {\n\t$0\n}', 'For loop'),
    fn('while', 'while (${1:cond}) {\n\t$0\n}', 'While loop'),
    fn('switch', 'switch (${1:var}) {\n\tcase ${2:val}:\n\t\t$0\n\t\tbreak;\n}', 'Switch case'),
  ];
  const ARDUINO = [
    fn('setup', 'void setup() {\n\t$0\n}', 'Arduino setup'),
    fn('loop', 'void loop() {\n\t$0\n}', 'Arduino loop'),
    fn('pinMode', 'pinMode(${1:pin}, ${2:OUTPUT});', 'Configure pin mode'),
    fn('digitalWrite', 'digitalWrite(${1:pin}, ${2:HIGH});', 'Write digital pin'),
    fn('digitalRead', 'digitalRead(${1:pin})', 'Read digital pin'),
    fn('analogWrite', 'analogWrite(${1:pin}, ${2:128});', 'PWM output 0-255'),
    fn('analogRead', 'analogRead(${1:A0})', 'Read analog pin 0-1023'),
    fn('delay', 'delay(${1:ms});', 'Delay milliseconds'),
    fn('delayMicroseconds', 'delayMicroseconds(${1:us});', 'Delay microseconds'),
    fn('millis', 'millis()', 'Milliseconds since boot'),
    fn('micros', 'micros()', 'Microseconds since boot'),
    fn('map', 'map(${1:x}, ${2:0}, ${3:1023}, ${4:0}, ${5:255})', 'Remap range'),
    fn('constrain', 'constrain(${1:x}, ${2:min}, ${3:max})', 'Clamp value'),
    fn('abs', 'abs(${1:x})', 'Absolute value'),
    fn('min', 'min(${1:a}, ${2:b})', 'Minimum'),
    fn('max', 'max(${1:a}, ${2:b})', 'Maximum'),
    fn('random', 'random(${1:min}, ${2:max})', 'Random number'),
    fn('randomSeed', 'randomSeed(${1:0});', 'Seed RNG'),
    fn('tone', 'tone(${1:pin}, ${2:440});', 'Square wave tone'),
    fn('noTone', 'noTone(${1:pin});', 'Stop tone'),
    fn('attachInterrupt', 'attachInterrupt(digitalPinToInterrupt(${1:2}), ${2:isr}, ${3:RISING});', 'Attach ISR'),
    fn('dtostrf', 'dtostrf(${1:val}, ${2:1}, ${3:2}, ${4:buf});', 'Float to string'),
  ];
  const SERIAL = [
    md('Serial.begin', 'Serial.begin(${1:9600});', 'Init serial'),
    md('Serial.print', 'Serial.print(${1:""});', 'Print without newline'),
    md('Serial.println', 'Serial.println(${1:""});', 'Print with newline'),
    md('Serial.read', 'Serial.read()', 'Read one byte'),
    md('Serial.available', 'Serial.available()', 'Bytes waiting'),
    md('Serial.write', 'Serial.write(${1:byte});', 'Write raw byte'),
  ];
  const KRUMON = [
    fn('fd', 'fd(${1:50});', 'Krumon forward %'), fn('bk', 'bk(${1:50});', 'Krumon backward %'),
    fn('sl', 'sl(${1:50});', 'Krumon spin left %'), fn('sr', 'sr(${1:50});', 'Krumon spin right %'),
    fn('tl', 'tl(${1:50});', 'Krumon turn left %'), fn('tr', 'tr(${1:50});', 'Krumon turn right %'),
    fn('ao', 'ao();', 'Krumon all off'), fn('motor', 'motor(${1:1}, ${2:50});', 'Krumon motor ch, %'),
    fn('beep', 'beep();', 'Krumon beep'), fn('lcd', 'lcd("${1:%d}", ${2:val});', 'Krumon lcd printf'),
    fn('sleep', 'sleep(${1:ms});', 'Krumon sleep'), fn('keep_up', 'keep_up();', 'Grabber up'),
    fn('keep_down', 'keep_down();', 'Grabber down'), fn('analog', 'analog(${1:0})', 'Krumon analog ch'),
  ];

  monaco.languages.registerCompletionItemProvider('cpp', {
    triggerCharacters: ['.', '(', ',', ' '],
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = { startLineNumber: position.lineNumber, endLineNumber: position.lineNumber, startColumn: word.startColumn, endColumn: word.endColumn };
      const suggestions = [
        ...KEYWORDS.map(kw), ...CONTROL, ...ARDUINO, ...SERIAL, ...KRUMON,
      ].map(s => ({ ...s, range }));
      return { suggestions };
    }
  });
};