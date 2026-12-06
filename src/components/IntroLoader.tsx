import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../config/siteData';

interface IntroLoaderProps {
  onPhaseChange: (phase: 'holding' | 'flying' | 'done') => void;
}

interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function IntroLoader({ onPhaseChange }: IntroLoaderProps) {
  const [phase, setPhase] = useState<'holding' | 'flying' | 'done'>('holding');
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);
  const [startRect, setStartRect] = useState<RectBox>(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const h = typeof window !== 'undefined' ? window.innerHeight : 900;
    const size = w < 640 ? 84 : 104;
    return {
      left: w / 2 - size / 2,
      top: h / 2 - size / 2 - 30,
      width: size,
      height: size,
    };
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (params.get('autostart') === '1' || reducedMotion) {
      setPhase('done');
      onPhaseChange('done');
      return;
    }

    const measureRects = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const headerLogo = document.querySelector<HTMLElement>('[data-header-logo]');
      const hRect = headerLogo?.getBoundingClientRect();

      const centerHeight = vw < 640 ? 84 : 104;
      const aspect = hRect && hRect.height > 0 ? hRect.width / hRect.height : 0.78;
      const centerWidth = centerHeight * aspect;

      setStartRect({
        left: vw / 2 - centerWidth / 2,
        top: vh / 2 - centerHeight / 2 - 28,
        width: centerWidth,
        height: centerHeight,
      });

      if (hRect && hRect.width > 0 && hRect.height > 0) {
        setTargetRect({
          left: hRect.left,
          top: hRect.top,
          width: hRect.width,
          height: hRect.height,
        });
      }
    };

    measureRects();

    // ~1.45s center logo showcase, then ~0.65s smooth glide directly into the top header logo slot (~2.1s total)
    const flyTimer = window.setTimeout(() => {
      measureRects();
      setPhase('flying');
      onPhaseChange('flying');
    }, 1450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onPhaseChange('done');
    }, 2120);

    return () => {
      window.clearTimeout(flyTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onPhaseChange]);

  if (phase === 'done') return null;

  const currentBox = phase === 'flying' && targetRect ? targetRect : startRect;

  return (
    <div
      data-intro-overlay={phase}
      className={`fixed inset-0 z-[80] ${
        phase === 'flying' ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
      aria-hidden={phase === 'flying'}
    >
      {/* Translucent Royal-Navy Glass Canvas that Dissolves to Reveal the Website */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'flying' ? 0 : 1 }}
        transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_42%,#0D5CF2_0%,#05288B_42%,#020E3E_100%)]"
      >
        {/* Soft Ambient Light Bloom */}
        <motion.div
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.42, 0.65, 0.42],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-[44%] h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38BDF8]/30 blur-[95px]"
        />

        {/* Rotating Delicate Orbital Rings Around Center Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.72 }}
          animate={{
            opacity: phase === 'flying' ? 0 : 1,
            scale: phase === 'flying' ? 1.25 : 1,
            rotate: 360,
          }}
          transition={{
            opacity: { duration: 0.32 },
            scale: { duration: 0.45 },
            rotate: { duration: 3.4, repeat: Infinity, ease: 'linear' },
          }}
          style={{
            left: startRect.left + startRect.width / 2,
            top: startRect.top + startRect.height / 2,
          }}
          className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15 border-t-[#36F3FF] border-r-[#36F3FF]/60 sm:h-48 sm:w-48"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: phase === 'flying' ? 0 : 0.85,
            scale: phase === 'flying' ? 1.15 : 1,
            rotate: -360,
          }}
          transition={{
            opacity: { duration: 0.35 },
            scale: { duration: 0.45 },
            rotate: { duration: 4.8, repeat: Infinity, ease: 'linear' },
          }}
          style={{
            left: startRect.left + startRect.width / 2,
            top: startRect.top + startRect.height / 2,
          }}
          className="absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 border-b-[#FFD41D] sm:h-36 sm:w-36"
        />

        {/* Brand Wordmark & Sleek 1.5s Loading Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{
            opacity: phase === 'flying' ? 0 : 1,
            y: phase === 'flying' ? -8 : 0,
          }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          style={{
            top: startRect.top + startRect.height + 28,
          }}
          className="absolute inset-x-0 flex flex-col items-center px-4 text-center"
        >
          <p className="font-english-hero text-2xl font-extrabold italic tracking-tight text-white sm:text-3xl">
            Shopon’s{' '}
            <span className="bg-gradient-to-r from-[#36F3FF] to-[#00B0FF] bg-clip-text text-transparent">
              Classroom
            </span>
          </p>
          <p className="mt-1 text-xs font-medium tracking-wide text-[#CFE3FF] sm:text-sm">
            স্বপ্নের শিক্ষা, এখন আরও সহজ!
          </p>

          <div className="mt-5 h-1 w-44 overflow-hidden rounded-full bg-white/15 sm:w-52">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#36F3FF] via-[#FFFFFF] to-[#FFD41D]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* The Original Brand Logo Gliding Smoothly from Center into the Header Logo Slot */}
      <motion.img
        src={BRAND_INFO.logoUrl}
        alt="Shopon's Classroom Logo"
        referrerPolicy="no-referrer"
        initial={{
          left: startRect.left,
          top: startRect.top,
          width: startRect.width,
          height: startRect.height,
          scale: 0.72,
          opacity: 0,
        }}
        animate={{
          left: currentBox.left,
          top: currentBox.top,
          width: currentBox.width,
          height: currentBox.height,
          scale: phase === 'flying' ? 1 : [0.96, 1.04, 1],
          opacity: 1,
        }}
        transition={
          phase === 'flying'
            ? {
                duration: 0.64,
                ease: [0.22, 1, 0.36, 1],
              }
            : {
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }
        }
        className="pointer-events-none fixed object-contain drop-shadow-[0_10px_28px_rgba(54,243,255,0.45)] select-none"
      />
    </div>
  );
}
