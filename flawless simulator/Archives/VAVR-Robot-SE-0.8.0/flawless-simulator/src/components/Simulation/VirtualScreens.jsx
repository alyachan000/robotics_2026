// src/components/Simulation/VirtualScreens.jsx
import React, { useEffect, useState } from 'react';

export default function VirtualScreens({ screens, serialLogs }) {
  const [lcdText, setLcdText] = useState('16x2 LCD\nOFFLINE');
  const [oledText, setOledText] = useState('128x64 OLED\nOFFLINE');

  useEffect(() => {
    if (serialLogs.length === 0) return;
    const lastLog = serialLogs[serialLogs.length - 1];
    
    // Parse custom [LCD] serial interceptor
    const lines = lastLog.split('\n');
    lines.forEach(line => {
      if (line.startsWith('[LCD]')) {
        const msg = line.substring(5).replace(/\\n/g, '\n');
        setLcdText(msg);
        setOledText(msg); // Mirror to OLED for now
      }
    });
  }, [serialLogs]);

  if (!screens || screens.length === 0) return null;

  return (
    <div className="flex-1 overflow-y-auto flex flex-col gap-2 p-2">
      {screens.map(disp => (
        <div key={disp.id} className="w-full h-24 shrink-0 bg-white dark:bg-neutral-800 rounded-lg border border-gray-300 dark:border-neutral-700 p-2 shadow-sm flex flex-col relative overflow-hidden">
          <div className="text-[9px] text-gray-500 font-bold mb-1 uppercase truncate">{disp.name}</div>
          
          {disp.type === 'lcd16x2' && (
            <div className="flex-1 w-full bg-[#a3d132] border-[4px] border-[#8baf28] rounded flex items-center justify-center shadow-inner relative overflow-hidden">
              <div className="text-[#1f2937] font-mono font-bold text-center z-10 leading-snug tracking-widest text-sm whitespace-pre-wrap">
                {lcdText}
              </div>
            </div>
          )}

          {disp.type === 'oled128x64' && (
            <div className="flex-1 w-full bg-[#0a0a0a] border-[2px] border-gray-700 rounded flex items-center justify-center shadow-inner relative overflow-hidden">
              <div className="text-cyan-400 font-mono font-bold text-center z-10 text-[10px] tracking-wide shadow-cyan-500/50 drop-shadow-[0_0_8px_rgba(14,165,233,0.8)] whitespace-pre-wrap">
                {oledText}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}