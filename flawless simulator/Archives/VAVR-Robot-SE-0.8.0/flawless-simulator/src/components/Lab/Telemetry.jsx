// src/components/Lab/Telemetry.jsx
import React, { useState } from 'react';
import { Monitor, Crosshair } from 'lucide-react';

export default function Telemetry({ robotState, portB }) {
  const [targetX, setTargetX] = useState(200);
  const [targetY, setTargetY] = useState(250);
  const [targetAngle, setTargetAngle] = useState(0);

  const deg = robotState ? (((robotState.angle * (180 / Math.PI)) % 360) + 360) % 360 : 0;
  const portBBinary = portB ? portB.toString(2).padStart(8, '0') : '00000000';

  return (
    <div className="w-48 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-transparent p-2 rounded flex flex-col gap-4 overflow-y-auto">
      <div className="flex flex-col text-xs text-gray-600 dark:text-gray-400 font-mono">
        <div className="text-[10px] text-green-600 font-bold mb-1 tracking-widest flex items-center gap-1 border-b border-gray-200 dark:border-neutral-800 pb-1">
          <Monitor size={12} /> SYS_TELEMETRY
        </div>
        <div className="flex justify-between mt-1"><span>PORTB:</span> <span>{portBBinary}</span></div>
        <div className="flex justify-between text-green-700"><span>CUR_X:</span> <span>{Math.round(robotState?.x || 0)}</span></div>
        <div className="flex justify-between text-green-700"><span>CUR_Y:</span> <span>{Math.round(robotState?.y || 0)}</span></div>
        <div className="flex justify-between text-green-700"><span>ANGLE:</span> <span>{deg.toFixed(2)}°</span></div>
      </div>

      <div className="flex flex-col pt-2 border-t border-gray-200 dark:border-neutral-800">
        <div className="text-[10px] text-gray-500 font-bold mb-1 tracking-widest flex items-center gap-1 pb-1">
          <Crosshair size={12} /> MANUAL POSE
        </div>
        <div className="grid grid-cols-2 gap-1 text-xs font-mono mb-2">
          <input type="number" value={targetX} onChange={e => setTargetX(e.target.value)} className="bg-white dark:bg-neutral-950 border border-gray-300 rounded px-1 text-green-700" placeholder="X" />
          <input type="number" value={targetY} onChange={e => setTargetY(e.target.value)} className="bg-white dark:bg-neutral-950 border border-gray-300 rounded px-1 text-green-700" placeholder="Y" />
          <input type="number" value={targetAngle} onChange={e => setTargetAngle(e.target.value)} className="col-span-2 bg-white dark:bg-neutral-950 border border-gray-300 rounded px-1 text-green-700" placeholder="Angle" />
        </div>
        <button className="w-full bg-gray-300 dark:bg-neutral-700 hover:bg-gray-400 text-gray-800 dark:text-white text-[10px] font-bold py-1 rounded transition-colors">
          APPLY TELEPORT
        </button>
      </div>
    </div>
  );
}