// src/components/Simulation/PhysicsCanvas.jsx
import React, { useRef, useEffect } from 'react';

export default function PhysicsCanvas({ robotState, config }) {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctxRef.current = ctx;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!ctx || !robotState) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid
      ctx.strokeStyle = 'rgba(128, 128, 128, 0.2)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw robot
      if (config && robotState) {
        ctx.save();
        ctx.translate(robotState.x, robotState.y);
        ctx.rotate(robotState.angle);

        const w = config.robotBuild.chassisW || 50;
        const h = config.robotBuild.chassisH || 30;
        const color = config.robotBuild.chassisColor || '#3b82f6';

        ctx.fillStyle = color;
        ctx.fillRect(-w / 2, -h / 2, w, h);

        // Direction arrow
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(15, 0);
        ctx.lineTo(10, -5);
        ctx.moveTo(15, 0);
        ctx.lineTo(10, 5);
        ctx.stroke();

        // Draw parts
        config.robotBuild.parts.forEach(part => {
          ctx.fillStyle = part.color || '#000000';
          ctx.fillRect(part.offsetX - 3, part.offsetY - 3, 6, 6);
        });

        ctx.restore();
      }

      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [robotState, config]);

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full h-full bg-[#e5e5e5]"
    />
  );
}