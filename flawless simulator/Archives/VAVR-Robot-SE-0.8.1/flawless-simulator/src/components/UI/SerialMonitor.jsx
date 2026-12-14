// src/components/UI/SerialMonitor.jsx
import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';

export default function SerialMonitor({ sim, baudRate, setBaudRate }) {
    const ref = useRef(null);
    useEffect(() => sim.subscribe(t => {
        if (t.serial && ref.current) { ref.current.textContent += t.serial; ref.current.scrollTop = ref.current.scrollHeight; }
    }), [sim]);
    return (
        <div className="flex-1 bg-gray-50 dark:bg-neutral-950 rounded-lg border border-gray-300 dark:border-neutral-700 flex flex-col overflow-hidden shadow-sm">
            <div className="bg-gray-200 dark:bg-neutral-900 p-2 text-xs font-bold text-gray-600 dark:text-gray-400 flex items-center justify-between border-b border-gray-300 dark:border-neutral-700">
                <div className="flex items-center gap-2"><Terminal size={14} /> SERIAL MONITOR</div>
                <select className="bg-white dark:bg-neutral-950 border border-gray-300 dark:border-neutral-700 text-green-700 dark:text-green-400 rounded outline-none" value={baudRate} onChange={e => setBaudRate(e.target.value)}>
                    <option value="9600">9600 baud</option>
                    <option value="115200">115200 baud</option>
                </select>
            </div>
            <div id="serial-console" ref={ref} className="flex-grow p-2 font-mono text-sm text-green-700 dark:text-green-400 overflow-y-auto whitespace-pre-wrap"></div>
        </div>
    );
}