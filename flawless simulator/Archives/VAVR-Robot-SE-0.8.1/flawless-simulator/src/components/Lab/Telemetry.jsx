// src/components/Lab/Telemetry.jsx
import React, { useEffect, useRef } from 'react';
import { Monitor, Crosshair } from 'lucide-react';

export default function Telemetry({ sim, onTeleport }) {
  const xRef = useRef(null), yRef = useRef(null), aRef = useRef(null);

  useEffect(() => sim.subscribe((t) => {
    const d = (((t.robot.angle * 180 / Math.PI) % 360) + 360) % 360;
    const pb = document.getElementById('hud-portb');
    const hx = document.getElementById('hud-x');
    const hy = document.getElementById('hud-y');
    const ha = document.getElementById('hud-angle');
    if (pb) pb.innerText = (t.portB || 0).toString(2).padStart(8, '0');
    if (hx) hx.innerText = Math.round(t.robot.x);
    if (hy) hy.innerText = Math.round(t.robot.y);
    if (ha) ha.innerText = d.toFixed(2);
  }), [sim]);

  const apply = () => {
    const x = parseFloat(xRef.current.value);
    const y = parseFloat(yRef.current.value);
    const a = parseFloat(aRef.current.value);
    onTeleport(isNaN(x) ? 200 : x, isNaN(y) ? 250 : y, (isNaN(a) ? 0 : a) * Math.PI / 180);
  };

  return (
    <div className="flex-1 bg-gray-50 dark:bg-neutral-900 border border-gray-200 dark:border-transparent p-2 rounded flex flex-col gap-2 overflow-y-auto">
      <div className="flex flex-col text-xs text-gray-600 dark:text-gray-400 font-mono">
        <div className="text-[10px] text-green-600 dark:text-green-500 font-bold mb-1 tracking-widest flex items-center gap-1 border-b border-gray-200 dark:border-neutral-800 pb-1">
          <Monitor size={12} /> SYS_TELEMETRY
        </div>
        <div className="flex justify-between mt-1"><span>PORTB:</span> <span id="hud-portb">00000000</span></div>
        <div className="flex justify-between text-green-700 dark:text-green-400"><span>CUR_X:</span> <span id="hud-x">200</span></div>
        <div className="flex justify-between text-green-700 dark:text-green-400"><span>CUR_Y:</span> <span id="hud-y">250</span></div>
        <div className="flex justify-between text-green-700 dark:text-green-400"><span>ANGLE:</span> <span><span id="hud-angle">0.00</span>°</span></div>
      </div>

      <div className="flex flex-col pt-2 mt-auto">
        <div className="text-[10px] text-gray-500 font-bold mb-1 tracking-widest flex items-center gap-1 border-b border-gray-200 dark:border-neutral-800 pb-1">
          <Crosshair size={12} /> MANUAL POSE
        </div>
        <div className="grid grid-cols-2 gap-1 text-xs text-gray-600 dark:text-gray-400 font-mono mb-1">
          <div className="flex items-center gap-1"><span>X:</span>
            <input ref={xRef} id="input-x" type="number" defaultValue={200} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 text-green-700 dark:text-green-400 focus:outline-none focus:border-green-500" />
          </div>
          <div className="flex items-center gap-1"><span>Y:</span>
            <input ref={yRef} id="input-y" type="number" defaultValue={250} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 text-green-700 dark:text-green-400 focus:outline-none focus:border-green-500" />
          </div>
          <div className="flex items-center gap-1 col-span-2"><span>Ang:</span>
            <input ref={aRef} id="input-angle" type="number" defaultValue={0} className="w-full min-w-0 bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 rounded px-1 text-green-700 dark:text-green-400 focus:outline-none focus:border-green-500" />
          </div>
        </div>
        <button onClick={apply} className="w-full bg-gray-300 dark:bg-neutral-700 hover:bg-gray-400 dark:hover:bg-neutral-600 text-gray-800 dark:text-white text-[10px] font-bold py-1 rounded transition-colors">
          APPLY TELEPORT
        </button>
      </div>
    </div>
  );
}