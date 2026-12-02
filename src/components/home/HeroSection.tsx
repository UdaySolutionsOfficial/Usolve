import React, { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { M } from '../common/HexagonalVault';

const Hero3dLogo = lazy(() =>
  import('./Hero3dLogo').then((m) => ({ default: m.Hero3dLogo }))
);

const HeroLogoFallback: React.FC = () => (
  <div className="relative w-full max-w-[270px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[460px] aspect-square flex items-center justify-center mx-auto">
    <div className="w-[75%] h-[75%] rounded-full bg-gradient-to-tr from-[#8bf3ff]/30 via-[#2E68B2]/15 to-transparent blur-2xl" />
    <img
      src="/assets/brand/logo/usolve-3d-metallic-cyan.png"
      alt="USolve 3D Emblem"
      width="220"
      height="220"
      className="absolute w-40 h-40 sm:w-52 sm:h-52 object-contain opacity-90 drop-shadow-xl"
    />
  </div>
);

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28 bg-[#fbfbfb] border-b border-brand-border/70">
      {/* React Bits Pro Hexagonal Vault Interactive Background */}
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <M
          colors={["#8bf3ff", "#8ca3ff"]}
          backgroundColor={"#fbfbfb"}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-8 items-center pointer-events-auto">
          {/* Hero Visual Column: Order 1 on mobile (At Top), Order 2 on desktop (Right Side) */}
          <motion.div
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center pt-2 sm:pt-0"
          >
            <Suspense fallback={<HeroLogoFallback />}>
              <Hero3dLogo />
            </Suspense>
          </motion.div>

          {/* Hero Content Column: Order 2 on mobile (Below 3D Logo), Order 1 on desktop (Left Side) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="order-2 lg:order-1 lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                <Badge variant="blue" dot>
                  Software Development & Digital Solutions
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-[3.75rem] font-extrabold text-brand-navy tracking-tight leading-[1.12]">
                We build digital solutions that move your business forward.
              </h1>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-brand-slate leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal"
            >
              From websites and custom software to AI-powered systems and digital marketing, we help businesses turn ideas into practical solutions.
            </motion.p>

            {/* Prominent Call to Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 pt-2"
            >
              <Button
                to="/contact"
                size="lg"
                variant="primary"
                className="w-full sm:w-auto text-base shadow-sm hover:shadow-md transition-shadow"
                icon={<ArrowRight className="w-5 h-5" />}
              >
                Let's Talk About Your Project
              </Button>
              <Button
                to="/work"
                size="lg"
                variant="outline"
                className="w-full sm:w-auto text-base"
              >
                Explore Our Work
              </Button>
            </motion.div>

            {/* Value Indicators Bar */}
            <motion.div
              variants={itemVariants}
              className="pt-6 sm:pt-8 border-t border-brand-border/70 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 max-w-xl mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center gap-2.5 p-2 rounded-lg transition-colors hover:bg-white/60">
                <div className="w-7 h-7 rounded-md bg-brand-blue-light text-brand-blue flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-brand-navy">Modern Light Design</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg transition-colors hover:bg-white/60">
                <div className="w-7 h-7 rounded-md bg-brand-blue-light text-brand-blue flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-brand-navy">Fast & Usable Systems</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-lg transition-colors hover:bg-white/60">
                <div className="w-7 h-7 rounded-md bg-brand-blue-light text-brand-blue flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-brand-navy">Grounded Technology</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
