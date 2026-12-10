import { COMPANY_INFO } from '../data/company';

export const getSiteUrl = (): string => {
  const envUrl = import.meta.env.VITE_SITE_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim().length > 0) {
    return envUrl.trim().replace(/\/$/, '');
  }
  return 'https://usolve.in';
};

export interface PageSeoProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  structuredData?: Record<string, any>;
}

export const GLOBAL_SEO_KEYWORDS = [
  'USolve',
  'USolve Solutions',
  'USolve Digital',
  'Uday Solutions',
  'Uday Kiran Tippani',
  'uday',
  'kiran',
  'tippani',
  'Jabeed Shaik',
  'website design',
  'services',
  'software services',
  'development',
  'best company',
  'best software solutions',
  'best company in 2026',
  'best website in 2027',
  'best software solutions 2026 2027',
  'top software development agency 2026',
  'budget friendly software company',
  'budget software makers',
  'affordable software developers',
  'custom web applications',
  'AI business automation',
  'Meta Ads marketing',
  'search engine optimization',
  'top software company India',
  'fast and usable systems',
  'modern light design',
].join(', ');

export const ROUTE_SEO: Record<string, PageSeoProps> = {
  home: {
    title: 'USolve — Code Meets Creativity | Best Software & Digital Solutions 2026-2027',
    description:
      'USolve is a leading software development and digital solutions company founded by Uday Kiran Tippani. We build budget-friendly websites, custom software, AI systems, and high-performance digital solutions that move your business forward.',
    path: '/',
    ogImage: '/assets/brand/og-share-usolve.jpg',
    keywords:
      'USolve, USolve Solutions, Uday Kiran Tippani, uday, kiran, tippani, best software company in 2026, best website in 2027, best software solutions, budget friendly software company, budget software makers, website design, software services, development, custom software, AI systems, digital marketing, India',
    ogType: 'website',
  },
  services: {
    title: 'Services & Solutions — USolve | Best Custom Software & Web Development',
    description:
      'Explore USolve 13 comprehensive digital capabilities across Web Engineering, Custom Software, Mobile Apps, AI Business Automation, and Digital Marketing. Practical, high-impact, and budget-friendly software solutions.',
    path: '/services',
    ogImage: '/assets/brand/og-share-services.jpg',
    keywords:
      'USolve services, software services, website design, web application development, custom software solutions, budget software makers, mobile app development, Meta Ads, SEO optimization, AI voice agents, business automation, Uday Kiran Tippani',
    ogType: 'website',
  },
  work: {
    title: 'Our Works & Portfolio — USolve | Live Web Applications & Client Case Studies',
    description:
      'Explore live production websites and custom software solutions engineered by USolve. Verified client projects including DiyasNduas, Surya School Bus Tracking PWA, SN Olympia Fitness, DS Fitness, and Priyanka Jewellery.',
    path: '/work',
    ogImage: '/assets/brand/og-share-work.jpg',
    keywords:
      'USolve work, USolve portfolio, Infotech Computers Website, 3D Wedding Website, DiyasNduas, Surya School Bus Tracking, SN Olympia Fitness Gym, DS Fitness Zone, Priyanka Jewellery, Rio Unlimited Restaurant, Uday Solutions Portfolio, live website case studies, best web designs 2026 2027, Uday Kiran Tippani',
    ogType: 'website',
  },
  about: {
    title: 'About Us — USolve | Founded by Uday Kiran Tippani & Jabeed Shaik',
    description:
      'Meet USolve, our leadership team (Founder & CEO Uday Kiran Tippani and Co-founder Jabeed Shaik), and our philosophy of Code Meets Creativity. Delivering grounded, budget-friendly software engineering without corporate bloat.',
    path: '/about',
    ogImage: '/assets/brand/og-share-about.jpg',
    keywords:
      'About USolve, Uday Kiran Tippani, Uday, Kiran, Tippani, Jabeed Shaik, software founder, tech leadership India, Code Meets Creativity, budget friendly software company, reliable engineering, software development company story',
    ogType: 'website',
  },
  careers: {
    title: 'Careers at USolve — Start Your Journey | Remote Growth Associate Program',
    description:
      'Start your journey with USolve. Explore 100% remote, flexible part-time & full-time roles including the USolve Growth Associate Program (performance-based pay). Apply at growth.usolve.in.',
    path: '/careers',
    ogImage: '/assets/brand/og-share-careers.jpg',
    keywords:
      'USolve careers, USolve Growth Associate, remote jobs India, part time remote work, performance based salary, growth.usolve.in, work with USolve, Uday Kiran Tippani',
    ogType: 'website',
  },
  contact: {
    title: 'Contact Us — USolve | Let’s Talk About Your Software Project',
    description:
      'Initiate your project consultation with USolve directly. Reach Founder Uday Kiran Tippani and our engineering team for budget-friendly website quotes, custom software scoping, or AI automation consultations.',
    path: '/contact',
    ogImage: '/assets/brand/og-share-contact.jpg',
    keywords:
      'Contact USolve, hire software developers, software project quotation, budget friendly software company, website consultation, Uday Kiran Tippani contact, info@usolve.in, hire web developer India',
    ogType: 'website',
  },
  faqs: {
    title: 'Frequently Asked Questions — USolve | Direct Project & Service Answers',
    description:
      'Find straightforward answers about USolve custom software development, typical timelines, budget-friendly pricing models, ongoing support, and how to start a project with us.',
    path: '/faqs',
    ogImage: '/assets/brand/og-share-faqs.jpg',
    keywords:
      'USolve FAQs, software development cost, website pricing 2026, budget software makers, custom software timeline, maintenance support, Uday Kiran Tippani',
    ogType: 'website',
  },
  privacyPolicy: {
    title: 'Privacy Policy — USolve | Transparent Data Governance',
    description:
      'USolve corporate privacy policy and data governance disclosure. Transparent practices, secure inquiry handling, zero third-party tracking cookies or ad pixels.',
    path: '/privacy-policy',
    ogImage: '/assets/brand/og-share-privacy.jpg',
    keywords:
      'USolve privacy policy, data protection, corporate governance, ethical software company, Uday Kiran Tippani',
    ogType: 'website',
  },
};

/**
 * Standard Schema.org Organization Structured Data
 */
export const getOrganizationSchema = () => {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.name,
    alternateName: ['USolve Solutions', 'USolve Digital', 'Uday Solutions', 'USolve Tech'],
    legalName: COMPANY_INFO.name,
    url: siteUrl,
    logo: `${siteUrl}/assets/brand/logo/logo-usolve-transparent.png`,
    image: `${siteUrl}/assets/brand/og-share-usolve.png`,
    description:
      'USolve helps businesses turn ideas into practical digital solutions. Founded by Uday Kiran Tippani, we engineer budget-friendly websites, custom software, and AI systems that solve real operational bottlenecks.',
    slogan: 'Code Meets Creativity',
    email: COMPANY_INFO.email,
    telephone: COMPANY_INFO.phone,
    priceRange: '$$ - Budget-Friendly, High ROI',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
      addressRegion: 'Andhra Pradesh / Telangana',
    },
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'United Arab Emirates' },
      { '@type': 'Country', name: 'Global' },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: COMPANY_INFO.phone,
        contactType: 'customer service',
        email: COMPANY_INFO.email,
        availableLanguage: ['English', 'Hindi', 'Telugu'],
        areaServed: 'Worldwide',
      },
    ],
    founder: [
      {
        '@type': 'Person',
        name: 'Uday Kiran Tippani',
        alternateName: ['Uday Kiran', 'Uday Tippani'],
        jobTitle: 'Founder & CEO',
        image: `${siteUrl}/assets/founder/founder-uday-kiran.png`,
        url: `${siteUrl}/about`,
        sameAs: [
          'https://github.com/UdaySolutionsOfficial',
          'https://www.instagram.com/usolve_official/',
        ],
        knowsAbout: [
          'Software Architecture',
          'Full-Stack Web Engineering',
          'AI Business Automation',
          'Three.js 3D Web Graphics',
          'Cloud Systems',
        ],
      },
      {
        '@type': 'Person',
        name: 'Jabeed Shaik',
        jobTitle: 'Co-founder',
        url: `${siteUrl}/about`,
        knowsAbout: ['Business Strategy', 'Client Partnerships', 'Operational Growth'],
      },
    ],
    sameAs: [COMPANY_INFO.instagram, COMPANY_INFO.github],
  };
};

/**
 * Standard Schema.org WebSite Structured Data with SearchAction
 */
export const getWebSiteSchema = () => {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'USolve',
    alternateName: 'USolve Solutions',
    url: siteUrl,
    description:
      'Code Meets Creativity — Premier budget-friendly software development and digital solutions company founded by Uday Kiran Tippani.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/work?project={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
};

/**
 * Schema.org BreadcrumbList for rich search result navigation
 */
export const getBreadcrumbSchema = (crumbs: { name: string; path: string }[]) => {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
};
