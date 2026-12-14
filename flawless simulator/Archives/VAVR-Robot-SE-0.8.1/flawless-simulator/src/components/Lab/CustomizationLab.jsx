// src/components/Lab/CustomizationLab.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { Wrench, PlusCircle, X, Box, RefreshCcw, Download, Upload } from 'lucide-react';
import { DEFAULT_COLORS, generateId } from '../../services/configStore';

const TYPE_TAGS = {
  dc_motor: 'DC MOTOR',
  imu: 'IMU',
  ir_sensor: 'IR SENSOR',
  ultrasonic: 'ULTRASONIC',
  grabber: 'GRABBER',
  buzzer: 'BUZZER',
  oled128x64: '128x64 OLED',
  lcd16x2: '16x2 LCD'
};

const pinOptions = () => {
  const out = [];
  for (let i = 0; i <= 19; i++) {
    let label = `D${i}`;
    if (i === 0) label = 'D0 (RX)';
    else if (i === 1) label = 'D1 (TX)';
    else if (i >= 14) label = `A${i - 14}`;
    out.push(<option key={i} value={i}>{label}</option>);
  }
  return out;
};

function pinDotClass(s) {
  if (!s || s.c === 'off') return 'transition-colors duration-75 text-gray-400 dark:text-gray-600';
  if (s.c === 'fwd') return 'transition-colors duration-75 text-green-600 dark:text-green-400 font-bold';
  if (s.c === 'rev') return 'transition-colors duration-75 text-red-600 dark:text-red-400 font-bold';
  if (s.c === 'buzz') return 'transition-colors duration-75 text-orange-500 font-bold';
  if (s.c === 'imu') return 'transition-colors duration-75 text-purple-600 dark:text-purple-400 font-bold';
  if (s.c === 'hold') return 'transition-colors duration-75 text-purple-600 dark:text-purple-400 font-bold';
  if (s.c === 'high') return 'transition-colors duration-75 text-yellow-500 font-bold';
  return 'transition-colors duration-75 text-gray-400 dark:text-gray-600';
}

export default function CustomizationLab({
  config,
  onConfigChange,
  sim,
  onResetAll,
  onExportConfig,
  onImportConfig,
  krumonMode = false
}) {
  const [activeTab, setActiveTab] = useState('robot');
  const [newPartType, setNewPartType] = useState(krumonMode ? 'ir_sensor' : 'dc_motor');
  const [uiStates, setUiStates] = useState({});

  useEffect(() => {
    if (!sim?.subscribe) return;
    return sim.subscribe(t => setUiStates(t.ui || {}));
  }, [sim]);

  const counts = useMemo(() => {
    const c = {};
    config.robotBuild.parts.forEach(p => { c[p.type] = (c[p.type] || 0) + 1; });
    return c;
  }, [config.robotBuild.parts]);

  const setRobotBuild = fn => {
    onConfigChange(prev => ({ ...prev, robotBuild: fn(prev.robotBuild) }));
  };

  const updateChassis = (key, value) => {
    setRobotBuild(b => ({
      ...b,
      [key]: key === 'chassisColor' ? value : Math.max(10, Number(value))
    }));
  };

  const addPart = type => {
    if (krumonMode) {
      if (type === 'ir_sensor' && (counts.ir_sensor || 0) >= 7) return;
      if (type === 'ultrasonic' && (counts.ultrasonic || 0) >= 1) return;
    }

    const p = {
      id: generateId(),
      type,
      offsetX: 0,
      offsetY: 0,
      angle: 0,
      color: DEFAULT_COLORS[type] || '#ffffff'
    };

    if (type === 'dc_motor') Object.assign(p, { name: 'New Motor', pin: 9, pinDir: 7 });
    else if (type === 'ultrasonic') Object.assign(p, { name: 'New Ultrasonic', pinTrig: 3, pinEcho: 2, offsetX: 25, range: 400 });
    else if (type === 'ir_sensor') Object.assign(p, { name: 'New IR Sensor', pin: 14, offsetX: 25, irMode: 'map' });
    else if (type === 'grabber') Object.assign(p, { name: 'New Grabber', pin: 5, offsetX: 25 });
    else if (type === 'buzzer') Object.assign(p, { name: 'Active Buzzer', pin: 8 });
    else if (type === 'imu') Object.assign(p, { name: 'Analog Compass', pin: 15 });
    else if (type === 'lcd16x2') Object.assign(p, { name: '16x2 LCD', pin: 0 });
    else if (type === 'oled128x64') Object.assign(p, { name: '128x64 OLED', pin: 0 });

    setRobotBuild(b => ({ ...b, parts: [...b.parts, p] }));
  };

  const removePart = id => {
    setRobotBuild(b => ({ ...b, parts: b.parts.filter(p => p.id !== id) }));
  };

  const updatePart = (id, key, value) => {
    setRobotBuild(b => ({
      ...b,
      parts: b.parts.map(p => {
        if (p.id !== id) return p;
        const textKeys = ['name', 'color', 'irMode'];
        return { ...p, [key]: textKeys.includes(key) ? value : Number(value) };
      })
    }));
  };

  const addArenaObject = () => {
    onConfigChange(prev => ({
      ...prev,
      arenaObjects: [
        ...prev.arenaObjects,
        {
          id: generateId(),
          name: 'New Box',
          x: 300,
          y: 300,
          w: 40,
          h: 40,
          isStatic: false,
          isPickable: true,
          angle: 0,
          color: DEFAULT_COLORS.arena_prop
        }
      ]
    }));
  };

  const removeArenaObject = id => {
    onConfigChange(prev => ({
      ...prev,
      arenaObjects: prev.arenaObjects.filter(o => o.id !== id)
    }));
  };

  const updateArenaObject = (id, key, value) => {
    onConfigChange(prev => ({
      ...prev,
      arenaObjects: prev.arenaObjects.map(o => {
        if (o.id !== id) return o;
        const val = ['name', 'color', 'isStatic', 'isPickable'].includes(key) ? value : Number(value);
        if (key === 'isStatic' && val === true) return { ...o, isStatic: true, isPickable: false };
        return { ...o, [key]: val };
      })
    }));
  };

  const partOptions = () => {
    if (!krumonMode) {
      return [
        ['dc_motor', 'DC Motor'],
        ['ultrasonic', 'Ultrasonic'],
        ['ir_sensor', 'IR Sensor'],
        ['grabber', 'Grabber'],
        ['buzzer', 'Buzzer'],
        ['lcd16x2', '16x2 LCD'],
        ['imu', 'IMU'],
        ['oled128x64', '128x64 OLED']
      ].map(([v, l]) => <option key={v} value={v}>{l}</option>);
    }

    return [
      ['ultrasonic', 'Ultrasonic', 1],
      ['ir_sensor', 'IR Sensor', 7]
    ].map(([v, l, max]) => (
      <option key={v} value={v} disabled={(counts[v] || 0) >= max}>
        {l} {(counts[v] || 0) >= max ? '(MAX)' : ''}
      </option>
    ));
  };

  return (
    <div className="flex-grow bg-white dark:bg-neutral-800 rounded-lg border border-gray-300 dark:border-neutral-700 p-3 flex flex-col overflow-hidden shadow-sm">
      <div className="text-sm font-bold text-gray-800 dark:text-gray-300 mb-2 flex justify-between items-center border-b border-gray-200 dark:border-neutral-700 pb-2">
        <div className="flex items-center gap-2">
          <Wrench size={16} /> Customization Lab
          <div className="flex bg-gray-200 dark:bg-neutral-800 p-0.5 rounded ml-2">
            <button
              onClick={() => setActiveTab('robot')}
              className={`px-3 py-1 text-[10px] font-bold rounded transition-colors ${activeTab === 'robot' ? 'bg-white dark:bg-neutral-600 shadow-sm text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              ROBOT
            </button>
            <button
              onClick={() => setActiveTab('arena')}
              className={`px-3 py-1 text-[10px] font-bold rounded transition-colors ${activeTab === 'arena' ? 'bg-white dark:bg-neutral-600 shadow-sm text-purple-600 dark:text-purple-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              ARENA
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={onResetAll} className="flex items-center gap-1 text-[10px] bg-red-100 dark:bg-red-900/50 hover:bg-red-200 dark:hover:bg-red-800/80 text-red-700 dark:text-red-300 px-2 py-1 rounded transition-colors">
            <RefreshCcw size={10} /> Reset All
          </button>
          <button onClick={onExportConfig} className="flex items-center gap-1 text-[10px] bg-gray-200 dark:bg-neutral-700 hover:bg-gray-300 dark:hover:bg-neutral-600 text-gray-800 dark:text-white px-2 py-1 rounded transition-colors">
            <Download size={10} /> Export Config
          </button>
          <label className="flex items-center gap-1 text-[10px] bg-gray-200 dark:bg-neutral-700 hover:bg-gray-300 dark:hover:bg-neutral-600 text-gray-800 dark:text-white px-2 py-1 rounded transition-colors cursor-pointer">
            <Upload size={10} /> Import Config
            <input type="file" accept=".json" className="hidden" onChange={onImportConfig} />
          </label>
        </div>
      </div>

      {activeTab === 'robot' && (
        <div className="flex-1 text-[11px] font-mono font-bold bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-transparent p-2 rounded overflow-y-auto">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-200 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="text-blue-500 dark:text-blue-400">CHASSIS SIZE</span>
              <input type="color" value={config.robotBuild.chassisColor || DEFAULT_COLORS.chassis} onChange={e => updateChassis('chassisColor', e.target.value)} className="w-5 h-5 p-0 border-0 rounded cursor-pointer bg-transparent" />
            </div>
            <div className="flex gap-2">
              <label className="flex items-center gap-1 text-gray-500 text-[10px]">W:
                <input type="number" min="10" value={config.robotBuild.chassisW} onChange={e => updateChassis('chassisW', e.target.value)} className="w-12 bg-white dark:bg-neutral-950 text-blue-600 dark:text-blue-400 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-blue-500 text-center" />
              </label>
              <label className="flex items-center gap-1 text-gray-500 text-[10px]">H:
                <input type="number" min="10" value={config.robotBuild.chassisH} onChange={e => updateChassis('chassisH', e.target.value)} className="w-12 bg-white dark:bg-neutral-950 text-blue-600 dark:text-blue-400 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-blue-500 text-center" />
              </label>
            </div>
          </div>

          <div className="flex justify-between items-center mb-2 pb-1 border-b border-gray-200 dark:border-neutral-800">
            <p className="text-gray-500">// COMPONENTS</p>
            <div className="flex gap-1">
              <select value={newPartType} onChange={e => setNewPartType(e.target.value)} className="bg-white dark:bg-neutral-950 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-neutral-700 rounded text-[9px] outline-none px-1">
                {partOptions()}
              </select>
              <button onClick={() => addPart(newPartType)} className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 dark:bg-blue-900/50 dark:hover:bg-blue-800 dark:text-blue-300 px-2 py-0.5 rounded transition-colors text-[9px]">
                <PlusCircle size={10} /> Add
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2 pb-2">
            {config.robotBuild.parts.map(part => {
              const isMandatory = krumonMode && ['dc_motor', 'buzzer', 'grabber', 'lcd16x2'].includes(part.type);
              const isPinLocked = isMandatory;
              const isPosLocked = krumonMode && part.type === 'dc_motor';

              return (
                <div key={part.id} className="flex flex-col gap-1 border-b border-gray-200 dark:border-neutral-800 pb-2 relative group">
                  {!isMandatory && (
                    <button onClick={() => removePart(part.id)} className="absolute top-0 right-0 text-gray-400 hover:text-red-500 transition-colors opacity-50 group-hover:opacity-100 z-10 bg-gray-50 dark:bg-neutral-900 rounded pl-1">
                      <X size={12} />
                    </button>
                  )}

                  <div className="flex items-center gap-2 pr-6 mb-1">
                    <span id={`pin-ui-${part.id}`} className={pinDotClass(uiStates[part.id])} style={{ opacity: uiStates[part.id]?.o ?? 1 }}>●</span>
                    <span className="text-[9px] bg-gray-200 dark:bg-neutral-800 text-gray-500 font-bold px-1 rounded tracking-wider uppercase shrink-0">
                      {TYPE_TAGS[part.type] || part.type}
                    </span>
                    <input type="text" value={part.name || ''} onChange={e => updatePart(part.id, 'name', e.target.value)} className="bg-transparent text-gray-800 dark:text-gray-200 font-bold w-full outline-none border-b border-transparent hover:border-gray-300 dark:hover:border-neutral-700 focus:border-blue-500 transition-colors truncate" />
                    <input type="color" value={part.color || DEFAULT_COLORS[part.type] || '#ffffff'} onChange={e => updatePart(part.id, 'color', e.target.value)} className="w-5 h-5 p-0 border-0 rounded cursor-pointer bg-transparent shrink-0" />
                  </div>

                  <div className="flex gap-2 mt-1 flex-wrap">
                    {part.type === 'dc_motor' && (
                      <>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">PWM:</span>
                          <select value={part.pin} onChange={e => updatePart(part.id, 'pin', e.target.value)} disabled={isPinLocked} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-blue-600 dark:text-blue-400 disabled:opacity-50">{pinOptions()}</select>
                        </label>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Dir:</span>
                          <select value={part.pinDir ?? 7} onChange={e => updatePart(part.id, 'pinDir', e.target.value)} disabled={isPinLocked} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-yellow-600 dark:text-yellow-500 disabled:opacity-50">{pinOptions()}</select>
                        </label>
                      </>
                    )}

                    {part.type === 'ultrasonic' && (
                      <>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Trig:</span>
                          <select value={part.pinTrig} onChange={e => updatePart(part.id, 'pinTrig', e.target.value)} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-red-600 dark:text-red-400">{pinOptions()}</select>
                        </label>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Echo:</span>
                          <select value={part.pinEcho} onChange={e => updatePart(part.id, 'pinEcho', e.target.value)} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-red-600 dark:text-red-400">{pinOptions()}</select>
                        </label>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Rng:</span>
                          <input type="number" min="5" max="1000" value={part.range || 400} onChange={e => updatePart(part.id, 'range', e.target.value)} className="bg-white dark:bg-neutral-950 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-neutral-700 rounded w-12 outline-none text-center" />
                        </label>
                      </>
                    )}

                    {part.type === 'ir_sensor' && (
                      <>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Pin:</span>
                          <select value={part.pin} onChange={e => updatePart(part.id, 'pin', e.target.value)} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-blue-600 dark:text-blue-400">{pinOptions()}</select>
                        </label>
                        <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Mode:</span>
                          <select value={part.irMode || 'map'} onChange={e => updatePart(part.id, 'irMode', e.target.value)} className="border border-gray-300 dark:border-neutral-700 rounded w-16 outline-none text-center text-[9px] bg-white dark:bg-neutral-950 text-green-600 dark:text-green-400">
                            <option value="map">Map</option>
                            <option value="object">Object</option>
                          </select>
                        </label>
                      </>
                    )}

                    {(part.type === 'grabber' || part.type === 'buzzer') && (
                      <label className="flex items-center gap-1"><span className="text-[10px] text-gray-500">Pin:</span>
                        <select value={part.pin} onChange={e => updatePart(part.id, 'pin', e.target.value)} disabled={isPinLocked} className="border border-gray-300 dark:border-neutral-700 rounded w-10 outline-none text-center bg-white dark:bg-neutral-950 text-blue-600 dark:text-blue-400 disabled:opacity-50">{pinOptions()}</select>
                      </label>
                    )}

                    {(part.type === 'imu' || part.type === 'lcd16x2' || part.type === 'oled128x64') && (
                      <span className="text-[10px] text-gray-500">I2C / Analog Device</span>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px] text-gray-500 mt-1">
                    <label className="flex items-center gap-1">X:
                      <input type="number" value={part.offsetX} onChange={e => updatePart(part.id, 'offsetX', e.target.value)} disabled={isPosLocked} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-blue-500 disabled:opacity-50" />
                    </label>
                    <label className="flex items-center gap-1">Y:
                      <input type="number" value={part.offsetY} onChange={e => updatePart(part.id, 'offsetY', e.target.value)} disabled={isPosLocked} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-blue-500 disabled:opacity-50" />
                    </label>
                    <label className="flex items-center gap-1">Ang:
                      <input type="number" value={part.angle || 0} onChange={e => updatePart(part.id, 'angle', e.target.value)} disabled={isPosLocked} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-blue-500 disabled:opacity-50" />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'arena' && (
        <div className="flex-1 text-[11px] font-mono font-bold bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-transparent p-2 rounded overflow-y-auto">
          <div className="flex justify-between items-center mb-2 pb-1 border-b border-gray-200 dark:border-neutral-800">
            <p className="text-gray-500">// WORLD OBJECTS</p>
            <button onClick={addArenaObject} className="flex items-center gap-1 bg-purple-100 hover:bg-purple-200 text-purple-700 dark:bg-purple-900/50 dark:hover:bg-purple-800 dark:text-purple-300 px-2 py-0.5 rounded transition-colors text-[9px]">
              <Box size={10} /> Add Object
            </button>
          </div>

          <div className="flex flex-col gap-2 pb-2">
            {config.arenaObjects.map(obj => (
              <div key={obj.id} className="flex flex-col gap-1 border-b border-gray-200 dark:border-neutral-800 pb-2 relative group">
                <button onClick={() => removeArenaObject(obj.id)} className="absolute top-0 right-0 text-gray-400 hover:text-red-500 transition-colors opacity-50 group-hover:opacity-100 z-10 bg-gray-50 dark:bg-neutral-900 rounded pl-1">
                  <X size={12} />
                </button>

                <div className="flex items-center gap-2 pr-6 mb-1">
                  <span className={`text-[9px] font-bold px-1 rounded tracking-wider uppercase shrink-0 ${obj.isStatic ? 'bg-gray-300 dark:bg-neutral-700 text-gray-600 dark:text-gray-400' : 'bg-purple-200 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400'}`}>
                    {obj.isStatic ? 'FIXED' : 'PROP'}
                  </span>
                  <input type="text" value={obj.name} onChange={e => updateArenaObject(obj.id, 'name', e.target.value)} className="bg-transparent text-gray-800 dark:text-gray-200 font-bold w-full outline-none border-b border-transparent hover:border-gray-300 dark:hover:border-neutral-700 focus:border-purple-500 transition-colors truncate" />
                  <input type="color" value={obj.color || (obj.isStatic ? DEFAULT_COLORS.arena_static : DEFAULT_COLORS.arena_prop)} onChange={e => updateArenaObject(obj.id, 'color', e.target.value)} className="w-5 h-5 p-0 border-0 rounded cursor-pointer bg-transparent shrink-0" />
                </div>

                <div className="flex gap-4 items-center text-[10px] text-gray-500 mt-1 flex-wrap">
                  <label className="flex items-center gap-1">W:
                    <input type="number" min="5" value={obj.w} onChange={e => updateArenaObject(obj.id, 'w', e.target.value)} className="w-10 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-purple-500 text-center" />
                  </label>
                  <label className="flex items-center gap-1">H:
                    <input type="number" min="5" value={obj.h} onChange={e => updateArenaObject(obj.id, 'h', e.target.value)} className="w-10 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-purple-500 text-center" />
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input type="checkbox" checked={obj.isStatic} onChange={e => updateArenaObject(obj.id, 'isStatic', e.target.checked)} />
                    Fixed Wall
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input type="checkbox" disabled={obj.isStatic} checked={!obj.isStatic && obj.isPickable} onChange={e => updateArenaObject(obj.id, 'isPickable', e.target.checked)} />
                    Pickable
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[10px] text-gray-500 mt-1">
                  <label className="flex items-center gap-1">X:
                    <input type="number" value={Math.round(obj.x)} onChange={e => updateArenaObject(obj.id, 'x', e.target.value)} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-purple-500" />
                  </label>
                  <label className="flex items-center gap-1">Y:
                    <input type="number" value={Math.round(obj.y)} onChange={e => updateArenaObject(obj.id, 'y', e.target.value)} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-purple-500" />
                  </label>
                  <label className="flex items-center gap-1">Ang:
                    <input type="number" value={obj.angle || 0} onChange={e => updateArenaObject(obj.id, 'angle', e.target.value)} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 outline-none focus:border-purple-500" />
                  </label>
                </div>
              </div>
            ))}

            {config.arenaObjects.length === 0 && (
              <div className="text-center text-gray-400 italic mt-4 border border-dashed border-gray-300 dark:border-gray-700 p-2 rounded">
                No Custom Objects
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}