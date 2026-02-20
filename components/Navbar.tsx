'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'ENGINEERING', href: '#engineering' },
  { label: 'SPECS', href: '#specs' },
  { label: 'VISION', href: '#vision' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-8 md:px-12 py-5 transition-all duration-500"
      style={{
        backdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(180%)' : 'none',
      }}
    >
      {/* Glass background layer */}
      <div
        className="absolute inset-0 transition-all duration-500 border-b pointer-events-none"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.04)' : 'transparent',
          borderBottomColor: scrolled ? 'rgba(255,255,255,0.07)' : 'transparent',
        }}
      />

      {/* Logo */}
      <a
        href="#"
        className="relative z-10 font-bebas text-white tracking-[0.35em] text-xl md:text-2xl select-none hover:text-white/80 transition-colors duration-300"
      >
        OPTIMUS
      </a>

      {/* Desktop links */}
      <div className="relative z-10 hidden md:flex items-center gap-10">
        {NAV_LINKS.map(({ label, href }, i) => (
          <motion.a
            key={label}
            href={href}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease: 'easeOut' }}
            className="font-syncopate text-white/50 hover:text-white text-[8px] tracking-[0.4em] uppercase transition-colors duration-300 relative group"
          >
            {label}
            {/* Underline on hover */}
            <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#3B82F6] group-hover:w-full transition-all duration-300" />
          </motion.a>
        ))}

        {/* CTA pill */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="font-syncopate text-[8px] tracking-[0.3em] uppercase px-4 py-2 border border-[#3B82F6]/40 text-[#3B82F6] hover:bg-[#3B82F6]/10 hover:border-[#3B82F6]/80 transition-all duration-300"
        >
          RESERVE
        </motion.a>
      </div>

      {/* Mobile hamburger */}
      <button
        className="relative z-10 md:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span
          className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
        />
        <span
          className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
        />
        <span
          className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
        />
      </button>

      {/* Mobile menu drawer */}
      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, y: menuOpen ? 0 : -10 }}
        transition={{ duration: 0.3 }}
        className={`absolute top-full left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 py-8 px-8 flex flex-col gap-6 md:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={() => setMenuOpen(false)}
            className="font-syncopate text-white/60 hover:text-white text-[10px] tracking-[0.4em] uppercase transition-colors duration-300"
          >
            {label}
          </a>
        ))}
      </motion.div>
    </nav>
  );
}
