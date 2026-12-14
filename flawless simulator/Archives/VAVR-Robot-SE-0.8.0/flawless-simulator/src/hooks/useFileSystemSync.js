// src/hooks/useFileSystemSync.js
import { useState, useCallback } from 'react';

export function useFileSystemSync(onFilesLoaded) {
  const [dirHandle, setDirHandle] = useState(null);

  const linkWorkspace = async () => {
    try {
      if (!('showDirectoryPicker' in window)) {
        alert('File System Access API not supported in this browser. Please use Chrome or Edge.');
        return;
      }
      const handle = await window.showDirectoryPicker();
      setDirHandle(handle);
      await pullFromVSCode(handle);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Sync failed:', err);
      }
    }
  };

  const pullFromVSCode = async (handle = dirHandle) => {
    if (!handle) return;
    const files = [];

    try {
      for await (const entry of handle.values()) {
        if (entry.kind === 'file' && (entry.name.endsWith('.ino') || entry.name.endsWith('.cpp'))) {
          const file = await entry.getFile();
          const content = await file.text();
          files.push({ name: entry.name, content, id: entry.name });
        }
      }

      if (files.length > 0 && onFilesLoaded) {
        onFilesLoaded(files);
      }
    } catch (err) {
      console.error('Failed to read files:', err);
    }
  };

  return { linkWorkspace, pullFromVSCode, isLinked: !!dirHandle };
}