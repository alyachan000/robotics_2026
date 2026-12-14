// src/App.jsx
import React, { useState, useEffect } from 'react';
import MultiTabEditor from './components/Editor/MultiTabEditor';
import PhysicsCanvas from './components/Simulation/PhysicsCanvas';
import VirtualScreens from './components/Simulation/VirtualScreens';
import CustomizationLab from './components/Lab/CustomizationLab';
import Telemetry from './components/Lab/Telemetry';
import { useFileSystemSync } from './hooks/useFileSystemSync';
import { useSimulation } from './hooks/useSimulation';
import { compileCode } from './services/compiler';
import { FolderSync, Play, Square, Terminal } from 'lucide-react';

const DEFAULT_CONFIG = {
  robotX: 200, robotY: 250, robotAngle: 0,
  robotBuild: {
    chassisW: 50, chassisH: 30, chassisColor: '#3b82f6',
    parts: [
      { id: '1', type: 'dc_motor', name: 'Front Left', pin: 9, pinDir: 7, offsetX: 15, offsetY: -18, angle: 0, color: '#000000' },
      { id: '2', type: 'dc_motor', name: 'Back Left', pin: 9, pinDir: 7, offsetX: -15, offsetY: -18, angle: 0, color: '#000000' },
      { id: '3', type: 'dc_motor', name: 'Front Right', pin: 10, pinDir: 4, offsetX: 15, offsetY: 18, angle: 0, color: '#000000' },
      { id: '4', type: 'dc_motor', name: 'Back Right', pin: 10, pinDir: 4, offsetX: -15, offsetY: 18, angle: 0, color: '#000000' },
      { id: '5', type: 'lcd16x2', name: '16x2 LCD', pin: 0, offsetX: 0, offsetY: 0, angle: 0, color: '#84cc16' }
    ]
  },
  arenaObjects: []
};

const defaultCode = `int MOTOR_L_PWM = 9; int MOTOR_L_DIR = 7;
int MOTOR_R_PWM = 10; int MOTOR_R_DIR = 4;

void setup() {
  Serial.begin(9600);
  pinMode(MOTOR_L_PWM, OUTPUT); pinMode(MOTOR_L_DIR, OUTPUT);
  pinMode(MOTOR_R_PWM, OUTPUT); pinMode(MOTOR_R_DIR, OUTPUT);
  Serial.println("[LCD]System Online\\nReady.");
}

void loop() {
  Serial.println("[LCD]Driving Forward");
  digitalWrite(MOTOR_L_DIR, LOW); digitalWrite(MOTOR_R_DIR, LOW);
  analogWrite(MOTOR_L_PWM, 180); analogWrite(MOTOR_R_PWM, 180);
  delay(1000);

  Serial.println("[LCD]Stopped");
  analogWrite(MOTOR_L_PWM, 0); analogWrite(MOTOR_R_PWM, 0);
  delay(1000);
}`;

export default function App() {
  const [tabs, setTabs] = useState([{ id: 'main', name: 'sketch.ino', content: defaultCode }]);
  const [activeTabId, setActiveTabId] = useState('main');
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [krumonMode, setKrumonMode] = useState(false);
  const [compiling, setCompiling] = useState(false);

  const { linkWorkspace, pullFromVSCode, isLinked } = useFileSystemSync((files) => {
    setTabs(files.map(f => ({ id: f.name, name: f.name, content: f.content })));
    if (files.length > 0) setActiveTabId(files[0].name);
  });

  const { robotState, portB, serialLogs, isRunning, initWorker, runSimulation, stopSimulation, updateConfig } = useSimulation();

  useEffect(() => { initWorker(config, window.innerWidth / 2, window.innerHeight * 0.6); }, []);
  useEffect(() => { updateConfig(config); }, [config]);

  const activeTab = tabs.find(t => t.id === activeTabId);
  const screens = config.robotBuild.parts.filter(p => p.type === 'lcd16x2' || p.type === 'oled128x64');

  const handleRun = async () => {
    if (!activeTab) return;
    setCompiling(true);
    try {
      const hexData = await compileCode(activeTab.content, krumonMode);
      runSimulation(hexData);
    } catch (err) {
      alert('Compilation failed: ' + err.message);
    } finally {
      setCompiling(false);
    }
  };

  return (
    <div className="flex h-screen w-screen p-2 gap-2 bg-gray-100 dark:bg-neutral-900 font-sans text-gray-800 dark:text-gray-300">
      
      {/* LEFT PANEL: Editor & Console */}
      <div className="flex flex-col gap-2 w-1/2 h-full">
        <div className="flex justify-between items-center px-2">
          <span className="text-xs font-bold text-gray-500">IDE</span>
          <div className="flex gap-2">
            <button onClick={() => setKrumonMode(!krumonMode)} className={`px-2 py-1 text-[10px] rounded border ${krumonMode ? 'bg-green-100 text-green-700 border-green-300' : 'bg-gray-200 text-gray-500 border-gray-300'}`}>
              KRUMON {krumonMode ? 'ON' : 'OFF'}
            </button>
            <button onClick={isLinked ? pullFromVSCode : linkWorkspace} className="flex items-center gap-1 text-[10px] bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">
              <FolderSync size={12} /> {isLinked ? 'Pull' : 'Link VS Code'}
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden">
          <MultiTabEditor tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId} onCodeChange={(id, val) => setTabs(prev => prev.map(t => t.id === id ? {...t, content: val} : t))} onAddTab={() => { const t = {id: Date.now().toString(), name: 'new.ino', content: ''}; setTabs([...tabs, t]); setActiveTabId(t.id); }} onCloseTab={(id) => setTabs(tabs.filter(t => t.id !== id))} />
        </div>

        <div className="h-40 bg-gray-50 dark:bg-neutral-950 rounded-lg border border-gray-300 dark:border-neutral-700 p-2 flex flex-col">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-gray-400 mb-2 border-b border-gray-300 dark:border-neutral-700 pb-1">
            <Terminal size={14} /> SERIAL MONITOR
          </div>
          <div className="flex-grow overflow-y-auto font-mono text-xs text-green-700 dark:text-green-400 whitespace-pre-wrap">
            {serialLogs.map((log, i) => <div key={i}>{log}</div>)}
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Physics, Lab, Telemetry, Screens */}
      <div className="flex-1 flex flex-col gap-2 h-full overflow-hidden">
        <div className="flex-[2] bg-white rounded-lg border border-gray-300 dark:border-neutral-700 relative overflow-hidden">
          <PhysicsCanvas robotState={robotState} config={config} />
        </div>

        <div className="flex-[1] flex gap-2 overflow-hidden">
          <CustomizationLab config={config} onConfigChange={setConfig} />
          <Telemetry robotState={robotState} portB={portB} />
          
          <div className="flex flex-col gap-2 w-40">
            <VirtualScreens screens={screens} serialLogs={serialLogs} />
            <div className="flex flex-col gap-2 shrink-0">
              <button onClick={handleRun} disabled={isRunning || compiling} className={`flex-1 rounded font-bold flex items-center justify-center gap-2 text-sm ${isRunning || compiling ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}>
                <Play size={16} /> {compiling ? 'COMPILING' : 'RUN'}
              </button>
              <button onClick={stopSimulation} className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded font-bold flex items-center justify-center gap-2 text-sm">
                <Square size={16} /> STOP
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}