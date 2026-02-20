'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// ─── Particle canvas ──────────────────────────────────────────────────────────

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
};

function NeuralParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.4 + 0.4,
      opacity: Math.random() * 0.28 + 0.06,
    }));

    const CONNECTION_DIST = 130;
    let raf: number;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update positions
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      }

      // Draw connection lines (neural network feel)
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.07;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59,130,246,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw dots on top
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const HEADLINE = 'THE SAME AI THAT DRIVES TESLA, NOW WALKS';

const GRID = [
  {
    value: '8',
    label: 'CAMERAS',
    sub: 'SURROUND VISION · 360°',
    accent: true,
  },
  {
    value: 'VISION',
    label: 'ONLY',
    sub: 'NO LIDAR · NO RADAR',
    accent: false,
  },
  {
    value: '48',
    label: 'NEURAL NETS',
    sub: 'ONBOARD INFERENCE ENGINE',
    accent: true,
  },
  {
    value: '70K',
    label: 'GPU HRS',
    sub: 'PER TRAINING CYCLE',
    accent: false,
  },
];

// ─── Variants ─────────────────────────────────────────────────────────────────

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const wordVariants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.72, ease: EASE },
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.055 } },
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AIBrainSection({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="relative w-full min-h-screen bg-[#030303] overflow-hidden flex flex-col items-center justify-center py-32 px-8"
    >
      <NeuralParticleCanvas />

      {/* Vertical accent line from top */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-[#3B82F6]/50 origin-top pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center w-full">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-syncopate text-[#3B82F6] text-[8px] tracking-[0.55em] uppercase mb-10 glow-blue"
        >
          NEURAL INTELLIGENCE · FSD ARCHITECTURE
        </motion.div>

        {/* Headline — word by word reveal */}
        <motion.h2
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="font-bebas text-metallic tracking-[0.1em] leading-none mb-6"
          style={{ fontSize: 'clamp(2.5rem, 6.5vw, 7rem)' }}
        >
          {HEADLINE.split(' ').map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              className="inline-block mr-[0.22em]"
            >
              {word}
            </motion.span>
          ))}
        </motion.h2>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-syncopate text-white/20 text-[9px] tracking-[0.35em] uppercase max-w-sm mx-auto mb-20"
        >
          TRAINED ON REAL-WORLD DATA · UPDATED OVER THE AIR
        </motion.p>

        {/* 2 × 2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {GRID.map((card, i) => (
            <motion.div
              key={card.value + card.label}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.75,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative border bg-[#3B82F6]/[0.025] p-7 text-left overflow-hidden group cursor-default transition-all duration-500 hover:bg-[#3B82F6]/[0.05]"
              style={{ borderColor: 'rgba(59,130,246,0.18)' }}
              whileHover={{ borderColor: 'rgba(59,130,246,0.45)' }}
            >
              {/* Corner accent — top-left */}
              <div className="absolute top-0 left-0 w-6 h-px bg-[#3B82F6]/60 group-hover:w-10 transition-all duration-500" />
              <div className="absolute top-0 left-0 h-6 w-px bg-[#3B82F6]/60 group-hover:h-10 transition-all duration-500" />

              {/* Blue pulse dot */}
              <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-[#3B82F6]/50 group-hover:bg-[#3B82F6] transition-colors duration-300 shadow-[0_0_6px_rgba(59,130,246,0.6)]" />

              <div
                className="font-bebas text-white tracking-[0.03em] leading-none"
                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.8rem)' }}
              >
                {card.value}
              </div>
              <div className="font-bebas text-[#3B82F6] tracking-[0.25em] text-lg mt-1 leading-none">
                {card.label}
              </div>
              <div className="font-syncopate text-white/22 text-[7px] tracking-[0.3em] uppercase mt-4 leading-relaxed">
                {card.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Vertical accent line to bottom */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-t from-transparent to-[#3B82F6]/40 origin-bottom pointer-events-none"
      />
    </section>
  );
}
