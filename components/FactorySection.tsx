'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const LOCATIONS = [
  {
    city: 'FREMONT',
    label: 'Factory',
    units: '450+',
    tag: 'NORTH AMERICA HQ',
  },
  {
    city: 'AUSTIN',
    label: 'Gigafactory',
    units: '320+',
    tag: 'TEXAS CAMPUS',
  },
  {
    city: 'SHANGHAI',
    label: 'Megapack',
    units: '230+',
    tag: 'ASIA PACIFIC',
  },
];

export default function FactorySection({ id }: { id?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, []);

  return (
    <section id={id} className="relative w-full h-screen overflow-hidden bg-black">
      {/* Background video */}
      <video
        ref={videoRef}
        src="/factory-loop.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      />

      {/* Top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black pointer-events-none" />
      {/* Side vignettes */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70 pointer-events-none" />

      {/* Scanline texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          {/* Pre-label */}
          <div className="font-syncopate text-[#F59E0B] text-[9px] tracking-[0.55em] uppercase mb-8 glow-amber">
            TESLA FACILITIES · 2025
          </div>

          {/* Main headline */}
          <div
            className="font-bebas text-metallic tracking-[0.15em] leading-none mb-6"
            style={{ fontSize: 'clamp(4rem, 10vw, 10rem)' }}
          >
            ALREADY
            <br />
            AT WORK
          </div>

          {/* Subtext */}
          <div className="font-syncopate text-white/35 text-[9px] tracking-[0.35em] uppercase max-w-xs">
            1,000 ROBOTS DEPLOYED
          </div>
          <div className="flex items-center gap-3 mt-2">
            <div className="w-8 h-px bg-white/20" />
            <div className="font-syncopate text-white/25 text-[8px] tracking-[0.35em] uppercase">
              3,000+ TASKS LEARNED
            </div>
            <div className="w-8 h-px bg-white/20" />
          </div>
        </motion.div>

        {/* Location cards — bottom of section */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-3 px-8">
          {LOCATIONS.map((loc, i) => (
            <motion.div
              key={loc.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative border border-white/[0.09] bg-black/55 backdrop-blur-md px-6 py-5 min-w-[140px] max-w-[180px] flex-1 text-center overflow-hidden group hover:border-[#3B82F6]/30 transition-colors duration-500"
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-4 h-px bg-[#3B82F6]/50 group-hover:w-8 transition-all duration-500" />
              <div className="absolute top-0 left-0 h-4 w-px bg-[#3B82F6]/50 group-hover:h-8 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-4 h-px bg-[#3B82F6]/30 group-hover:w-8 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 h-4 w-px bg-[#3B82F6]/30 group-hover:h-8 transition-all duration-500" />

              <div className="font-syncopate text-[#F59E0B] text-[7px] tracking-[0.5em] uppercase mb-2">
                {loc.city}
              </div>
              <div className="font-bebas text-white tracking-[0.2em] text-xl leading-none">
                {loc.label}
              </div>
              <div
                className="font-bebas text-[#3B82F6] tracking-[0.05em] mt-3 glow-blue"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)' }}
              >
                {loc.units}
              </div>
              <div className="font-syncopate text-white/20 text-[6px] tracking-[0.35em] uppercase mt-1">
                UNITS ACTIVE
              </div>
              <div className="mt-3 font-syncopate text-white/15 text-[6px] tracking-[0.3em] uppercase border-t border-white/[0.04] pt-2">
                {loc.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
