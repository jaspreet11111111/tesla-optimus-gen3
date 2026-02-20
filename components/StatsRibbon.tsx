'use client';

import { useEffect, useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from 'framer-motion';

interface Stat {
  label: string;
  /** Numeric target for count-up, null = display static */
  countTo: number | null;
  /** Static string shown when countTo is null */
  display: string;
  suffix?: string;
  prefix?: string;
}

const STATS: Stat[] = [
  { label: 'HEIGHT', countTo: null, display: "5'8\"" },
  { label: 'WEIGHT', countTo: 125, display: '125', suffix: ' LBS' },
  { label: 'ACTUATORS', countTo: 50, display: '50' },
  { label: 'DEGREES OF FREEDOM', countTo: 22, display: '22', prefix: '', suffix: '' },
  { label: 'BATTERY', countTo: null, display: '6-8', suffix: ' HRS' },
];

// Animated number that counts up once it enters the viewport
function CountUp({
  to,
  prefix = '',
  suffix = '',
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => `${prefix}${Math.round(v)}${suffix}`);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, {
        duration: 2.4,
        ease: [0.25, 0.1, 0.25, 1],
      });
      return () => controls.stop();
    }
  }, [inView, count, to]);

  return (
    <motion.span ref={ref} className="tabular-nums">
      {display}
    </motion.span>
  );
}

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1 flex flex-col items-center justify-center py-12 px-4 text-center relative group"
    >
      {/* Blue accent line on hover */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-[#3B82F6]/60 group-hover:w-12 transition-all duration-500" />

      {/* Number */}
      <div
        className="font-bebas text-white tracking-[0.02em] leading-none"
        style={{ fontSize: 'clamp(3rem, 5vw, 5.5rem)' }}
      >
        {stat.countTo !== null ? (
          <CountUp to={stat.countTo} prefix={stat.prefix} suffix={stat.suffix} />
        ) : (
          <>{stat.display}{stat.suffix ?? ''}</>
        )}
      </div>

      {/* Label */}
      <div className="font-syncopate text-white/25 text-[8px] tracking-[0.45em] uppercase mt-4 group-hover:text-white/50 transition-colors duration-300">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function StatsRibbon({ id }: { id?: string }) {
  return (
    <section
      id={id}
      className="w-full bg-[#0A0A0A] border-y border-white/[0.04] overflow-hidden"
    >
      <div className="flex flex-wrap md:flex-nowrap divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
        {STATS.map((stat, i) => (
          <StatItem key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  );
}
