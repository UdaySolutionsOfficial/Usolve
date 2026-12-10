export interface CareerRole {
  id: string;
  title: string;
  programName: string;
  department: string;
  workMode: string;
  schedule: string;
  compensation: string;
  eligibility: string;
  status: 'Actively Hiring' | 'Coming Soon';
  summary: string;
  highlights: string[];
  applyUrl: string;
  ctaLabel: string;
}

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'growth-associate',
    title: 'Growth Associate',
    programName: 'USolve Growth Associate Program',
    department: 'Business Growth & Partnerships',
    workMode: '100% Remote',
    schedule: 'Part-Time / Full-Time',
    compensation: 'Performance-Based Pay',
    eligibility: 'Open to Anyone',
    status: 'Actively Hiring',
    summary:
      'Join the USolve Growth Associate Program and partner with us from anywhere. Connect businesses, startups, and local brands with USolve’s websites, custom software, AI automation, and digital growth solutions — with flexible hours and uncapped performance-based earnings.',
    highlights: [
      'Work 100% remotely from anywhere on your own flexible schedule (Part-Time or Full-Time)',
      'Performance-driven salary & reward structure with transparent milestone payouts',
      'Open to students, freelancers, creators, and professionals — no rigid degree barriers',
      'Direct access to our official Growth Platform, tracking tools, and mentorship',
    ],
    applyUrl: 'https://growth.usolve.in/',
    ctaLabel: 'Know More & Apply',
  },
];

export const CAREER_PERKS = [
  {
    title: '100% Remote Freedom',
    description:
      'Work from your home, campus, or anywhere in the world without commuting or rigid office hours.',
  },
  {
    title: 'Flexible Part-Time or Full-Time',
    description:
      'Balance studies, freelance work, or full-time dedication on a schedule that fits your life.',
  },
  {
    title: 'Performance-Based Rewards',
    description:
      'Your earnings scale directly with your impact, consistency, and verified business outcomes.',
  },
  {
    title: 'Real-World Tech Exposure',
    description:
      'Collaborate directly with USolve’s engineering and product team delivering live 2026–2027 digital solutions.',
  },
];
