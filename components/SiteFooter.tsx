'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// ─── Ambient particle canvas ──────────────────────────────────────────────────

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  opacity: number;
};

function FooterParticles() {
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

    const particles: Particle[] = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.1 + 0.3,
      opacity: Math.random() * 0.18 + 0.04,
    }));

    let raf: number;

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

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

// ─── Footer ───────────────────────────────────────────────────────────────────

const FOOTER_LINKS = [
  { label: 'Privacy', href: '#' },
  { label: 'Engineering Blog', href: '#' },
  { label: 'Careers', href: '#' },
];

export default function SiteFooter({ id }: { id?: string }) {
  return (
    <footer
      id={id}
      className="relative w-full bg-black border-t border-white/[0.04] overflow-hidden pt-28 pb-14 px-8 md:px-16"
    >
      <FooterParticles />

      {/* Subtle blue gradient bloom — top center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#3B82F6]/[0.025] blur-[80px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Large display headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <div
            className="font-bebas text-metallic tracking-[0.18em] leading-none"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 9rem)' }}
          >
            THE FUTURE WALKS
          </div>
          <div className="mt-5 font-syncopate text-white/20 text-[8px] tracking-[0.5em] uppercase">
            TESLA OPTIMUS &nbsp;·&nbsp; GEN 3 &nbsp;·&nbsp; 2025
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent origin-center mb-12"
        />

        {/* Bottom bar — two columns */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">

          {/* Left — copyright */}
          <div className="flex flex-col gap-2">
            <div
              className="font-bebas text-white/60 tracking-[0.35em]"
              style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)' }}
            >
              OPTIMUS
            </div>
            <div className="font-syncopate text-white/15 text-[7px] tracking-[0.4em] uppercase">
              OPTIMUS GEN 3 © 2025 TESLA INC
            </div>
            <div className="font-syncopate text-white/10 text-[6px] tracking-[0.3em] uppercase mt-1">
              CONCEPT SHOWCASE · NOT AN OFFICIAL PRODUCT PAGE
            </div>
          </div>

          {/* Right — links */}
          <div className="flex items-center gap-8">
            {FOOTER_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-syncopate text-white/25 hover:text-white/60 text-[8px] tracking-[0.35em] uppercase transition-colors duration-400 relative group"
              >
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#3B82F6]/50 group-hover:w-full transition-all duration-400" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
