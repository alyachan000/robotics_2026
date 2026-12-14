// src/components/Editor/MultiTabEditor.jsx
import React, { useEffect } from 'react';
import Editor, { loader } from '@monaco-editor/react';
import { Plus, X } from 'lucide-react';
import { registerArduinoIntelliSense } from './arduinoSnippets';

loader.init().then(monaco => {
  registerArduinoIntelliSense(monaco);
});

export default function MultiTabEditor({ tabs, activeTabId, onTabChange, onCodeChange, onAddTab, onCloseTab, theme = 'vs-dark' }) {
  const activeTab = tabs.find(t => t.id === activeTabId);

  return (
    <div className="flex flex-col h-full bg-gray-900 rounded-lg overflow-hidden border border-gray-700">
      <div className="flex bg-gray-800 border-b border-gray-700 overflow-x-auto">
        {tabs.map(tab => (
          <div
            key={tab.id}
            className={`flex items-center px-4 py-2 text-xs cursor-pointer border-r border-gray-700 whitespace-nowrap ${
              tab.id === activeTabId ? 'bg-gray-900 text-white' : 'text-gray-400 hover:bg-gray-700'
            }`}
            onClick={() => onTabChange(tab.id)}
          >
            <span className="mr-2">📄</span>
            {tab.name}
            {tabs.length > 1 && (
              <X 
                size={12} 
                className="ml-2 hover:text-red-400" 
                onClick={(e) => { 
                  e.stopPropagation(); 
                  onCloseTab(tab.id); 
                }} 
              />
            )}
          </div>
        ))}
        <button 
          onClick={onAddTab} 
          className="px-3 text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
          title="New Tab"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="flex-grow">
        <Editor
          height="100%"
          defaultLanguage="cpp"
          theme={theme}
          value={activeTab?.content || ''}
          onChange={(val) => onCodeChange(activeTabId, val)}
          options={{ 
            minimap: { enabled: false }, 
            fontSize: 14, 
            scrollBeyondLastLine: false,
            automaticLayout: true
          }}
        />
      </div>
    </div>
  );
}