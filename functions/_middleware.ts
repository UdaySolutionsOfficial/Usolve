interface RouteMeta {
  title: string;
  description: string;
  ogImage: string;
  ogAlt: string;
}

const SITE_URL = 'https://usolve.in';

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'USolve — Code Meets Creativity | Best Software & Digital Solutions 2026-2027',
    description:
      'USolve is a leading software development and digital solutions company founded by Uday Kiran Tippani. We build budget-friendly websites, custom software, AI systems, and high-performance digital solutions that move your business forward.',
    ogImage: '/assets/brand/og-share-usolve.jpg',
    ogAlt: 'USolve — Code Meets Creativity | Founded by Uday Kiran Tippani',
  },
  '/services': {
    title: 'Services & Solutions — USolve | Best Custom Software & Web Development',
    description:
      'Explore USolve 13 comprehensive digital capabilities across Web Engineering, Custom Software, Mobile Apps, AI Business Automation, and Digital Marketing. Practical, high-impact, and budget-friendly software solutions.',
    ogImage: '/assets/brand/og-share-services.jpg',
    ogAlt: 'USolve Services & 13 Digital Capabilities',
  },
  '/work': {
    title: 'Our Works & Portfolio — USolve | Live Web Applications & Client Case Studies',
    description:
      'Explore live production websites and custom software solutions engineered by USolve. Verified client projects including DiyasNduas, Surya School Bus Tracking PWA, SN Olympia Fitness, Infotech Computers, and 3D Wedding Website.',
    ogImage: '/assets/brand/og-share-work.jpg',
    ogAlt: 'USolve Verified Portfolio — Real Projects Delivered for Real Clients',
  },
  '/about': {
    title: 'About Us — USolve | Founded by Uday Kiran Tippani & Jabeed Shaik',
    description:
      'Meet USolve, our leadership team (Founder & CEO Uday Kiran Tippani and Co-founder Jabeed Shaik), and our philosophy of Code Meets Creativity. Delivering grounded, budget-friendly software engineering without corporate bloat.',
    ogImage: '/assets/brand/og-share-about.jpg',
    ogAlt: 'About USolve — Led by Uday Kiran Tippani & Jabeed Shaik',
  },
  '/careers': {
    title: 'Careers at USolve — Start Your Journey | Remote Growth Associate Program',
    description:
      'Start your journey with USolve. Explore 100% remote, flexible part-time & full-time roles including the USolve Growth Associate Program (performance-based pay). Apply at growth.usolve.in.',
    ogImage: '/assets/brand/og-share-careers.jpg',
    ogAlt: 'Careers at USolve — Growth Associate Program (Remote)',
  },
  '/contact': {
    title: 'Contact Us — USolve | Let’s Talk About Your Software Project',
    description:
      'Initiate your project consultation with USolve directly. Reach Founder Uday Kiran Tippani and our engineering team for budget-friendly website quotes, custom software scoping, or AI automation consultations.',
    ogImage: '/assets/brand/og-share-contact.jpg',
    ogAlt: 'Contact USolve — Start Your Software or Website Project',
  },
  '/faqs': {
    title: 'Frequently Asked Questions — USolve | Direct Project & Service Answers',
    description:
      'Find straightforward answers about USolve custom software development, typical timelines, budget-friendly pricing models, ongoing support, and how to start a project with us.',
    ogImage: '/assets/brand/og-share-faqs.jpg',
    ogAlt: 'USolve FAQs — Clear Answers Before You Build',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — USolve | Transparent Data Governance',
    description:
      'USolve corporate privacy policy and data governance disclosure. Transparent practices, secure inquiry handling, zero third-party tracking cookies or ad pixels.',
    ogImage: '/assets/brand/og-share-privacy.jpg',
    ogAlt: 'USolve Privacy Policy & Data Governance',
  },
};

declare const HTMLRewriter: {
  new (): {
    on(selector: string, handler: { element?(el: { setInnerContent(s: string): void; setAttribute(k: string, v: string): void }): void }): any;
    transform(res: Response): Response;
  };
};

export async function onRequest(context: { request: Request; next: () => Promise<Response> }): Promise<Response> {
  const { request } = context;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return context.next();
  }

  const url = new URL(request.url);
  const rawPath = url.pathname;

  // Skip static assets & files
  if (
    rawPath.startsWith('/assets/') ||
    rawPath.startsWith('/videos/') ||
    rawPath.startsWith('/api/') ||
    /\.[a-zA-Z0-9]+$/.test(rawPath)
  ) {
    return context.next();
  }

  const normalizedPath = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  const meta = ROUTE_META[normalizedPath];

  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!meta || !contentType.includes('text/html')) {
    return response;
  }

  const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
  const absoluteOgImage = `${SITE_URL}${meta.ogImage}`;

  return new HTMLRewriter()
    .on('title', {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', canonicalUrl);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', absoluteOgImage);
      },
    })
    .on('meta[property="og:image:alt"]', {
      element(el) {
        el.setAttribute('content', meta.ogAlt);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute('content', meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute('content', meta.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', absoluteOgImage);
      },
    })
    .transform(response);
}
