// src/components/Editor/MultiTabEditor.jsx
import React from 'react';
import Editor, { loader } from '@monaco-editor/react';
import { Plus, X, FileUp, FolderSync } from 'lucide-react';
import { registerArduinoIntelliSense } from './arduinoSnippets';

loader.init().then(registerArduinoIntelliSense);

export default function MultiTabEditor({ tabs, activeTabId, onTabChange, onCodeChange, onAddTab, onCloseTab, theme, krumonMode, onKrumonToggle, onRunHex, isRunning, isLinked, onVsCodeSync }) {
  const activeTab = tabs.find(t => t.id === activeTabId);
  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-800 rounded-lg overflow-hidden border border-gray-300 dark:border-neutral-700 shadow-sm">
      {/* LEGACY HEADER — unchanged aesthetic */}
      <div className="bg-gray-100 dark:bg-neutral-950 p-2 text-sm font-bold text-gray-800 dark:text-gray-300 flex justify-between items-center border-b border-gray-300 dark:border-neutral-700">
        <div className="flex items-center gap-3">
          <span>💻 Monaco Editor</span>
          <button onClick={onKrumonToggle} className={`flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold transition-colors ${krumonMode ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 border-green-300 dark:border-green-800' : 'bg-gray-200 dark:bg-neutral-800 text-gray-500 border-gray-300 dark:border-neutral-700 hover:text-gray-700 dark:hover:text-gray-300'}`} title="Toggle Legacy Krumon v.130715 Compatibility Mode">
            <div className={`w-2 h-2 rounded-full ${krumonMode ? 'bg-green-500' : 'bg-gray-400 dark:bg-gray-500'}`}></div>
            KRUMON V.130715
          </button>
          <button onClick={onVsCodeSync} className="flex items-center gap-1.5 px-2 py-0.5 rounded border text-[10px] font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-900 hover:bg-blue-200 transition-colors" title="One-way sync: local folder (VS Code) is source of truth">
            <FolderSync size={10} /> {isLinked ? 'PULL VS CODE' : 'LINK VS CODE'}
          </button>
        </div>
        <label className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded transition-colors border ${isRunning ? 'bg-gray-200 text-gray-400 dark:bg-gray-700 dark:text-gray-500 border-gray-300 dark:border-gray-600 cursor-not-allowed' : 'bg-blue-100 dark:bg-blue-900/40 hover:bg-blue-200 dark:hover:bg-blue-800/80 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-900 cursor-pointer'}`} title="Run Local .hex File (Offline Mode)">
          <FileUp size={12} /> Run Local .HEX
          <input type="file" accept=".hex" className="hidden" disabled={isRunning} onChange={onRunHex} />
        </label>
      </div>
      {/* NEW: TAB STRIP (feature addition, neutral styling) */}
      <div className="flex bg-gray-100 dark:bg-neutral-900 border-b border-gray-300 dark:border-neutral-700 overflow-x-auto">
        {tabs.map(tab => (
          <div key={tab.id} onClick={() => onTabChange(tab.id)} className={`group flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono cursor-pointer border-r border-gray-300 dark:border-neutral-700 whitespace-nowrap ${tab.id === activeTabId ? 'bg-white dark:bg-neutral-800 text-blue-600 dark:text-blue-400 font-bold border-t-2 border-t-blue-500' : 'text-gray-500 hover:bg-gray-200 dark:hover:bg-neutral-800'}`}>
            {tab.name}
            {tabs.length > 1 && <X size={11} className="opacity-40 group-hover:opacity-100 hover:text-red-500" onClick={(e) => { e.stopPropagation(); onCloseTab(tab.id); }} />}
          </div>
        ))}
        <button onClick={onAddTab} className="px-2.5 text-gray-500 hover:text-blue-500 hover:bg-gray-200 dark:hover:bg-neutral-800" title="New Tab"><Plus size={13} /></button>
      </div>
      <div className="flex-grow">
        <Editor height="100%" defaultLanguage="cpp" theme={theme} value={activeTab?.content || ''} onChange={(v) => onCodeChange(activeTabId, v ?? '')}
          options={{ minimap: { enabled: false }, fontSize: 14, wordBasedSuggestions: true, suggest: { showKeywords: true, showWords: true } }} />
      </div>
    </div>
  );
}