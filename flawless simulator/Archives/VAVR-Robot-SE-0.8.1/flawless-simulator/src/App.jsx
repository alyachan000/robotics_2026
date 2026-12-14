// src/App.jsx
import React, { useState, useEffect, useRef, useCallback } from 'react';
import MultiTabEditor from './components/Editor/MultiTabEditor';
import PhysicsCanvas from './components/Simulation/PhysicsCanvas';
import VirtualScreens from './components/Simulation/VirtualScreens';
import CustomizationLab from './components/Lab/CustomizationLab';
import Telemetry from './components/Lab/Telemetry';
import SerialMonitor from './components/UI/SerialMonitor';
import { useSimulation } from './hooks/useSimulation';
import { useFileSystemSync } from './hooks/useFileSystemSync';
import { useMapPixels } from './hooks/useMapPixels';
import { compileCode } from './services/compiler';
import { getConfig, saveConfig, DEFAULT_CONFIG, defaultBuild, defaultCode } from './services/configStore';
import { Play, Square, RotateCcw, Settings, ImagePlus, Trash2 } from 'lucide-react';

function SystemConsole({ logs, endRef }) {
  return (
    <div className="flex-1 bg-gray-50 dark:bg-neutral-950 rounded-lg border border-gray-300 dark:border-neutral-700 flex flex-col overflow-hidden shadow-sm">
      <div className="bg-gray-200 dark:bg-neutral-900 p-2 text-xs font-bold text-gray-600 dark:text-gray-400 flex items-center gap-2 border-b border-gray-300 dark:border-neutral-700"><Settings size={14}/> SYSTEM CONSOLE</div>
      <div className="flex-grow p-2 font-mono text-xs text-gray-600 dark:text-gray-500 overflow-y-auto flex flex-col">
        {logs.map((l, i) => <div key={i}>{l}</div>)}<div ref={endRef} />
      </div>
    </div>
  );
}

const Grip = ({ on, dir }) => (
  <div onMouseDown={on} className={`${dir === 'v' ? 'w-2 cursor-col-resize' : 'h-2 cursor-row-resize'} flex items-center justify-center group relative z-50`}>
    <div className={`${dir === 'v' ? 'w-1 h-8' : 'h-1 w-8'} bg-gray-300 dark:bg-neutral-700 group-hover:bg-blue-500 rounded transition-colors`}></div>
  </div>
);

export default function App() {
  const init = getConfig();
  const [tabs, setTabs] = useState([{ id: 'main', name: 'sketch.ino', content: defaultCode }]);
  const [activeTabId, setActiveTabId] = useState('main');
  const [config, setConfig] = useState(init);
  const [krumonMode, setKrumonMode] = useState(init.krumonMode || false);
  const [baudRate, setBaudRate] = useState(init.baudRate || '9600');
  const [sysLogs, setSysLogs] = useState(['> System Ready. Sandbox Environment Loaded.']);
  const [mapImage, setMapImage] = useState(() => { try { return localStorage.getItem('flawless-map-cache') || null; } catch (e) { return null; } });
  const [editorTheme, setEditorTheme] = useState('vs-dark');
  const [leftWidth, setLeftWidth] = useState(init.leftWidth);
  const [editorHeight, setEditorHeight] = useState(init.editorHeight);
  const [canvasHeight, setCanvasHeight] = useState(init.canvasHeight);
  const [customLabWidth, setCustomLabWidth] = useState(init.customLabWidth);
  const [isDragging, setIsDragging] = useState(false);
  const [compiling, setCompiling] = useState(false);
  const [ready, setReady] = useState(false);

  const sim = useSimulation();
  const { isRunning } = sim;
  const configRef = useRef(config); configRef.current = config;
  const initedRef = useRef(false);
  const logEndRef = useRef(null);
  const { noteSize } = useMapPixels(sim, mapImage);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setEditorTheme(mq.matches ? 'vs-dark' : 'light');
    const h = e => setEditorTheme(e.matches ? 'vs-dark' : 'light');
    if (mq.addEventListener) mq.addEventListener('change', h); else mq.addListener(h);
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', h); else mq.removeListener(h); };
  }, []);
  useEffect(() => { logEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [sysLogs]);
  useEffect(() => { saveConfig(config); }, [config]);
  useEffect(() => { if (ready) sim.updateConfig(config); }, [config.robotBuild, ready]);
  useEffect(() => { if (ready) sim.rebuildArena(config.arenaObjects); }, [config.arenaObjects, ready]);
  useEffect(() => { sim.setBaud(baudRate); }, [baudRate, sim]);

  const onSize = useCallback((w, h) => {
    if (!initedRef.current) { initedRef.current = true; sim.init(configRef.current, w, h); setReady(true); }
    else sim.resize(w, h);
    noteSize(w, h);
  }, [sim, noteSize]);

  const onPoseCommit = useCallback(c => {
    setConfig(prev => c.kind === 'robot'
      ? { ...prev, robotX: c.x, robotY: c.y, robotAngle: c.angle }
      : { ...prev, arenaObjects: prev.arenaObjects.map((o, i) => i === c.i ? { ...o, x: c.x, y: c.y, angle: c.angle * 180 / Math.PI } : o) });
  }, []);

  const drag = (set, min, max, axis) => e => {
    e.preventDefault(); setIsDragging(true);
    const r = e.currentTarget.parentElement.getBoundingClientRect();
    const mm = ev => set(Math.max(min, Math.min(max, axis === 'x' ? ((ev.clientX - r.left) / r.width) * 100 : ((ev.clientY - r.top) / r.height) * 100)));
    const mu = () => { setIsDragging(false); document.removeEventListener('mousemove', mm); document.removeEventListener('mouseup', mu); };
    document.addEventListener('mousemove', mm); document.addEventListener('mouseup', mu);
  };

  const clearSerial = () => { const el = document.getElementById('serial-console'); if (el) el.textContent = ''; };
  const log = m => setSysLogs(p => [...p, m]);

  const runCloud = async () => {
    if (isRunning) return;
    clearSerial(); log('> Compiling code via Cloud Compiler...'); setCompiling(true);
    try {
      const hex = await compileCode(tabs.find(t => t.id === activeTabId)?.content || '', krumonMode);
      sim.flashAndRun(hex, baudRate);
      log('> Flashing to Virtual Flash Memory...'); log('> Sandbox Physics Engine RUNNING...');
    } catch (e) { log('> COMPILATION FAILED: ' + e.message); }
    finally { setCompiling(false); }
  };
  const runHex = e => {
    const f = e.target.files[0]; if (!f) return;
    clearSerial(); log('> Loading local .hex file...');
    const r = new FileReader();
    r.onload = ev => { sim.flashAndRun(ev.target.result, baudRate); e.target.value = null; };
    r.readAsText(f);
  };
  const doStop = () => { sim.stop(); log('> Simulation STOPPED.'); };
  const doReset = () => { sim.stop(); sim.reset(); clearSerial(); setSysLogs(['> Hardware Reset. Arena rebuilt. Robot returned to Saved Position.']); };
  const resetAll = () => {
    const fresh = { ...DEFAULT_CONFIG, krumonMode, robotBuild: defaultBuild() };
    setConfig(fresh); setLeftWidth(45); setEditorHeight(60); setCanvasHeight(65); setCustomLabWidth(66); setBaudRate('9600');
    sim.stop(); sim.teleport(200, 250, 0); clearSerial();
    log('> CACHE CLEARED: Reverted to Factory Defaults.');
  };
  const exportConfig = () => {
    const b = new Blob([JSON.stringify(config)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'flawless_layout.json'; a.click(); URL.revokeObjectURL(a.href);
    log('> FILE EXPORTED: flawless_layout.json saved.');
  };
  const importConfig = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const p = JSON.parse(ev.target.result);
        setConfig(prev => ({ ...prev, ...p }));
        if (p.baudRate) setBaudRate(p.baudRate);
        if (p.krumonMode !== undefined) setKrumonMode(p.krumonMode);
        if (p.leftWidth) setLeftWidth(p.leftWidth); if (p.editorHeight) setEditorHeight(p.editorHeight);
        if (p.canvasHeight) setCanvasHeight(p.canvasHeight); if (p.customLabWidth) setCustomLabWidth(p.customLabWidth);
        log('> FILE IMPORTED: Sandbox Environment reconstructed!');
      } catch { log('> ERROR: Invalid Configuration File!'); }
      e.target.value = null;
    };
    r.readAsText(f);
  };
  const handleMap = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => {
      setMapImage(ev.target.result);
      try { localStorage.setItem('flawless-map-cache', ev.target.result); log(`> MAP LOADED & CACHED: ${f.name}`); }
      catch { log(`> MAP LOADED: ${f.name}`); log('> WARNING: Map too large to cache.'); }
    };
    r.readAsDataURL(f); e.target.value = null;
  };
  const clearMap = () => { setMapImage(null); localStorage.removeItem('flawless-map-cache'); log('> MAP CLEARED.'); };

  const { linkWorkspace, pullFromVSCode, isLinked } = useFileSystemSync(files => {
    setTabs(files.map(f => ({ id: f.name, name: f.name, content: f.content })));
    if (files.length) setActiveTabId(files[0].name);
    log(`> VS CODE SYNC: ${files.length} file(s) pulled.`);
  });

  const screens = config.robotBuild.parts.filter(p => p.type === 'lcd16x2' || p.type === 'oled128x64');

  return (
    <div className={`flex h-screen w-screen p-2 gap-2 bg-gray-100 dark:bg-neutral-900 font-sans text-gray-800 dark:text-gray-300 overflow-hidden ${isDragging ? 'select-none pointer-events-none' : ''}`}>
      <style>{`::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(128,128,128,.4);border-radius:3px}::-webkit-scrollbar-thumb:hover{background:rgba(128,128,128,.6)}`}</style>

      <div style={{ width: `${leftWidth}%` }} className="flex flex-col gap-2 h-full relative">
        <div style={{ height: `${editorHeight}%` }} className="flex flex-col overflow-hidden">
          <MultiTabEditor tabs={tabs} activeTabId={activeTabId} onTabChange={setActiveTabId}
            onCodeChange={(id, v) => setTabs(p => p.map(t => t.id === id ? { ...t, content: v } : t))}
            onAddTab={() => { const t = { id: 't' + Date.now(), name: `untitled_${tabs.length}.ino`, content: '// New sketch' }; setTabs(p => [...p, t]); setActiveTabId(t.id); }}
            onCloseTab={id => { const n = tabs.filter(t => t.id !== id); setTabs(n); if (activeTabId === id && n.length) setActiveTabId(n[0].id); }}
            theme={editorTheme} krumonMode={krumonMode} onKrumonToggle={() => { setKrumonMode(m => !m); log(`> KRUMON v.130715 Compatibility Mode: ${!krumonMode ? 'ENABLED' : 'DISABLED'}`); }}
            onRunHex={runHex} isRunning={isRunning} isLinked={isLinked} onVsCodeSync={isLinked ? pullFromVSCode : linkWorkspace} />
        </div>
        <Grip on={drag(setEditorHeight, 20, 80, 'y')} dir="h" />
        <div className="flex-1 flex gap-2 overflow-hidden">
          <SystemConsole logs={sysLogs} endRef={logEndRef} />
          <SerialMonitor sim={sim} baudRate={baudRate} setBaudRate={setBaudRate} />
        </div>
      </div>

      <Grip on={drag(setLeftWidth, 20, 80, 'x')} dir="v" />

      <div className="flex-1 flex flex-col gap-2 h-full overflow-hidden relative">
        <div style={{ height: `${canvasHeight}%` }} className="flex flex-col bg-white rounded-lg border border-gray-300 dark:border-neutral-700 relative overflow-hidden shadow-sm">
          <div className="bg-gray-200 dark:bg-neutral-200 p-2 text-sm font-bold text-black flex justify-between items-center z-10 shadow">
            <span>🏁 Simulation Field</span>
            <div className="flex gap-2">
              {mapImage && <button onClick={clearMap} className="flex items-center gap-1 text-xs bg-red-200 hover:bg-red-300 text-red-800 px-2 py-1 rounded transition-colors"><Trash2 size={12}/> Clear Map</button>}
              <label className="flex items-center gap-1 text-xs bg-gray-300 hover:bg-gray-400 text-black px-2 py-1 rounded transition-colors cursor-pointer"><ImagePlus size={12}/> Import Map<input type="file" accept="image/*" className="hidden" onChange={handleMap} /></label>
            </div>
          </div>
          <div className="flex-grow relative bg-[#e5e5e5]" style={{ backgroundImage: mapImage ? `url(${mapImage})` : 'linear-gradient(rgba(128,128,128,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(128,128,128,0.2) 1px, transparent 1px)', backgroundSize: mapImage ? 'auto' : '20px 20px', backgroundPosition: 'center', backgroundRepeat: mapImage ? 'no-repeat' : 'repeat' }}>
            <PhysicsCanvas config={config} arenaObjects={config.arenaObjects} mapImage={mapImage} sim={sim} onSize={onSize} onPoseCommit={onPoseCommit} />
          </div>
        </div>
        <Grip on={drag(setCanvasHeight, 20, 80, 'y')} dir="h" />
        <div className="flex-1 flex gap-2 overflow-hidden">
          <div style={{ width: `${customLabWidth}%` }} className="flex flex-col overflow-hidden">
            <CustomizationLab config={config} onConfigChange={setConfig} sim={sim} krumonMode={krumonMode} onResetAll={resetAll} onExportConfig={exportConfig} onImportConfig={importConfig} />
          </div>
          <Grip on={drag(setCustomLabWidth, 30, 80, 'x')} dir="v" />
          <div className="w-44 shrink-0 flex flex-col overflow-hidden">
            <Telemetry sim={sim} onTeleport={(x, y, rad) => { sim.teleport(x, y, rad); log(`> Teleported Robot to [X:${Math.round(x)}, Y:${Math.round(y)}]`); }} />
          </div>
          <div className="flex-1 flex flex-col gap-2 overflow-hidden">
                        <VirtualScreens screens={screens} sim={sim} isRunning={isRunning} />
            <div className="bg-gray-50 dark:bg-neutral-800 rounded-lg border border-gray-300 dark:border-neutral-700 p-2 flex flex-col justify-center gap-2 shadow-sm shrink-0">
              <button onClick={runCloud} disabled={isRunning || compiling} className={`flex items-center justify-center gap-2 py-1.5 px-2 rounded font-bold text-[13px] transition-colors ${isRunning || compiling ? 'bg-gray-300 text-gray-500 dark:bg-gray-700 dark:text-gray-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'}`}>
                <Play size={14} fill="currentColor" /> {compiling ? 'COMPILING...' : 'RUN (Cloud)'}
              </button>
              <button onClick={doStop} className="flex items-center justify-center gap-2 bg-yellow-600 hover:bg-yellow-700 text-white py-1.5 px-2 rounded font-bold text-[13px] transition-colors">
                <Square size={14} fill="currentColor" /> STOP
              </button>
              <button onClick={doReset} className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-1.5 px-2 rounded font-bold text-[13px] transition-colors">
                <RotateCcw size={14} /> RESET
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}