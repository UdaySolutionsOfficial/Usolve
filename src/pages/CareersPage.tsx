import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Globe,
  Clock,
  TrendingUp,
  Users,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Rocket,
  Layers,
} from 'lucide-react';
import { CAREER_ROLES, CAREER_PERKS, CareerRole } from '../data/careers';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';
import { Card } from '../components/common/Card';
import { CtaSection } from '../components/home/CtaSection';
import { SEO } from '../components/common/SEO';
import { ROUTE_SEO, getSiteUrl } from '../utils/seo';
import { M } from '../components/common/HexagonalVault';

const RoleCard: React.FC<{ role: CareerRole; index: number }> = ({ role, index }) => {
  const shouldReduceMotion = useReducedMotion();

  const handleCardOpen = () => {
    window.open(role.applyUrl, '_blank', 'noopener,noreferrer');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardOpen();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: shouldReduceMotion ? 0.2 : 0.5, delay: index * 0.08 }}
      role="link"
      tabIndex={0}
      onClick={handleCardOpen}
      onKeyDown={handleKeyDown}
      aria-label={`Apply for ${role.title} on ${role.applyUrl}`}
      className="group relative cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-brand-border/90 hover:border-brand-blue/60 p-6 sm:p-8 shadow-card hover:shadow-[0_24px_55px_rgba(36,91,204,0.14)] transition-all duration-300 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
    >
      {/* Subtle Top Gradient Accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-brand-blue to-indigo-500 opacity-80 group-hover:opacity-100 transition-opacity" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left: Role Info & Highlights */}
        <div className="space-y-4 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {role.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-brand-blue-light text-brand-blue text-xs font-semibold">
              {role.department}
            </span>
            <span className="text-xs font-mono text-brand-slate/80">
              {role.programName}
            </span>
          </div>

          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight group-hover:text-brand-blue transition-colors">
              {role.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-brand-slate leading-relaxed max-w-3xl">
              {role.summary}
            </p>
          </div>

          {/* Key Job Metadata Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-bg-alt border border-brand-border/70 text-xs font-semibold text-brand-navy">
              <Globe className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{role.workMode}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-bg-alt border border-brand-border/70 text-xs font-semibold text-brand-navy">
              <Clock className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{role.schedule}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-bg-alt border border-brand-border/70 text-xs font-semibold text-brand-navy">
              <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{role.compensation}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-bg-alt border border-brand-border/70 text-xs font-semibold text-brand-navy">
              <Users className="w-4 h-4 text-brand-blue shrink-0" />
              <span>{role.eligibility}</span>
            </div>
          </div>

          {/* Highlights List */}
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
            {role.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-brand-slate">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Engaging Action Box */}
        <div className="lg:w-64 shrink-0 flex flex-col justify-between gap-4 p-5 rounded-2xl bg-gradient-to-br from-brand-bg-alt/90 to-brand-blue-light/40 border border-brand-border/80 group-hover:border-brand-blue/40 transition-colors">
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-brand-blue">
              Official Growth Portal
            </div>
            <div className="text-sm font-bold text-brand-navy">
              growth.usolve.in
            </div>
            <p className="text-xs text-brand-slate leading-relaxed">
              Tap anywhere on this card or click below to view program details and apply directly.
            </p>
          </div>

          <a
            href={role.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-bold shadow-sm hover:shadow-md group-hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            <span>{role.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const CareersPage: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const siteUrl = getSiteUrl();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Careers at USolve',
    description: ROUTE_SEO.careers.description,
    url: `${siteUrl}/careers`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: CAREER_ROLES.map((role, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'JobPosting',
          title: role.title,
          description: role.summary,
          employmentType: ['PART_TIME', 'FULL_TIME'],
          jobLocationType: 'TELECOMMUTE',
          hiringOrganization: {
            '@type': 'Organization',
            name: 'USolve',
            sameAs: siteUrl,
          },
          url: role.applyUrl,
        },
      })),
    },
  };

  return (
    <div>
      <SEO
        title={ROUTE_SEO.careers.title}
        description={ROUTE_SEO.careers.description}
        path={ROUTE_SEO.careers.path}
        ogImage={ROUTE_SEO.careers.ogImage}
        keywords={ROUTE_SEO.careers.keywords}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]}
        structuredData={structuredData}
      />

      {/* Careers Hero Section with Interactive Hexagonal Vault */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 bg-[#fbfbfb] border-b border-brand-border/70">
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <M colors={['#8bf3ff', '#8ca3ff']} backgroundColor="#fbfbfb" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pointer-events-auto">
            {/* Hero Text & Inspiring Quotes */}
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2">
                <Badge variant="blue" dot>
                  Careers at USolve
                </Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-navy tracking-tight leading-[1.14]">
                Start Your Journey With USolve.
              </h1>

              {/* Inspiring Quote Block */}
              <blockquote className="relative p-4 sm:p-5 rounded-2xl bg-white/85 backdrop-blur-sm border border-brand-border/80 shadow-xs max-w-2xl mx-auto lg:mx-0 text-left">
                <p className="text-sm sm:text-base font-semibold text-brand-navy italic leading-relaxed">
                  &ldquo;Great careers aren&rsquo;t built inside rigid cubicles — they grow where curiosity, ownership, and real-world impact meet.&rdquo;
                </p>
                <footer className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Code Meets Creativity &bull; Remote-First Culture</span>
                </footer>
              </blockquote>

              <p className="text-sm sm:text-base lg:text-lg text-brand-slate leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Whether you are looking to start part-time alongside your studies or build full-time momentum from anywhere, explore our open opportunities and grow alongside a modern software &amp; digital solutions team.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href="#open-roles"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-hover text-white text-sm font-bold shadow-sm hover:shadow-md transition-all"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>View Open Roles ({CAREER_ROLES.length})</span>
                </a>
                <a
                  href="https://growth.usolve.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/95 hover:bg-white text-brand-navy text-sm font-semibold border border-brand-border hover:border-brand-blue/50 shadow-2xs transition-all"
                >
                  <span>Visit Growth Platform</span>
                  <ArrowUpRight className="w-4 h-4 text-brand-blue" />
                </a>
              </div>
            </motion.div>

            {/* Hero Relevant 3D Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.65, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-border/90 bg-white shadow-elevated p-2">
                <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-bg-alt">
                  <img
                    src="/assets/careers/careers-hero.webp"
                    alt="Start Your Journey With USolve — Remote Career Growth"
                    width="800"
                    height="600"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (!img.dataset.fallback) {
                        img.dataset.fallback = '1';
                        img.src = '/assets/careers/careers-hero.png';
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/25 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-white/60 shadow-sm text-xs">
                    <span className="font-bold text-brand-navy flex items-center gap-1.5">
                      <Rocket className="w-3.5 h-3.5 text-brand-blue" />
                      Remote &bull; Flexible &bull; Performance-Driven
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                      Hiring Now
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Current Open Roles Section */}
      <section id="open-roles" className="py-16 sm:py-20 bg-brand-bg-alt/40 border-b border-brand-border/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Current Opportunities"
            title="Open Roles at USolve"
            description="Tap any role card below to visit the dedicated application portal and start your onboarding journey."
          />

          <div className="space-y-6">
            {CAREER_ROLES.map((role, idx) => (
              <RoleCard key={role.id} role={role} index={idx} />
            ))}
          </div>

          {/* Future Roles Notice Card */}
          <div className="mt-8 rounded-2xl border border-dashed border-brand-border bg-white/75 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-brand-blue-light text-brand-blue flex items-center justify-center shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-brand-navy">
                  More Engineering &amp; Creative Roles Coming Soon
                </h4>
                <p className="text-xs sm:text-sm text-brand-slate mt-0.5">
                  As USolve expands across full-stack engineering, AI automation, and UI/UX design, new openings will be published right here.
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-brand-bg-alt border border-brand-border text-xs font-semibold text-brand-slate shrink-0">
              Expanding in 2026–2027
            </span>
          </div>
        </div>
      </section>

      {/* Why Join USolve Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-brand-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Program Benefits"
            title="Why Build Your Career With Us"
            description="Designed for ambitious learners, builders, and growth partners who value autonomy and measurable results."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAREER_PERKS.map((perk, idx) => (
              <Card
                key={idx}
                variant="alt"
                padding="md"
                className="border border-brand-border/80 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-brand-blue-light text-brand-blue font-mono font-bold text-xs flex items-center justify-center mb-3">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-brand-navy mb-2">{perk.title}</h3>
                <p className="text-xs sm:text-sm text-brand-slate leading-relaxed">
                  {perk.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </div>
  );
};
