// src/hooks/useMapPixels.js
import { useRef, useCallback, useEffect } from 'react';

export function useMapPixels(sim, mapImage) {
  const sizeRef = useRef({ w: 0, h: 0 });
  const offRef = useRef(null);
  if (!offRef.current) offRef.current = document.createElement('canvas');

  const update = useCallback(() => {
    const { w, h } = sizeRef.current;
    if (!w || !h) return;
    const c = offRef.current; c.width = w; c.height = h;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    const done = () => { const img = ctx.getImageData(0, 0, w, h); sim.setMapPixels(img.data, w, h); };
    if (mapImage) {
      const im = new Image();
      im.onload = () => { ctx.drawImage(im, (w - im.width) / 2, (h - im.height) / 2); done(); };
      im.src = mapImage;
    } else done();
  }, [mapImage, sim]);

  useEffect(() => { update(); }, [update]);

  const noteSize = useCallback((w, h) => { sizeRef.current = { w, h }; update(); }, [update]);
  return { noteSize };
}