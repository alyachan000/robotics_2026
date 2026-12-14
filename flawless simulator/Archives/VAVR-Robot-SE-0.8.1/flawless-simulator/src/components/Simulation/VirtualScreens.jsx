// src/components/Simulation/VirtualScreens.jsx
import React, { useEffect, useRef } from 'react';

export default function VirtualScreens({ screens, sim, isRunning }) {
  const refs = useRef({});
  useEffect(() => sim.subscribe((t) => {
    if (t.lcd !== undefined) Object.values(refs.current).forEach(el => { if (el) el.textContent = t.lcd; });
  }), [sim]);
  useEffect(() => {
    Object.values(refs.current).forEach(el => {
      if (!el) return;
      if (!isRunning) el.innerHTML = el.dataset.screenType === 'lcd16x2' ? '16x2 LCD<br/>OFFLINE' : '128x64 OLED<br/>OFFLINE';
      else el.textContent = '';
    });
  }, [isRunning]);
  if (!screens.length) return null;
  return (
    <div className="flex-1 overflow-y-auto flex flex-col gap-2">
      {screens.map(d => (
        <div key={d.id} className="w-full h-24 shrink-0 bg-white dark:bg-neutral-800 rounded-lg border border-gray-300 dark:border-neutral-700 p-2 shadow-sm flex flex-col relative overflow-hidden">
          <div className="text-[9px] text-gray-500 font-bold mb-1 uppercase truncate">{d.name}</div>
          {d.type === 'lcd16x2' ? (
            <div className="flex-1 w-full bg-[#a3d132] border-[4px] border-[#8baf28] rounded flex items-center justify-center shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,0,0,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.5)_1px,transparent_1px)] bg-[size:4px_4px]"></div>
              <div ref={el => (refs.current[d.id] = el)} data-screen-type="lcd16x2" className="screen-text-content text-[#1f2937] font-mono font-bold text-center z-10 leading-snug tracking-widest text-sm drop-shadow-[1px_1px_0_rgba(255,255,255,0.4)] whitespace-pre-wrap w-full px-2 break-all overflow-hidden max-h-full flex items-center justify-center">16x2 LCD<br/>OFFLINE</div>
            </div>
          ) : (
            <div className="flex-1 w-full bg-[#0a0a0a] border-[2px] border-gray-700 rounded flex items-center justify-center shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(14,165,233,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.1)_1px,transparent_1px)] bg-[size:2px_2px]"></div>
              <div ref={el => (refs.current[d.id] = el)} data-screen-type="oled128x64" className="screen-text-content text-cyan-400 font-mono font-bold text-center z-10 text-[10px] tracking-wide shadow-cyan-500/50 drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] whitespace-pre-wrap w-full px-2 break-all overflow-hidden max-h-full flex items-center justify-center">128x64 OLED<br/>OFFLINE</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}