// src/hooks/useSimulation.js
import { useEffect, useRef, useState, useCallback } from 'react';

export function useSimulation() {
  const [isRunning, setIsRunning] = useState(false);
  const workerRef = useRef(null);
  const lastTickRef = useRef(null);
  const listenersRef = useRef(new Set());

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/simulation.worker.js', import.meta.url), { type: 'module' });
    workerRef.current.onmessage = (e) => {
      if (e.data.type !== 'TICK') return;
      lastTickRef.current = e.data;
      listenersRef.current.forEach(fn => fn(e.data));
    };
    return () => workerRef.current?.terminate();
  }, []);

  const subscribe = useCallback((fn) => { listenersRef.current.add(fn); return () => listenersRef.current.delete(fn); }, []);
  const post = useCallback((type, payload) => workerRef.current?.postMessage({ type, payload }), []);

  const init = useCallback((config, width, height) => post('INIT', { config, width, height }), [post]);
  const flashAndRun = useCallback((hex, baudRate) => { post('SET_BAUD', { baud: parseInt(baudRate, 10) }); post('FLASH_AND_RUN', { hex }); setIsRunning(true); }, [post]);
  const stop = useCallback(() => { post('STOP'); setIsRunning(false); }, [post]);
  const reset = useCallback(() => post('RESET'), [post]);
  const updateConfig = useCallback((config) => post('UPDATE_CONFIG', { config }), [post]);
  const rebuildArena = useCallback((objects) => post('ARENA_REBUILD', { objects }), [post]);
  const setMapPixels = useCallback((data, w, h) => { workerRef.current?.postMessage({ type: 'MAP_PIXELS', payload: { data, w, h } }, [data.buffer]); }, []);
  const resize = useCallback((width, height) => post('RESIZE', { width, height }), [post]);
  const teleport = useCallback((x, y, angle) => post('TELEPORT', { x, y, angle }), [post]);
  const dragStart = useCallback((drag) => post('DRAG_START', drag), [post]);
  const dragMove = useCallback((x, y) => post('DRAG_MOVE', { x, y }), [post]);
  const dragEnd = useCallback(() => post('DRAG_END'), [post]);
  const setBaud = useCallback((baud) => post('SET_BAUD', { baud: parseInt(baud, 10) }), [post]);

  return { isRunning, subscribe, lastTickRef, init, flashAndRun, stop, reset, updateConfig, rebuildArena, setMapPixels, resize, teleport, dragStart, dragMove, dragEnd, setBaud };
}