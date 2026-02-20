'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface HeroScrollProps {
  frames: HTMLImageElement[];
  onProgress?: (progress: number) => void;
}

export default function HeroScroll({ frames, onProgress }: HeroScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, Math.max(0, frames.length - 1)]
  );

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      const img = frames[Math.round(index)];
      if (!canvas || !ctx || !img) return;

      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.naturalWidth || 1920;
      const ih = img.naturalHeight || 1080;

      // object-fit: cover
      const scale = Math.max(cw / iw, ch / ih);
      const sw = iw * scale;
      const sh = ih * scale;
      const sx = (cw - sw) / 2;
      const sy = (ch - sh) / 2;

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, sx, sy, sw, sh);
    },
    [frames]
  );

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  useMotionValueEvent(frameIndex, 'change', (latest) => {
    const rounded = Math.round(latest);
    if (rounded === currentFrameRef.current) return;
    currentFrameRef.current = rounded;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => drawFrame(rounded));
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    onProgress?.(latest);
  });

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [resizeCanvas]);

  // Draw first frame immediately when frames arrive
  useEffect(() => {
    if (frames.length > 0) drawFrame(0);
  }, [frames, drawFrame]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full">
      <canvas
        ref={canvasRef}
        className="sticky top-0 w-full h-screen"
        style={{ background: '#000' }}
      />
    </div>
  );
}
