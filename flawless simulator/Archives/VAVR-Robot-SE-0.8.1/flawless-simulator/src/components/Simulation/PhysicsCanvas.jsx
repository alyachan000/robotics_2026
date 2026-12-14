// src/components/Simulation/PhysicsCanvas.jsx
import React, { useRef, useEffect } from 'react';

const getOppositeColor = (hex) => {
  if (hex.indexOf('#') === 0) hex = hex.slice(1);
  if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  let r = 255 - parseInt(hex.slice(0, 2), 16), g = 255 - parseInt(hex.slice(2, 4), 16), b = 255 - parseInt(hex.slice(4, 6), 16);
  if (Math.abs(r - 128) < 30 && Math.abs(g - 128) < 30 && Math.abs(b - 128) < 30) return r > 128 ? '#000000' : '#ffffff';
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

export default function PhysicsCanvas({ config, arenaObjects, mapImage, sim, onSize, onPoseCommit }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ pose: null, arena: [], ui: {}, us: {}, buz: {}, grab: {} });
  const propsRef = useRef({ config, arenaObjects });
  propsRef.current = { config, arenaObjects };

  useEffect(() => {
    const canvas = canvasRef.current;
    const fit = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      canvas.width = r.width; canvas.height = r.height;
      onSize(r.width, r.height);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(canvas.parentElement);
    const un = sim.subscribe((t) => {
      stateRef.current = { pose: t.robot, arena: t.arena, ui: t.ui, us: t.us, buz: t.buz, grab: t.grab };
      if (t.committed) onPoseCommit(t.committed);
    });
    let raf;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const { config: cfg, arenaObjects: objs } = propsRef.current;
      const S = stateRef.current;
      // Walls
      ctx.fillStyle = '#52525b';
      ctx.fillRect(0, 0, canvas.width, 20); ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
      ctx.fillRect(0, 0, 20, canvas.height); ctx.fillRect(canvas.width - 20, 0, 20, canvas.height);
      // Arena objects (live poses)
      objs.forEach((o, i) => {
        const p = S.arena[i] || o;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
        ctx.fillStyle = o.color || (o.isStatic ? '#52525b' : '#a855f7');
        ctx.fillRect(-o.w / 2, -o.h / 2, o.w, o.h);
        ctx.restore();
      });
      if (!S.pose || !cfg) return;
      // Robot — FULL legacy detail
      ctx.save(); ctx.translate(S.pose.x, S.pose.y); ctx.rotate(S.pose.angle);
      const w = Math.max(10, cfg.robotBuild.chassisW), h = Math.max(10, cfg.robotBuild.chassisH);
      const cc = cfg.robotBuild.chassisColor || '#3b82f6', oc = getOppositeColor(cc);
      ctx.fillStyle = cc; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeStyle = oc; ctx.globalAlpha = 0.3; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = -w / 2; x <= w / 2; x += 10) { ctx.moveTo(x, -h / 2); ctx.lineTo(x, h / 2); }
      for (let y = -h / 2; y <= h / 2; y += 10) { ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); }
      ctx.stroke();
      ctx.globalAlpha = 0.9; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(15, 0); ctx.lineTo(10, -5); ctx.moveTo(15, 0); ctx.lineTo(10, 5); ctx.stroke();
      ctx.globalAlpha = 1;
      cfg.robotBuild.parts.forEach(p => {
        const hex = p.color || '#000', opp = getOppositeColor(hex), a = (p.angle || 0) * Math.PI / 180;
        ctx.fillStyle = opp; ctx.strokeStyle = opp; ctx.lineWidth = 1.5;
        // base body rect
        ctx.save(); ctx.translate(p.offsetX, p.offsetY); ctx.rotate(a);
        ctx.globalAlpha = 0.9;
        let pw = 6, ph = 6;
        if (p.type === 'dc_motor') { pw = 14; ph = 6; } else if (p.type === 'ultrasonic') { pw = 6; ph = 12; }
        else if (p.type === 'ir_sensor') { pw = 4; ph = 4; } else if (p.type === 'grabber') { pw = 10; ph = 8; }
        ctx.fillStyle = hex; ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
        ctx.restore();
        if (p.type === 'grabber') {
          ctx.beginPath(); ctx.moveTo(p.offsetX - 3, p.offsetY - 5); ctx.lineTo(p.offsetX + 4, p.offsetY - 5); ctx.lineTo(p.offsetX + 6, p.offsetY - 3); ctx.lineTo(p.offsetX + 6, p.offsetY + 3); ctx.lineTo(p.offsetX + 4, p.offsetY + 5); ctx.lineTo(p.offsetX - 3, p.offsetY + 5); ctx.closePath(); ctx.fill();
          if (stateRef.current.grab[p.id]) { ctx.strokeStyle = '#a855f7'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.offsetX, p.offsetY); ctx.lineTo(p.offsetX + Math.cos(a) * 20, p.offsetY + Math.sin(a) * 20); ctx.stroke(); }
          else if (S.ui[p.id]?.c === 'high') { ctx.strokeStyle = '#eab308'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.offsetX + 5, p.offsetY, 6, 0, Math.PI * 2); ctx.stroke(); }
        } else if (p.type === 'buzzer') {
          ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 3, 0, 2 * Math.PI); ctx.fill();
          ctx.fillStyle = hex; ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 1, 0, 2 * Math.PI); ctx.fill();
          if (S.buz[p.id]) { ctx.strokeStyle = hex; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 6, -Math.PI / 4, Math.PI / 4); ctx.stroke(); ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 9, -Math.PI / 4, Math.PI / 4); ctx.stroke(); }
        } else if (p.type === 'ultrasonic') {
          const dist = S.us[p.id] ?? (p.range || 400);
          ctx.beginPath(); ctx.strokeStyle = hex; ctx.globalAlpha = 0.3; ctx.moveTo(p.offsetX, p.offsetY);
          ctx.lineTo(p.offsetX + Math.cos(a) * dist, p.offsetY + Math.sin(a) * dist); ctx.stroke(); ctx.globalAlpha = 1;
        } else if (p.type === 'ir_sensor') {
          ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 1.5, 0, 2 * Math.PI); ctx.fill();
          ctx.beginPath(); ctx.strokeStyle = hex; ctx.globalAlpha = p.irMode === 'object' ? 0.3 : 1;
          ctx.moveTo(p.offsetX, p.offsetY);
          ctx.lineTo(p.offsetX + Math.cos(a) * (p.irMode === 'object' ? 40 : 3), p.offsetY + Math.sin(a) * (p.irMode === 'object' ? 40 : 3));
          ctx.stroke(); ctx.globalAlpha = 1;
        } else {
          ctx.beginPath(); ctx.arc(p.offsetX, p.offsetY, 2, 0, 2 * Math.PI); ctx.fill();
          ctx.beginPath(); ctx.moveTo(p.offsetX, p.offsetY); ctx.lineTo(p.offsetX + Math.cos(a) * 5, p.offsetY + Math.sin(a) * 5); ctx.stroke();
        }
      });
      ctx.restore();
    };
    draw();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); un(); };
  }, [sim]);

  // --- Mouse drag (legacy MouseConstraint behavior) ---
  const toLocal = (e) => { const r = canvasRef.current.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const hit = (pt) => {
    const S = stateRef.current, { config: cfg, arenaObjects: objs } = propsRef.current;
    if (S.pose && cfg) {
      const c = Math.cos(-S.pose.angle), s = Math.sin(-S.pose.angle), dx = pt.x - S.pose.x, dy = pt.y - S.pose.y;
      const lx = dx * c - dy * s, ly = dx * s + dy * c;
      if (Math.abs(lx) < cfg.robotBuild.chassisW / 2 + 5 && Math.abs(ly) < cfg.robotBuild.chassisH / 2 + 5) return { kind: 'robot' };
    }
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = objs[i]; if (o.isStatic) continue;
      const p = S.arena[i] || o, c = Math.cos(-p.angle), s = Math.sin(-p.angle), dx = pt.x - p.x, dy = pt.y - p.y;
      if (Math.abs(dx * c - dy * s) < o.w / 2 + 3 && Math.abs(dx * s + dy * c) < o.h / 2 + 3) return { kind: 'arena', i };
    }
    return null;
  };
  const onPointerDown = (e) => {
    const h = hit(toLocal(e)); if (!h) return;
    sim.dragStart(h);
    const mv = (ev) => { const p = toLocal(ev); sim.dragMove(p.x, p.y); };
    const up = () => { sim.dragEnd(); document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
  };

  return <canvas ref={canvasRef} onPointerDown={onPointerDown} className="absolute inset-0 cursor-grab active:cursor-grabbing" />;
}