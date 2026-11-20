import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../common/Button';
import { ServiceSvgBlueprint } from './ServiceSvgBlueprint';

interface ServiceItemData {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  category: string;
  image: string;
  summary: string;
  tags: string[];
}

const SERVICES_LIST: ServiceItemData[] = [
  {
    id: 'web-design-dev',
    number: '01',
    title: 'Website & Web App Development',
    subtitle: 'High-performance responsive platforms & clean modern web engineering',
    badge: 'Web Platforms',
    category: 'Full-Stack Web Engineering',
    image: '/assets/services/service-web-dev.jpg',
    summary:
      'Fast, beautifully crafted corporate websites and browser applications that captivate visitors and convert traffic into paying clients.',
    tags: ['Next-Gen React & Vite', 'Sub-second Load Times', '100% Mobile Responsive'],
  },
  {
    id: 'custom-software',
    number: '02',
    title: 'Custom Software Solutions',
    subtitle: 'Tailored architectures & modular API workflows for unique operations',
    badge: 'Architecture',
    category: 'Software Architecture & APIs',
    image: '/assets/services/service-custom-software.jpg',
    summary:
      'Replace manual spreadsheets and disconnected tools with custom team dashboards, automated business pipelines, and internal portals.',
    tags: ['Custom CRM & ERP', 'Automated Workflows', 'Zero Bloatware Subscriptions'],
  },
  {
    id: 'mobile-app-development',
    number: '03',
    title: 'Mobile App Development',
    subtitle: 'Cross-platform iOS, Android, and PWA systems with native feel',
    badge: 'iOS & Android',
    category: 'Native & Progressive Web Apps',
    image: '/assets/services/service-mobile-apps.jpg',
    summary:
      'Sleek, dependable mobile applications for iPhone and Android with fluid touch gestures, push notifications, and offline reliability.',
    tags: ['Cross-Platform React Native', 'Instant Offline Access', 'App Store Ready'],
  },
  {
    id: 'ai-business-systems',
    number: '04',
    title: 'AI Systems & Business Automation',
    subtitle: 'Conversational AI voice agents, smart pipelines & data intelligence',
    badge: 'AI & Automation',
    category: 'Intelligent AI Pipelines',
    image: '/assets/services/service-ai-systems.jpg',
    summary:
      'Empower your business with smart 24/7 customer assistants, automated document extraction, and custom AI trained on your real company data.',
    tags: ['24/7 Intelligent Chatbots', 'Workflow Auto-Processing', 'Private Data Models'],
  },
  {
    id: 'digital-marketing',
    number: '05',
    title: 'Digital Marketing & Meta Ads',
    subtitle: 'Targeted campaigns, conversion funnels & measurable customer reach',
    badge: 'Lead Gen',
    category: 'Paid Growth & Funnels',
    image: '/assets/services/service-digital-marketing.jpg',
    summary:
      'Data-driven social media ad campaigns and conversion funnels that reach your ideal buyers and consistently produce qualified business inquiries.',
    tags: ['Meta & Instagram Ads', 'High-Converting Creatives', 'Transparent Weekly ROI'],
  },
  {
    id: 'seo-growth',
    number: '06',
    title: 'SEO & Search Visibility',
    subtitle: 'Technical on-page SEO, Google ranking & Core Web Vitals optimization',
    badge: 'Organic Search',
    category: 'Search Engine Authority',
    image: '/assets/services/service-seo-growth.jpg',
    summary:
      'Get found by high-intent clients actively searching for your services online with deep technical speed fixes and strategic search rankings.',
    tags: ['Top Google Rankings', 'Core Web Vitals Pass', 'Compounding Organic Leads'],
  },
  {
    id: 'ecommerce-solutions',
    number: '07',
    title: 'E-commerce Solutions',
    subtitle: 'Intuitive digital storefronts, product catalogs & streamlined checkout',
    badge: 'Online Stores',
    category: 'Digital Retail Platforms',
    image: '/assets/services/service-ecommerce.jpg',
    summary:
      'Fast product catalogs, 1-click mobile checkouts, and seamless payment processing engineered to maximize transactions and prevent cart abandonment.',
    tags: ['1-Click Secure Checkout', 'Automated Inventory Sync', 'Global Payment Gateways'],
  },
  {
    id: 'graphic-branding',
    number: '08',
    title: 'Graphic Design & Digital Branding',
    subtitle: 'Cohesive brand identity, design systems & creative visual assets',
    badge: 'Brand Identity',
    category: 'Design Systems & Identity',
    image: '/assets/services/service-branding.jpg',
    summary:
      'Make an unforgettable first impression that builds immediate customer trust with complete brand identity systems, logos, and marketing visuals.',
    tags: ['Full Brand Style Guides', 'High-End Visual Collateral', 'Social Media Asset Packs'],
  },
];

interface ServiceTimelineCardProps {
  service: ServiceItemData;
  index: number;
}

const ServiceTimelineCard: React.FC<ServiceTimelineCardProps> = ({ service, index }) => {
  const shouldReduceMotion = useReducedMotion();

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const isEven = index % 2 === 1;

  // 3D Tilt & Magnetic Glare on Desktop
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCursorPos({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;

    setTilt({ rotateX, rotateY });
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div className="relative w-full my-12 sm:my-16 lg:my-20">
      {/* Node Checkpoint on the Central Timeline (Desktop Center, Mobile Left) */}
      <div className="absolute left-4 sm:left-6 lg:left-1/2 -translate-x-1/2 top-10 sm:top-12 z-20 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center"
        >
          {/* Ambient Outer Halo */}
          <div className="absolute w-12 h-12 rounded-full bg-cyan-400/20 blur-md animate-pulse" />
          
          {/* Center Checkpoint Node */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-brand-navy-dark text-cyan-300 border-2 border-cyan-400/80 shadow-[0_0_16px_rgba(0,180,216,0.6)] flex items-center justify-center font-mono font-bold text-xs tracking-tighter">
            {service.number}
          </div>
        </motion.div>
      </div>

      {/* Main Grid: Card positioned on Left or Right on Desktop, Single Column on Mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pl-12 sm:pl-16 lg:pl-0">
        {/* Left Side Slot (Odd numbered items: 01, 03, 05, 07) */}
        {!isEven ? (
          <div className="w-full lg:pr-8">
            <motion.div
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : -50,
                rotateY: shouldReduceMotion ? 0 : 5,
                scale: shouldReduceMotion ? 1 : 0.95,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1,
              }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ServiceCardInner
                service={service}
                isHovered={isHovered}
                cursorPos={cursorPos}
                tilt={tilt}
                glarePos={glarePos}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </motion.div>
          </div>
        ) : (
          <div className="hidden lg:block lg:invisible pointer-events-none" aria-hidden="true" />
        )}

        {/* Right Side Slot (Even numbered items: 02, 04, 06, 08) */}
        {isEven ? (
          <div className="w-full lg:pl-8">
            <motion.div
              initial={{
                opacity: 0,
                x: shouldReduceMotion ? 0 : 50,
                rotateY: shouldReduceMotion ? 0 : -5,
                scale: shouldReduceMotion ? 1 : 0.95,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1,
              }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ServiceCardInner
                service={service}
                isHovered={isHovered}
                cursorPos={cursorPos}
                tilt={tilt}
                glarePos={glarePos}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              />
            </motion.div>
          </div>
        ) : (
          <div className="hidden lg:block lg:invisible pointer-events-none" aria-hidden="true" />
        )}
      </div>
    </div>
  );
};

interface ServiceCardInnerProps {
  service: ServiceItemData;
  isHovered: boolean;
  cursorPos: { x: number; y: number };
  tilt: { rotateX: number; rotateY: number };
  glarePos: { x: number; y: number };
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

const ServiceCardInner: React.FC<ServiceCardInnerProps> = ({
  service,
  isHovered,
  cursorPos,
  tilt,
  glarePos,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
}) => {
  // Parallax multi-plane offsets computed from 3D tilt
  const parallaxX = tilt.rotateY * 3.2; // -15px to +15px
  const parallaxY = -tilt.rotateX * 3.2; // -15px to +15px

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.4s ease-out',
      }}
      className="group relative bg-white/95 backdrop-blur-xl border border-brand-border/80 hover:border-cyan-400/70 rounded-3xl p-5 sm:p-7 shadow-[0_20px_50px_rgba(20,39,68,0.08)] hover:shadow-[0_30px_70px_rgba(0,180,216,0.22)] transition-all duration-300 overflow-hidden"
    >
      {/* Neon Border Glow Highlight on Hover */}
      <div
        className={`absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300 z-20 ${
          isHovered
            ? 'opacity-100 ring-2 ring-cyan-400/50 shadow-[inset_0_0_24px_rgba(0,180,216,0.15)]'
            : 'opacity-0'
        }`}
      />

      {/* Interactive Glare / Specular Sheen on Hover */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 380px at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 70%)`,
          }}
        />
      )}

      {/* Floating Magnetic Cursor Pill ("Enquire") */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 450, damping: 28 }}
            style={{
              left: cursorPos.x,
              top: cursorPos.y,
              transform: 'translate(-50%, -50%)',
            }}
            className="pointer-events-none absolute z-40 hidden lg:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-navy-dark/95 text-white text-xs font-bold backdrop-blur-md border border-cyan-400/50 shadow-2xl shadow-cyan-500/40 select-none tracking-wide"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Enquire</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-cyan-300" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Meta Bar */}
      <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-brand-border/70 relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-brand-blue">
            {service.badge}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-mono text-brand-slate">PHASE</span>
          <span className="px-2 py-0.5 rounded-full bg-brand-blue-light text-brand-blue font-mono font-bold text-[10px]">
            {service.number}
          </span>
        </div>
      </div>

      {/* High-Class 3D Render Image with Multi-Layer Parallax & SVG Blueprint ("sgis") */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900/5 mb-5 group/img border border-brand-border/60 shadow-inner">
        {/* Layer 1: Base 3D Isometric Render with Inverse Parallax Depth */}
        <div
          style={{
            transform: `translate3d(${-parallaxX * 0.75}px, ${-parallaxY * 0.75}px, 0px) scale(${
              isHovered ? 1.08 : 1
            })`,
            transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.5s ease-out',
          }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={service.image}
            alt={`${service.title} 3D Visual`}
            width="600"
            height="375"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Layer 2: Interactive SVG Blueprint Overlay ("sgis") with Positive Parallax */}
        <div
          style={{
            transform: `translate3d(${parallaxX * 1.5}px, ${parallaxY * 1.5}px, 15px)`,
            transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.5s ease-out',
          }}
          className="absolute inset-0 z-10 pointer-events-none"
        >
          <ServiceSvgBlueprint serviceId={service.id} isHovered={isHovered} />
        </div>

        {/* Subtle Dark Glass Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 pointer-events-none z-15" />

        {/* Layer 3: Floating Category & Tech HUD Badge with High Parallax Depth */}
        <div
          style={{
            transform: `translate3d(${parallaxX * 2.4}px, ${parallaxY * 2.4}px, 35px)`,
            transition: isHovered ? 'transform 0.12s ease-out' : 'transform 0.5s ease-out',
          }}
          className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs pointer-events-none z-20"
        >
          <span className="px-2.5 py-1 rounded-md bg-[#070D18]/85 backdrop-blur-md text-cyan-300 font-mono text-[10px] font-semibold border border-cyan-400/30 shadow-lg">
            {service.category}
          </span>

          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-slate-300 font-mono text-[9px] border border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>2026/2027 Ready</span>
          </span>
        </div>
      </div>

      {/* Title & Concise Summary */}
      <div className="relative z-10">
        <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy tracking-tight group-hover:text-brand-blue transition-colors duration-200">
          {service.title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-brand-slate leading-relaxed">
          {service.summary}
        </p>

        {/* 3 Sleek Capability Tags */}
        <div className="mt-4 pt-3 border-t border-brand-border/60 flex flex-wrap gap-2">
          {service.tags.map((tag, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-bg-alt text-brand-navy font-semibold text-[11px] border border-brand-border/80 group-hover:border-cyan-400/30 transition-colors"
            >
              <CheckCircle2 className="w-3 h-3 text-cyan-600 shrink-0" />
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Card Bottom CTA Actions */}
        <div className="mt-5 pt-3 border-t border-brand-border/70 flex items-center justify-between gap-3">
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-hover transition-colors group/cta"
          >
            <span>Enquire About This Service</span>
            <ArrowRight className="w-4 h-4 group-hover/cta:translate-x-1 transition-transform" />
          </Link>

          <Link
            to={`/services#${service.id}`}
            className="inline-flex items-center justify-center p-2 rounded-lg bg-brand-bg-alt hover:bg-brand-blue-light text-brand-slate hover:text-brand-blue transition-colors"
            title={`View full specs for ${service.title}`}
          >
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ServicesOverview: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll Progress tracking for the central timeline glowing beam
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 25%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    mass: 0.2,
  });

  return (
    <section
      ref={sectionRef}
      id="services-showcase"
      aria-label="Digital Services Built for Business Utility"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-brand-bg via-brand-bg-alt/30 to-brand-bg border-b border-brand-border/70 overflow-hidden"
    >
      {/* Background Ambient Illumination Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 max-w-5xl h-96 bg-brand-blue/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-400/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading - Sleek, futuristic header inspired by Teseract.pro */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto text-center mb-16 sm:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-blue/10 text-brand-blue border border-brand-blue/20 mb-3 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
            <span>Interactive Timeline &bull; 8 Core Capabilities</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-brand-navy tracking-tight leading-tight">
            Digital Services Built for Real Business Utility
          </h2>

          <p className="mt-3 text-sm sm:text-base md:text-lg text-brand-slate max-w-2xl mx-auto leading-relaxed">
            Scroll through our specialized engineering capabilities. Each card represents a production-grade discipline designed to eliminate bottlenecks and accelerate digital revenue.
          </p>
        </motion.div>

        {/* Central Vertical Timeline Container (Teseract.pro style) */}
        <div ref={timelineRef} className="relative">
          {/* Central Track Line (Desktop Center, Mobile Left) */}
          <div className="absolute left-4 sm:left-6 lg:left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-brand-border/80 pointer-events-none">
            {/* Active Glowing Scroll Beam */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-cyan-400 via-brand-blue to-indigo-500 shadow-[0_0_12px_rgba(0,180,216,0.8)]"
            />
          </div>

          {/* Vertical Cards Flow with Alternating Floating Reveals */}
          <div className="relative z-10 space-y-4 sm:space-y-6">
            {SERVICES_LIST.map((service, index) => (
              <ServiceTimelineCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Section Bottom CTA Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.6 }}
          className="mt-16 sm:mt-24 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 p-3 rounded-2xl bg-white/80 backdrop-blur-md border border-brand-border shadow-card max-w-xl mx-auto">
            <div className="text-left px-3">
              <div className="text-xs font-bold text-brand-navy">Need a Tailored System?</div>
              <div className="text-[11px] text-brand-slate">Explore all 13 capabilities or discuss direct with our architects.</div>
            </div>

            <Button
              to="/services"
              variant="primary"
              size="sm"
              icon={<ArrowRight className="w-4 h-4" />}
              className="w-full sm:w-auto shadow-sm hover:shadow-md py-2.5 px-5 font-semibold text-xs sm:text-sm shrink-0"
            >
              Explore All 13 Capabilities
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
