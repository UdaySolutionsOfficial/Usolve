import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { COMPANY_INFO } from '../../data/company';
import { SectionHeading } from '../common/SectionHeading';
import { Card } from '../common/Card';
import { Check } from 'lucide-react';

export const HowWeWork: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 28,
      scale: shouldReduceMotion ? 1 : 0.96,
    },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.2 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="py-20 sm:py-24 bg-white border-b border-brand-border/70 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="How We Turn Ideas into Reliable Products"
          description="A straightforward, four-step development lifecycle that keeps you informed, minimizes unexpected delays, and ensures high quality."
        />

        {/* Step Cards with Connected Indicators */}
        <div className="relative">
          {/* Animated Horizontal Connector Bar on Desktop */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="hidden lg:block absolute top-1/2 left-8 right-8 h-0.5 bg-gradient-to-r from-brand-blue/20 via-brand-blue/50 to-brand-blue/20 -translate-y-8 pointer-events-none z-0 origin-left"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10"
          >
            {COMPANY_INFO.workingSteps.map((stepItem, idx) => (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? {} : { y: -6, transition: { duration: 0.25 } }}
                className="h-full group"
              >
                <Card
                  variant="white"
                  padding="md"
                  className="relative flex flex-col justify-between border border-brand-border shadow-card group-hover:shadow-[0_16px_36px_rgba(36,91,204,0.14)] group-hover:border-brand-blue/40 transition-all duration-300 h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-10 h-10 rounded-xl bg-brand-blue-light text-brand-blue font-extrabold flex items-center justify-center font-heading text-base group-hover:bg-brand-blue group-hover:text-white group-hover:scale-105 transition-all duration-200 shadow-2xs">
                        {stepItem.step}
                      </span>
                      <span className="text-[10px] font-bold text-brand-slate uppercase tracking-wider bg-brand-bg-alt px-2 py-0.5 rounded-full border border-brand-border/60">
                        Stage {idx + 1}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-brand-navy mb-2.5 group-hover:text-brand-blue transition-colors duration-150">
                      {stepItem.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                      {stepItem.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-brand-border/60 flex items-center gap-1.5 text-[11px] font-semibold text-brand-blue">
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Structured milestone review</span>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
