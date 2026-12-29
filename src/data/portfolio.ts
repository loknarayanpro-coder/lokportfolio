export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  category: 'Web App' | '3D & Interactive' | 'E-Commerce' | 'AI & Tools';
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
}

export interface RepoItem {
  name: string;
  description: string;
  category: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: number }[];
}

export interface TimelineItem {
  year: string;
  phase: string;
  title: string;
  description: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'M. Lok Narayan',
  shortName: 'LOK NARAYAN',
  role: 'AI Product Builder & Full-Stack Developer',
  tagline: 'Designer • Builder • Creator',
  bio: "I'm a Computer Science & Engineering student in Chennai and full-stack developer building intelligent products, modern web applications, and digital experiences that blend high performance with sharp visual design.",
  location: 'Chennai, India',
  degree: 'B.Tech in Computer Science & Engineering',
  focus: 'AI Products, Modern Web Apps & Interactive UI Architecture',
  availability: 'Open for Opportunities & Projects',
  email: 'loknarayanpro@gmail.com',
  phone: '+91 9345373317',
  whatsappUrl:
    'https://wa.me/919345373317?text=Hi%20Lok,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!',
  githubUrl: 'https://github.com/loknarayanpro-coder',
  githubHandle: 'loknarayanpro-coder',
  linkedinUrl: 'https://www.linkedin.com/in/lok-narayan-m-610a463b6/',
  instagramUrl: 'https://www.instagram.com/logannn_7_/',
  instagramHandle: '@logannn_7_',
  avatarUrl: '/assets/avatar-pixel.png',
  publicRepos: 35,
  certificateCount: 15,
  designCount: 9,
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3 / Tailwind', level: 90 },
      { name: 'JavaScript', level: 92 },
      { name: 'React', level: 88 },
      { name: 'Next.js', level: 85 },
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'Node.js', level: 84 },
      { name: 'MongoDB', level: 80 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 82 },
    ],
  },
  {
    category: 'Tools & Design',
    items: [
      { name: 'Git', level: 88 },
      { name: 'GitHub', level: 90 },
      { name: 'Figma', level: 86 },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'camp-kayak',
    number: '01',
    title: 'Camp Kayak — Karjat Adventure Booking',
    tagline: 'Luxury riverside camping & kayak expeditions platform.',
    description:
      'Outdoor adventure booking platform engineered for Camp Kayak in Karjat, featuring luxury stay reservations, kayak activity booking, and curated camp itinerary packages.',
    category: 'Web App',
    tech: ['React', 'Node.js', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://camp2-mu.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder/camp2',
  },
  {
    id: 'fireblade',
    number: '02',
    title: 'Honda Fireblade 3D Superbike Showcase',
    tagline: 'Interactive CBR1000RR-R Fireblade SP experience.',
    description:
      'Flagship superbike web showcase featuring live HRC telemetry UI, MotoGP aerodynamics breakdown, dynamic throttle scroll mechanics, and 360° camera views.',
    category: '3D & Interactive',
    tech: ['Next.js', 'React', 'TypeScript', 'Canvas 3D', 'Tailwind CSS'],
    liveUrl: 'https://fireblade-two.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder',
  },
  {
    id: '3d-portfolio',
    number: '03',
    title: '3D Model Interactive Portfolio',
    tagline: 'WebGL developer showcase with GPU particle effects.',
    description:
      'Futuristic 3D interactive model developer portfolio featuring dynamic lighting, interactive 3D viewport controls, WebGL graphics, and real-time GPU particle effects.',
    category: '3D & Interactive',
    tech: ['Three.js', 'React', 'TypeScript', 'WebGL', 'Tailwind CSS'],
    liveUrl: 'https://modellokporftolio.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder',
  },
  {
    id: 'svar-exports',
    number: '04',
    title: 'SVAR EXPORTS Global Trade Platform',
    tagline: 'Agricultural export portal & logistics showcase.',
    description:
      'Full-stack commercial Indian agricultural export portal showcasing fresh produce and facilitating international supply chain inquiries.',
    category: 'Web App',
    tech: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
    liveUrl: 'https://svarexports.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder/svarexports',
  },
  {
    id: 'sandigo-tea',
    number: '05',
    title: 'Sandigo Tea Artisanal E-Commerce',
    tagline: 'High-conversion organic loose-leaf tea storefront.',
    description:
      'Digital storefront featuring organic loose-leaf collections, interactive flavor and blend selectors, multi-item cart management, and fast checkout flow.',
    category: 'E-Commerce',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://sandigo-tea.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder/SandigoTea',
  },
  {
    id: 'jallpaan',
    number: '06',
    title: 'Jallpaan Gourmet Dining',
    tagline: 'Interactive restaurant menu & reservation portal.',
    description:
      'Culinary showcase featuring interactive food menus, chef specials highlights, and streamlined online table reservation requests.',
    category: 'Web App',
    tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://jalllpaaan.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder',
  },
  {
    id: 'pawbliss',
    number: '07',
    title: 'PawBliss Yoga & Wellness',
    tagline: 'Pet-assisted yoga & wellness booking platform.',
    description:
      'Interactive wellness portal offering puppy yoga sessions, stress-relief wellness programs, and online class registration.',
    category: 'Web App',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://pawblissyoga.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder/petbliss',
  },
  {
    id: 'me-creative-hub',
    number: '08',
    title: 'Me Creative Hub',
    tagline: 'Digital design & brand studio showcase.',
    description:
      'Creative design studio portfolio presenting brand identity systems, UI/UX concept designs, graphic art installations, and agency services.',
    category: '3D & Interactive',
    tech: ['React', 'CSS3', 'Figma', 'Vite'],
    liveUrl: 'https://me-creative-hu.vercel.app/',
    githubUrl: 'https://github.com/loknarayanpro-coder/MeCreativeHu',
  },
  {
    id: 'lok-ai-studio',
    number: '09',
    title: 'LOK AI Studio',
    tagline: 'Autonomous website development studio.',
    description:
      'AI-powered autonomous website development studio focused on accelerating end-to-end web creation workflows.',
    category: 'AI & Tools',
    tech: ['AI Workflows', 'TypeScript', 'Full-Stack'],
    githubUrl: 'https://github.com/loknarayanpro-coder/lok-ai-studio',
  },
];

export const GITHUB_HIGHLIGHTS: RepoItem[] = [
  {
    name: 'JARVIS-3.0',
    description: 'AI assistant & automation project built on GitHub.',
    category: 'AI & Automation',
    url: 'https://github.com/loknarayanpro-coder/JARVIS-3.0',
  },
  {
    name: 'MLN-CODE-REVIEWER',
    description: 'Automated code review tooling for developer workflows.',
    category: 'AI & Automation',
    url: 'https://github.com/loknarayanpro-coder/MLN-CODE-REVIEWER',
  },
  {
    name: 'resume-analyzer',
    description: 'Smart resume parsing and analysis utility.',
    category: 'AI & Automation',
    url: 'https://github.com/loknarayanpro-coder/resume-analyzer',
  },
  {
    name: 'loks-assistant',
    description: 'Personal digital assistant experiment.',
    category: 'AI & Automation',
    url: 'https://github.com/loknarayanpro-coder/loks-assistant',
  },
  {
    name: 'jobfinder',
    description: 'Platform exploring job discovery and tracking.',
    category: 'Platform',
    url: 'https://github.com/loknarayanpro-coder/jobfinder',
  },
  {
    name: 'eduverify',
    description: 'Educational credential verification project.',
    category: 'Platform',
    url: 'https://github.com/loknarayanpro-coder/eduverify',
  },
  {
    name: 'xpertbridge',
    description: 'Connecting learners and experts through a web platform.',
    category: 'Platform',
    url: 'https://github.com/loknarayanpro-coder/xpertbridge',
  },
  {
    name: 'LOK-NARAYAN-PROJECTS',
    description: 'Smart Retail Stocks Handling system.',
    category: 'Systems',
    url: 'https://github.com/loknarayanpro-coder/LOK-NARAYAN-PROJECTS',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2024',
    phase: 'Foundation',
    title: 'Started CSE Journey',
    description:
      'Enrolled in B.Tech Computer Science & Engineering. Built strong foundations in Java, Python, data structures, algorithms, and core web standards.',
    highlights: ['Core Programming & DSA', 'HTML, CSS & Responsive Layouts', 'Git & GitHub Version Control'],
  },
  {
    year: '2025',
    phase: 'Building',
    title: 'Full-Stack & Creative Projects',
    description:
      'Shipped real-world web applications, e-commerce storefronts, and creative design projects using React, Next.js, Node.js, MongoDB, and SQL.',
    highlights: ['Full-Stack React & Node.js Apps', 'UI/UX & Brand Design Systems', 'MongoDB & SQL Databases'],
  },
  {
    year: '2026',
    phase: 'Launch',
    title: 'AI Products, Cloud & Placements',
    description:
      'Deepening expertise in AI product architecture, cloud systems, scalable system design, and performance optimization for software engineering roles.',
    highlights: ['AI Platform Architecture', 'System Performance Optimization', 'Placement Readiness'],
  },
];

export const CERTIFICATES = Array.from({ length: 15 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `cert-${num}`,
    title: `Certificate ${num}`,
    src: `/assets/certs/cert_${num}.jpeg`,
  };
});

export const DESIGN_WORKS = Array.from({ length: 9 }, (_, i) => {
  const num = String(i + 1).padStart(2, '0');
  return {
    id: `design-${num}`,
    title: `Design Work ${num}`,
    src: `/assets/designs/design_${num}.jpg`,
  };
});
