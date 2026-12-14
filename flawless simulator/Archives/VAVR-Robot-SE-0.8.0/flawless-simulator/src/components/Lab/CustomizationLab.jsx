// src/components/Lab/CustomizationLab.jsx
import React, { useState } from 'react';
import { Plus, X, Wrench } from 'lucide-react';

const DEFAULT_COLORS = {
  chassis: '#3b82f6',
  dc_motor: '#000000',
  ultrasonic: '#ef4444',
  ir_sensor: '#22c55e',
  grabber: '#06b6d4',
  buzzer: '#f59e0b',
  imu: '#a855f7',
  lcd16x2: '#84cc16',
  oled128x64: '#0ea5e9',
  arena_static: '#52525b',
  arena_prop: '#a855f7'
};

export default function CustomizationLab({ config, onConfigChange }) {
  const [activeTab, setActiveTab] = useState('robot');
  const [newPartType, setNewPartType] = useState('dc_motor');

  const updateChassis = (key, value) => {
    onConfigChange({
      ...config,
      robotBuild: {
        ...config.robotBuild,
        [key]: key === 'chassisColor' ? value : Math.max(10, Number(value))
      }
    });
  };

  const addPart = () => {
    const newPart = {
      id: Math.random().toString(36).substr(2, 9),
      type: newPartType,
      name: `New ${newPartType}`,
      offsetX: 0,
      offsetY: 0,
      angle: 0,
      color: DEFAULT_COLORS[newPartType] || '#000000',
      pin: 9,
      pinDir: 7
    };

    onConfigChange({
      ...config,
      robotBuild: {
        ...config.robotBuild,
        parts: [...config.robotBuild.parts, newPart]
      }
    });
  };

  const removePart = (id) => {
    onConfigChange({
      ...config,
      robotBuild: {
        ...config.robotBuild,
        parts: config.robotBuild.parts.filter(p => p.id !== id)
      }
    });
  };

  const updatePart = (id, key, value) => {
    onConfigChange({
      ...config,
      robotBuild: {
        ...config.robotBuild,
        parts: config.robotBuild.parts.map(p => 
          p.id === id ? { ...p, [key]: key === 'name' || key === 'color' ? value : Number(value) } : p
        )
      }
    });
  };

  return (
    <div className="flex-1 bg-white dark:bg-neutral-800 rounded-lg border border-gray-300 dark:border-neutral-700 p-3 flex flex-col overflow-hidden">
      <div className="text-sm font-bold text-gray-800 dark:text-gray-300 mb-2 flex justify-between items-center border-b border-gray-200 dark:border-neutral-700 pb-2">
        <div className="flex items-center gap-2">
          <Wrench size={16} />
          Customization Lab
          <div className="flex bg-gray-200 dark:bg-neutral-800 p-0.5 rounded ml-2">
            <button 
              onClick={() => setActiveTab('robot')} 
              className={`px-3 py-1 text-[10px] font-bold rounded transition-colors ${
                activeTab === 'robot' ? 'bg-white dark:bg-neutral-600 shadow-sm text-blue-600' : 'text-gray-500'
              }`}
            >
              ROBOT
            </button>
            <button 
              onClick={() => setActiveTab('arena')} 
              className={`px-3 py-1 text-[10px] font-bold rounded transition-colors ${
                activeTab === 'arena' ? 'bg-white dark:bg-neutral-600 shadow-sm text-purple-600' : 'text-gray-500'
              }`}
            >
              ARENA
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'robot' && (
        <div className="flex-1 text-[11px] font-mono bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-transparent p-2 rounded overflow-y-auto">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-200 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <span className="text-blue-500">CHASSIS SIZE</span>
              <input 
                type="color" 
                value={config.robotBuild.chassisColor} 
                onChange={(e) => updateChassis('chassisColor', e.target.value)} 
                className="w-5 h-5 p-0 border-0 rounded cursor-pointer" 
              />
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1">
                <span className="text-gray-500 text-[10px]">W:</span>
                <input 
                  type="number" 
                  min="10" 
                  value={config.robotBuild.chassisW} 
                  onChange={(e) => updateChassis('chassisW', e.target.value)} 
                  className="w-12 bg-white dark:bg-neutral-950 text-blue-600 border border-gray-300 rounded px-1 text-center" 
                />
              </div>
              <div className="flex items-center gap-1">
                <span className="text-gray-500 text-[10px]">H:</span>
                <input 
                  type="number" 
                  min="10" 
                  value={config.robotBuild.chassisH} 
                  onChange={(e) => updateChassis('chassisH', e.target.value)} 
                  className="w-12 bg-white dark:bg-neutral-950 text-blue-600 border border-gray-300 rounded px-1 text-center" 
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mb-2 pb-1 border-b border-gray-200 dark:border-neutral-800">
            <p className="text-gray-500">// COMPONENTS</p>
            <div className="flex gap-1">
              <select 
                value={newPartType} 
                onChange={(e) => setNewPartType(e.target.value)} 
                className="bg-white dark:bg-neutral-950 text-gray-600 border border-gray-300 rounded text-[9px] px-1"
              >
                <option value="dc_motor">DC Motor</option>
                <option value="ultrasonic">Ultrasonic</option>
                <option value="ir_sensor">IR Sensor</option>
                <option value="grabber">Grabber</option>
                <option value="buzzer">Buzzer</option>
              </select>
              <button 
                onClick={addPart} 
                className="flex items-center gap-1 bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-0.5 rounded text-[9px]"
              >
                <Plus size={10} /> Add
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {config.robotBuild.parts.map(part => (
              <div key={part.id} className="flex flex-col gap-1 border-b border-gray-200 dark:border-neutral-800 pb-2 relative group">
                <button 
                  onClick={() => removePart(part.id)} 
                  className="absolute top-0 right-0 text-gray-400 hover:text-red-500 opacity-50 group-hover:opacity-100"
                >
                  <X size={12} />
                </button>

                <div className="flex items-center gap-2 pr-6 mb-1">
                  <span className="text-[9px] bg-gray-200 dark:bg-neutral-800 text-gray-500 font-bold px-1 rounded uppercase">
                    {part.type}
                  </span>
                  <input 
                    type="text" 
                    value={part.name} 
                    onChange={(e) => updatePart(part.id, 'name', e.target.value)} 
                    className="bg-transparent text-gray-800 dark:text-gray-200 font-bold w-full outline-none border-b border-transparent hover:border-gray-300"
                  />
                  <input 
                    type="color" 
                    value={part.color} 
                    onChange={(e) => updatePart(part.id, 'color', e.target.value)} 
                    className="w-5 h-5 p-0 border-0 rounded cursor-pointer" 
                  />
                </div>

                <div className="flex gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-gray-500">PWM:</span>
                    <select 
                      value={part.pin} 
                      onChange={(e) => updatePart(part.id, 'pin', e.target.value)} 
                      className="border border-gray-300 rounded w-10 text-center bg-white"
                    >
                      {Array.from({length: 20}, (_, i) => <option key={i} value={i}>D{i}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[10px] text-gray-500 mt-1">
                  <div className="flex items-center gap-1">
                    <span>X:</span>
                    <input 
                      type="number" 
                      value={part.offsetX} 
                      onChange={(e) => updatePart(part.id, 'offsetX', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-1 bg-white" 
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Y:</span>
                    <input 
                      type="number" 
                      value={part.offsetY} 
                      onChange={(e) => updatePart(part.id, 'offsetY', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-1 bg-white" 
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span>Ang:</span>
                    <input 
                      type="number" 
                      value={part.angle} 
                      onChange={(e) => updatePart(part.id, 'angle', e.target.value)} 
                      className="w-full border border-gray-300 rounded px-1 bg-white" 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'arena' && (
        <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
          Arena configuration coming soon...
        </div>
      )}
    </div>
  );
}