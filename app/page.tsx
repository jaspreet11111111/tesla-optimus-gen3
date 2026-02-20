'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

// Lazy-load canvas-heavy components (no SSR)
const HeroScroll = dynamic(() => import('@/components/HeroScroll'), { ssr: false });
const HandScroll = dynamic(() => import('@/components/HandScroll'), { ssr: false });

// Regular imports (SSR-safe, but they use 'use client' internally)
import Navbar from '@/components/Navbar';
import StatsRibbon from '@/components/StatsRibbon';
import FactorySection from '@/components/FactorySection';
import AIBrainSection from '@/components/AIBrainSection';
import SiteFooter from '@/components/SiteFooter';

// ─── Constants ────────────────────────────────────────────────────────────────

const TOTAL_FRAMES = 120;

// ─── Image sequence preloader ─────────────────────────────────────────────────

function loadSequence(
  basePath: string,
  onProgress: (n: number) => void
): Promise<HTMLImageElement[]> {
  return new Promise((resolve) => {
    const frames: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    let loaded = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i + 1).padStart(3, '0');
      img.src = `${basePath}ezgif-frame-${num}.jpg`;

      const onLoad = () => {
        frames[i] = img;
        loaded++;
        onProgress(loaded);
        if (loaded === TOTAL_FRAMES) resolve(frames);
      };

      img.decode()
        .then(onLoad)
        .catch(() => {
          img.onload = onLoad;
          img.onerror = onLoad;
        });
    }
  });
}

// ─── Preloader UI ─────────────────────────────────────────────────────────────

function Preloader({ progress }: { progress: number }) {
  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-6">
      {/* Tesla wordmark */}
      <div className="font-syncopate text-white/15 text-[9px] tracking-[0.8em] uppercase">
        TESLA
      </div>

      {/* OPTIMUS display */}
      <div
        className="font-bebas text-metallic tracking-[0.4em]"
        style={{ fontSize: 'clamp(3.5rem, 9vw, 7rem)' }}
      >
        OPTIMUS
      </div>
      <div className="font-syncopate text-[#3B82F6]/50 tracking-[0.55em] text-[8px] uppercase">
        GEN 3
      </div>

      {/* Loading bar */}
      <div className="w-56 mt-6 flex flex-col items-center gap-3">
        <div className="w-full h-px bg-white/[0.06] relative overflow-hidden">
          <motion.div
            className="absolute left-0 top-0 h-full bg-[#3B82F6]"
            style={{ width: `${progress}%` }}
            transition={{ duration: 0.08, ease: 'linear' }}
          />
          {/* Shimmer */}
          <div
            className="absolute top-0 h-full w-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            style={{
              left: `${progress - 6}%`,
              transition: 'left 0.08s linear',
            }}
          />
        </div>
        <div className="font-syncopate text-white/20 text-[8px] tracking-[0.4em]">
          {Math.round(progress)}%
        </div>
      </div>
    </div>
  );
}

// ─── Hero scroll-driven text overlay ─────────────────────────────────────────

function HeroOverlay({ progress }: { progress: number }) {
  const titleOpacity =
    progress < 0.05
      ? progress / 0.05
      : progress < 0.2
      ? 1
      : Math.max(0, 1 - (progress - 0.2) / 0.08);

  const subtitleOpacity =
    progress < 0.08
      ? 0
      : progress < 0.15
      ? (progress - 0.08) / 0.07
      : progress < 0.22
      ? 1
      : Math.max(0, 1 - (progress - 0.22) / 0.06);

  const scrollIndicatorOpacity =
    progress < 0.04
      ? progress / 0.04
      : progress > 0.1
      ? Math.max(0, 1 - (progress - 0.1) / 0.05)
      : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center">
      {/* Main title block */}
      <div style={{ opacity: titleOpacity }} className="text-center px-6">
        {/* Pre-label */}
        <div className="font-syncopate text-white/25 text-[8px] tracking-[0.55em] uppercase mb-6">
          TESLA · 2025
        </div>

        {/* Main headline */}
        <div
          className="font-bebas text-metallic tracking-[0.22em] leading-none"
          style={{ fontSize: 'clamp(4rem, 12vw, 11rem)' }}
        >
          OPTIMUS GEN 3
        </div>

        {/* Subtitle */}
        <div
          className="font-syncopate text-[#3B82F6] glow-blue tracking-[0.4em] uppercase mt-5"
          style={{
            fontSize: 'clamp(0.55rem, 1.4vw, 0.9rem)',
            opacity: subtitleOpacity,
          }}
        >
          THE MACHINE THAT WALKS AMONG US
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{ opacity: scrollIndicatorOpacity }}
        className="absolute bottom-10 flex flex-col items-center gap-3"
      >
        <span className="font-syncopate text-[9px] tracking-[0.35em] text-white/30 uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </div>
  );
}

// ─── Hand scroll-driven overlay ───────────────────────────────────────────────

function Callout({
  label,
  sublabel,
  side,
  top,
}: {
  label: string;
  sublabel?: string;
  side: 'left' | 'right';
  top: string;
}) {
  return (
    <div
      style={{ top, [side]: '5%' }}
      className="absolute pointer-events-none"
    >
      <div className={`flex items-center gap-3 ${side === 'right' ? 'flex-row-reverse' : ''}`}>
        <div className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_rgba(59,130,246,0.9)]" />
        <div
          className={`h-px bg-gradient-to-${side === 'left' ? 'r' : 'l'} from-[#3B82F6]/70 to-transparent`}
          style={{ width: 70 }}
        />
        <div className={side === 'right' ? 'text-right' : ''}>
          <div className="font-syncopate text-[#3B82F6] text-[10px] tracking-[0.25em] uppercase glow-blue">
            {label}
          </div>
          {sublabel && (
            <div className="font-syncopate text-[#F59E0B]/70 text-[8px] tracking-[0.2em] uppercase mt-1">
              {sublabel}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function HandOverlay({ progress }: { progress: number }) {
  const titleOpacity =
    progress < 0.05
      ? progress / 0.05
      : progress < 0.45
      ? 1
      : Math.max(0, 1 - (progress - 0.45) / 0.08);

  const calloutOpacity =
    progress < 0.45
      ? 0
      : progress < 0.55
      ? (progress - 0.45) / 0.1
      : progress < 0.75
      ? 1
      : Math.max(0, 1 - (progress - 0.75) / 0.08);

  const finalOpacity =
    progress < 0.82 ? 0 : progress < 0.92 ? (progress - 0.82) / 0.1 : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-20">
      {/* "HANDS THAT FEEL" */}
      <div
        style={{ opacity: titleOpacity }}
        className="absolute left-[6%] top-[30%] -translate-y-1/2"
      >
        <div
          className="font-bebas text-metallic tracking-[0.18em] leading-none"
          style={{ fontSize: 'clamp(3rem, 7vw, 7rem)' }}
        >
          HANDS
          <br />
          THAT FEEL
        </div>
        <div className="mt-4 flex flex-col gap-1.5">
          <span className="font-syncopate text-[#F59E0B] glow-amber text-[10px] tracking-[0.3em] uppercase">
            50 ACTUATORS
          </span>
          <span className="font-syncopate text-white/40 text-[9px] tracking-[0.25em] uppercase">
            22 DEGREES OF FREEDOM
          </span>
        </div>
      </div>

      {/* Engineering callouts */}
      <div style={{ opacity: calloutOpacity }} className="absolute inset-0">
        <Callout label="PLANETARY GEARBOX" sublabel="11:1 RATIO" side="left" top="20%" />
        <Callout label="CABLE TENDONS" sublabel="STAINLESS CORE" side="right" top="35%" />
        <Callout label="TACTILE SENSORS" sublabel="1,200 SENSING POINTS" side="left" top="55%" />
        <Callout label="ELASTOMER TIPS" sublabel="SHORE 30A" side="right" top="70%" />
      </div>

      {/* Final impact */}
      <div
        style={{ opacity: finalOpacity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="text-center px-8">
          <div
            className="font-bebas text-metallic tracking-[0.18em] leading-none"
            style={{ fontSize: 'clamp(4rem, 10vw, 10rem)' }}
          >
            THE FUTURE
            <br />
            IS PHYSICAL
          </div>
          <div className="mt-6 font-syncopate text-[#3B82F6] glow-blue tracking-[0.4em] text-[10px] uppercase">
            TESLA OPTIMUS &nbsp;·&nbsp; 2025
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Spec ticker strip (between factory and hand scroll) ──────────────────────

const SPECS = [
  { label: 'SPEED', value: '5 KM/H' },
  { label: 'PAYLOAD', value: '20 KG' },
  { label: 'FINGERS', value: '11' },
  { label: 'JOINTS', value: '29' },
  { label: 'FORCE', value: '30 N' },
  { label: 'VISION', value: '360°' },
];

function SpecTicker() {
  return (
    <div className="w-full bg-[#070707] border-y border-white/[0.04] py-5 overflow-hidden">
      <motion.div
        className="flex gap-14 px-10"
        animate={{ x: [0, -900] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ width: 'max-content' }}
      >
        {[...SPECS, ...SPECS, ...SPECS, ...SPECS].map((s, i) => (
          <div key={i} className="flex items-center gap-10 shrink-0">
            <div className="flex flex-col">
              <span className="font-syncopate text-white/25 text-[7px] tracking-[0.45em] uppercase">
                {s.label}
              </span>
              <span className="font-bebas text-[#F59E0B] glow-amber tracking-[0.08em] text-2xl mt-0.5">
                {s.value}
              </span>
            </div>
            <div className="w-px h-7 bg-white/[0.08]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  const [heroFrames, setHeroFrames] = useState<HTMLImageElement[]>([]);
  const [handFrames, setHandFrames] = useState<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroProgress, setHeroProgress] = useState(0);
  const [handProgress, setHandProgress] = useState(0);

  // Preload both sequences in parallel
  useEffect(() => {
    let heroLoaded = 0;
    let handLoaded = 0;

    const updateProgress = () => {
      setLoadProgress(((heroLoaded + handLoaded) / (TOTAL_FRAMES * 2)) * 100);
    };

    Promise.all([
      loadSequence('/hero-sequence/', (n) => {
        heroLoaded = n;
        updateProgress();
      }),
      loadSequence('/hand-sequence/', (n) => {
        handLoaded = n;
        updateProgress();
      }),
    ]).then(([hero, hand]) => {
      setHeroFrames(hero);
      setHandFrames(hand);
      setTimeout(() => setIsLoaded(true), 400);
    });
  }, []);

  return (
    <main className="bg-black">
      {/* ── Preloader ── */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <Preloader progress={loadProgress} />
          </motion.div>
        )}
      </AnimatePresence>

      {isLoaded && (
        <>
          {/* ── Fixed Navbar ── */}
          <Navbar />

          {/* ── 1. Hero scroll sequence ── */}
          <div id="hero" className="relative">
            <HeroScroll frames={heroFrames} onProgress={setHeroProgress} />
            <HeroOverlay progress={heroProgress} />
          </div>

          {/* ── 2. Stats ribbon ── */}
          <StatsRibbon id="specs" />

          {/* ── 3. Factory section ── */}
          <FactorySection id="vision" />

          {/* ── Spec ticker ── */}
          <SpecTicker />

          {/* ── 4. Hand explosion sequence ── */}
          <div className="relative">
            <HandScroll frames={handFrames} onProgress={setHandProgress} />
            <HandOverlay progress={handProgress} />
          </div>

          {/* ── 5. AI Brain section ── */}
          <AIBrainSection id="engineering" />

          {/* ── 6. Footer ── */}
          <SiteFooter id="contact" />
        </>
      )}
    </main>
  );
}
