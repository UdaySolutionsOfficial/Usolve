import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward, Sparkles } from 'lucide-react';

export const InitialPageLoader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [stage, setStage] = useState<'initial' | 'filling' | 'revealed' | 'morphing' | 'done'>('initial');
  const [navTarget, setNavTarget] = useState<{ x: number; y: number; scale: number }>({ x: 0, y: 0, scale: 0.5 });
  const hasFinishedRef = useRef(false);

  useEffect(() => {
    // Check if user already saw the intro in this browser session
    const hasSeenIntro = sessionStorage.getItem('usolve_intro_completed');
    const urlParams = new URLSearchParams(window.location.search);
    const forceReplay = urlParams.get('replay') === 'true';
    const freezeStage = urlParams.get('intro_stage') as 'initial' | 'filling' | 'revealed' | 'morphing' | 'midmorph' | null;

    if (freezeStage) {
      setIsVisible(true);
      setStage(freezeStage === 'midmorph' ? 'morphing' : freezeStage);
      document.body.style.overflow = 'hidden';
      if (freezeStage === 'morphing' || freezeStage === 'midmorph') {
        const navLogo = document.getElementById('navbar-brand-logo');
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        if (navLogo) {
          const navRect = navLogo.getBoundingClientRect();
          const targetX = navRect.left + navRect.width / 2 - centerX;
          const targetY = navRect.top + navRect.height / 2 - centerY;
          const targetScale = Math.min(1, Math.max(0.42, navRect.height / 76));
          setNavTarget({
            x: freezeStage === 'midmorph' ? targetX * 0.5 : targetX,
            y: freezeStage === 'midmorph' ? targetY * 0.5 : targetY,
            scale: freezeStage === 'midmorph' ? 0.72 : targetScale,
          });
        }
      }
      return;
    }

    if (hasSeenIntro && !forceReplay) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);
    document.body.style.overflow = 'hidden';

    // Snappy Sequence Choreography (~2.35s total, matching reference animation):
    // 0ms: Dark screen with faint metallic logo outline
    // 60ms: Liquid luminous fill rises from bottom to top (0.75s)
    const t1 = setTimeout(() => {
      setStage('filling');
    }, 60);

    // 820ms: Fill reaches 100%, specular flash sweeps, and company name & tagline reveal
    const t2 = setTimeout(() => {
      setStage('revealed');
    }, 820);

    // 1750ms: Measure navbar position, unlock scroll, and smoothly morph to navbar
    const t3 = setTimeout(() => {
      const navLogo = document.getElementById('navbar-brand-logo');
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      if (navLogo) {
        const navRect = navLogo.getBoundingClientRect();
        const targetX = navRect.left + navRect.width / 2 - centerX;
        const targetY = navRect.top + navRect.height / 2 - centerY;
        const targetScale = Math.min(1, Math.max(0.42, navRect.height / 76));

        setNavTarget({ x: targetX, y: targetY, scale: targetScale });
      } else {
        const isMobile = window.innerWidth < 640;
        setNavTarget({
          x: isMobile ? -window.innerWidth / 2 + 100 : -window.innerWidth / 2 + 180,
          y: -window.innerHeight / 2 + (isMobile ? 36 : 40),
          scale: isMobile ? 0.45 : 0.5,
        });
      }
      document.body.style.overflow = '';
      setStage('morphing');
    }, 1750);

    // 2350ms: Complete handoff, set session flag, unmount overlay
    const t4 = setTimeout(() => {
      completeIntro();
    }, 2350);

    // Escape key listener to skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') completeIntro();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, []);

  const completeIntro = () => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    sessionStorage.setItem('usolve_intro_completed', 'true');
    setStage('done');
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
    }, 200);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="usolve-intro-curtain"
          initial={{ opacity: 1 }}
          animate={{
            opacity:
              stage === 'morphing'
                ? new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('intro_stage') === 'midmorph'
                  ? 0.75
                  : 0
                : 1,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          className="fixed inset-0 z-[9999] pointer-events-none flex items-center justify-center select-none overflow-hidden"
          style={{ backgroundColor: '#070D18' }}
          role="dialog"
          data-stage={stage}
          aria-label="USolve Intro Animation"
        >
          {/* Ambient Cyber Grid & Subtle Spotlight in Dark Background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-brand-blue/20 via-cyan-500/15 to-transparent blur-[120px] rounded-full" />
            <div className="absolute inset-0 hero-grid-pattern opacity-20" />
          </div>

          {/* Skip Intro Floating Button */}
          <div className="absolute bottom-6 right-6 z-50 pointer-events-auto">
            <button
              type="button"
              onClick={completeIntro}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white border border-white/15 text-xs font-semibold backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
              title="Skip intro animation (Esc)"
            >
              <span>Skip Intro</span>
              <FastForward className="w-3.5 h-3.5 text-cyan-300" />
            </button>
          </div>

          {/* Central Logo & Brand Lockup that Morphs into the Navbar */}
          <motion.div
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={
              stage === 'morphing'
                ? {
                    x: navTarget.x,
                    y: navTarget.y,
                    scale: navTarget.scale,
                    opacity:
                      new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '').get('intro_stage') === 'midmorph'
                        ? 1
                        : [1, 1, 0],
                    transition: {
                      duration: 0.58,
                      times: [0, 0.75, 1],
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }
                : { x: 0, y: 0, scale: 1, opacity: 1 }
            }
            className="relative z-20 flex items-center gap-4 sm:gap-6 px-4"
          >
            {/* 3D Animated Logo with Liquid Filling & Specular Sheen */}
            <div className="relative w-16 h-16 sm:w-22 sm:h-22 shrink-0 flex items-center justify-center">
              {/* Layer 1: Ambient Luminous Backglow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: stage !== 'initial' ? 0.75 : 0,
                  scale: stage !== 'initial' ? [1, 1.15, 1] : 0.8,
                }}
                transition={{ duration: 1.6, repeat: Infinity, repeatType: 'reverse' }}
                className="absolute inset-0 rounded-2xl bg-cyan-400/35 blur-xl pointer-events-none"
              />

              {/* Layer 2: Faint Metallic Outline Silhouette */}
              <img
                src="/assets/brand/logo/usolve-3d-metallic-cyan.png"
                alt="USolve Outline"
                width="88"
                height="88"
                className="absolute inset-0 w-full h-full object-contain opacity-35 filter brightness-125 contrast-150"
              />

              {/* Layer 3: Liquid Fill Mask Rising from 0% to 100% */}
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{
                  clipPath:
                    stage === 'initial'
                      ? 'inset(100% 0% 0% 0%)'
                      : 'inset(0% 0% 0% 0%)',
                }}
                transition={{
                  duration: 0.75,
                  ease: [0.25, 1, 0.5, 1],
                }}
                className="relative w-full h-full flex items-center justify-center overflow-hidden"
              >
                {/* Vibrant Full-Color 3D Metallic Cyan Emblem */}
                <img
                  src="/assets/brand/logo/usolve-3d-metallic-cyan.png"
                  alt="USolve Active Logo"
                  width="88"
                  height="88"
                  className="w-full h-full object-contain filter drop-shadow-[0_0_24px_rgba(0,180,216,0.9)]"
                />

                {/* Animated Rising Luminous Wave Line */}
                <motion.div
                  initial={{ top: '100%', opacity: 1 }}
                  animate={{
                    top: stage === 'initial' ? '100%' : '0%',
                    opacity: stage === 'revealed' || stage === 'morphing' ? 0 : 1,
                  }}
                  transition={{ duration: 0.75, ease: [0.25, 1, 0.5, 1] }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_14px_#38bdf8]"
                />
              </motion.div>

              {/* Layer 4: Specular Shine Flash across Logo at 100% Fill */}
              <motion.div
                initial={{ x: '-150%', opacity: 0 }}
                animate={{
                  x: stage === 'revealed' || stage === 'morphing' ? '200%' : '-150%',
                  opacity: stage === 'revealed' ? [0, 0.9, 0] : 0,
                }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12 pointer-events-none"
              />
            </div>

            {/* Typography & Tagline Reveal (Exactly like Teseract Reference Video) */}
            <motion.div
              initial={{ opacity: 0, x: -25, filter: 'blur(12px)' }}
              animate={
                stage === 'revealed' || stage === 'morphing'
                  ? { opacity: 1, x: 0, filter: 'blur(0px)' }
                  : { opacity: 0, x: -25, filter: 'blur(12px)' }
              }
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-center whitespace-nowrap"
            >
              {/* Company Name: USOLVE */}
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-[0.28em] leading-none drop-shadow-[0_2px_16px_rgba(0,180,216,0.65)]">
                  USOLVE
                </span>
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 animate-pulse" />
              </div>

              {/* Tagline / Quotation: CODE MEETS CREATIVITY */}
              <div className="mt-1 sm:mt-1.5 flex items-center gap-2">
                <span className="text-[11px] sm:text-xs font-mono font-bold text-cyan-300 tracking-[0.42em] uppercase">
                  CODE MEETS CREATIVITY
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
