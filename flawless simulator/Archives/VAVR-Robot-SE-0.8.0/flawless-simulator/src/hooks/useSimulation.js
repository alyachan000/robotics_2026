// src/hooks/useSimulation.js
import { useState, useEffect, useRef, useCallback } from 'react';

export function useSimulation() {
  const [robotState, setRobotState] = useState({ x: 200, y: 250, angle: 0 });
  const [portB, setPortB] = useState(0);
  const [serialLogs, setSerialLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const workerRef = useRef(null);

  useEffect(() => {
    // Vite requires { type: 'module' } for ES6 imports inside workers
    workerRef.current = new Worker(
      new URL('../workers/simulation.worker.js', import.meta.url), 
      { type: 'module' }
    );

    workerRef.current.onmessage = (e) => {
      const { type, robot, serial, portB: pB } = e.data;

      if (type === 'STATE_UPDATE') {
        setRobotState(robot);
        setPortB(pB);
        if (serial) {
          setSerialLogs(prev => [...prev, serial]);
        }
      }
    };

    return () => workerRef.current?.terminate();
  }, []);

  // ... (Keep the rest of the initWorker, runSimulation, stopSimulation, updateConfig functions from previous response)
  const initWorker = useCallback((config, width = 800, height = 600) => {
    workerRef.current?.postMessage({ type: 'INIT', payload: { config, width, height } });
  }, []);

  const runSimulation = useCallback((hexData) => {
    workerRef.current?.postMessage({ type: 'FLASH_AND_RUN', payload: { hexData } });
    setIsRunning(true);
  }, []);

  const stopSimulation = useCallback(() => {
    workerRef.current?.postMessage({ type: 'STOP' });
    setIsRunning(false);
  }, []);

  const updateConfig = useCallback((config) => {
    workerRef.current?.postMessage({ type: 'UPDATE_CONFIG', payload: { config } });
  }, []);

  return { robotState, portB, serialLogs, isRunning, initWorker, runSimulation, stopSimulation, updateConfig };
}