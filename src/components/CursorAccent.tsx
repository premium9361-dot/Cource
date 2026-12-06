import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export function CursorAccent() {
  const [finePointerEnabled, setFinePointerEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 460, damping: 32, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 460, damping: 32, mass: 0.35 });
  const dotX = useSpring(mouseX, { stiffness: 1200, damping: 45, mass: 0.12 });
  const dotY = useSpring(mouseY, { stiffness: 1200, damping: 45, mass: 0.12 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      setFinePointerEnabled(finePointer.matches);
      setReducedMotion(reduced.matches);
    };
    sync();

    finePointer.addEventListener('change', sync);
    reduced.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reduced.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isControl = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"], [role="tab"]')
      );
      setInteractive(isControl);
    };

    const onDown = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setPressed(true);

      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 540);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion, mouseX, mouseY, visible]);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      {/* Expanding Click Ripple Bursts */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.9, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
            className="fixed h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#36F3FF] bg-[#0B63F6]/15 shadow-[0_0_16px_rgba(54,243,255,0.6)]"
          />
        ))}
      </AnimatePresence>

      {/* Desktop Hover / Press Responsive Cursor Ring & Core Dot */}
      {finePointerEnabled && visible && (
        <>
          <motion.div
            style={{
              x: ringX,
              y: ringY,
            }}
            animate={{
              width: pressed ? 20 : interactive ? 38 : 24,
              height: pressed ? 20 : interactive ? 38 : 24,
              scale: pressed ? 0.85 : 1,
              borderColor: pressed
                ? 'rgba(54, 243, 255, 0.95)'
                : interactive
                  ? 'rgba(56, 189, 248, 0.85)'
                  : 'rgba(56, 189, 248, 0.55)',
              backgroundColor: pressed
                ? 'rgba(11, 99, 246, 0.22)'
                : interactive
                  ? 'rgba(56, 189, 248, 0.14)'
                  : 'rgba(11, 99, 246, 0.04)',
            }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] shadow-[0_0_14px_rgba(14,132,255,0.35)] backdrop-blur-[1px]"
          />

          <motion.div
            style={{
              x: dotX,
              y: dotY,
            }}
            animate={{
              scale: pressed ? 1.45 : interactive ? 1.2 : 1,
              backgroundColor: pressed || interactive ? '#36F3FF' : '#0B63F6',
            }}
            transition={{ duration: 0.1 }}
            className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white/85 shadow-[0_0_10px_rgba(54,243,255,0.75)]"
          />
        </>
      )}
    </div>
  );
}
