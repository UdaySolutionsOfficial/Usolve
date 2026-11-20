import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, FastForward } from 'lucide-react';

export const InitialPageLoader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Studio...');
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    // Check if user already saw the intro loader in this browser session
    const hasSeenIntro = sessionStorage.getItem('usolve_intro_completed');
    const urlParams = new URLSearchParams(window.location.search);
    const forceReplay = urlParams.get('replay') === 'true';

    if (hasSeenIntro && !forceReplay) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    // Lock body scrolling during intro playback
    document.body.style.overflow = 'hidden';

    // Start video playback
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {
        // Autoplay fallback if blocked
      });
    }

    // High-precision smooth progress counter fallback (reaches 100% in ~3.8 seconds)
    const startTime = Date.now();
    const targetDuration = 3800; // 3.8s

    const updateInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const currentPct = Math.min(100, Math.round((elapsed / targetDuration) * 100));
      setProgress((prev) => Math.max(prev, currentPct));

      if (currentPct < 30) {
        setStatusText('Loading Core Architecture...');
      } else if (currentPct < 70) {
        setStatusText('Initializing 3D Interactive Engines...');
      } else if (currentPct < 98) {
        setStatusText('Synthesizing Visual Experience...');
      } else {
        setStatusText('Experience Ready');
      }

      if (currentPct >= 100) {
        clearInterval(updateInterval);
        completeIntro();
      }
    }, 40);

    timerRef.current = updateInterval;

    return () => {
      clearInterval(updateInterval);
      document.body.style.overflow = '';
    };
  }, []);

  const completeIntro = () => {
    sessionStorage.setItem('usolve_intro_completed', 'true');
    setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
    }, 350);
  };

  const handleSkip = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    completeIntro();
  };

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.duration) {
      const videoPct = Math.round((video.currentTime / video.duration) * 100);
      setProgress((prev) => Math.max(prev, videoPct));
      if (videoPct >= 98) {
        completeIntro();
      }
    }
  };

  const handleVideoEnded = () => {
    setProgress(100);
    completeIntro();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="initial-page-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(10px)',
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#070D18] select-none overflow-hidden"
          role="dialog"
          aria-label="USolve Interactive Page Loader"
        >
          {/* Ambient Lighting Background */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[100px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/20 rounded-full blur-[120px]" />
            <div className="absolute inset-0 hero-grid-pattern opacity-20" />
          </div>

          {/* Top Floating Controls */}
          <div className="absolute top-5 left-5 right-5 sm:top-8 sm:left-8 sm:right-8 flex items-center justify-between z-20 pointer-events-auto">
            {/* Brand Logo & Name */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue to-cyan-400 p-0.5 shadow-lg shadow-cyan-500/20">
                <img
                  src="/assets/brand/logo/logo-usolve-transparent.png"
                  alt="USolve"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-heading font-extrabold text-sm tracking-tight text-white block">
                  USolve
                </span>
                <span className="text-[10px] font-mono tracking-wider text-cyan-300 uppercase block -mt-0.5">
                  Code Meets Creativity
                </span>
              </div>
            </div>

            {/* Skip Button */}
            <button
              type="button"
              onClick={handleSkip}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/90 hover:text-white border border-white/20 text-xs font-semibold backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg cursor-pointer"
              title="Skip intro animation"
            >
              <span>Skip Intro</span>
              <FastForward className="w-3.5 h-3.5 text-cyan-300" />
            </button>
          </div>

          {/* Center Stage Cinematic Video Card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl px-4 sm:px-6"
          >
            <div className="relative rounded-2xl sm:rounded-3xl bg-[#0B1528]/95 border border-white/15 shadow-[0_30px_90px_rgba(0,180,216,0.25)] overflow-hidden backdrop-blur-xl">
              {/* Studio Window Header Bar */}
              <div className="bg-white/[0.04] border-b border-white/10 px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 inline-block shadow-xs" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90 inline-block shadow-xs" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90 inline-block shadow-xs" />
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-[11px] font-mono font-medium text-slate-300 tracking-wider uppercase">
                    Interactive Load Sequence
                  </span>
                </div>

                <div className="font-mono text-xs font-bold text-cyan-300">
                  {progress}%
                </div>
              </div>

              {/* Video Player Container */}
              <div className="relative aspect-video w-full bg-black/60 overflow-hidden flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onTimeUpdate={handleVideoTimeUpdate}
                  onEnded={handleVideoEnded}
                  className="w-full h-full object-cover"
                >
                  <source src="/videos/usolve-onload-animation.mp4" type="video/mp4" />
                  <source src="/videos/on%20load%20small%20animation%20intractive.mp4" type="video/mp4" />
                </video>

                {/* Subtle Glassmorphic Sheen Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />
              </div>

              {/* Dynamic Bottom Status Bar & Progress Line */}
              <div className="p-4 sm:p-5 bg-white/[0.02] border-t border-white/10">
                <div className="flex items-center justify-between text-xs mb-2">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                    <span className="font-medium tracking-wide">{statusText}</span>
                  </div>
                  <span className="font-mono text-[11px] text-cyan-300/80">
                    {progress === 100 ? 'Complete' : 'Loading...'}
                  </span>
                </div>

                {/* Neon Gradient Progress Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-400 via-brand-blue to-indigo-400 rounded-full shadow-[0_0_12px_rgba(0,180,216,0.8)]"
                    style={{ width: `${progress}%` }}
                    transition={{ ease: 'easeOut', duration: 0.1 }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Subtle Bottom Credit */}
          <div className="absolute bottom-6 z-10 text-center font-mono text-[11px] text-slate-400 tracking-wider">
            USOLVE.IN &bull; CREATIVE TECHNOLOGY STUDIO
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
