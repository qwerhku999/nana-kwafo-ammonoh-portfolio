import ministryFlowPreview from '../assets/ministryflow-dashboard.avif';
import sentinelXPreview from '../assets/sentinel-x-dashboard.avif';

const whatsappMessage = 'Hello Nana, I found your portfolio and would like to discuss an opportunity/project with you.';

export const portfolio = {
  name: 'Nana Kwafo Ammonoh Isaiah',
  shortName: 'N.K. Ammonoh',
  title: 'Software Developer & IT Professional',
  location: 'Accra, Ghana',
  intro: 'Building practical technology that solves real problems.',
  biography: [
    'I’m a software developer focused on building practical digital systems that solve real problems. I enjoy understanding the need behind an idea, then making software that people can use and maintain.',
    'Software development is my primary focus, with interests in IT, networking and security shaping how I think about systems beyond the interface.'
  ],
  email: 'nanakwafoammonoh@gmail.com',
  github: 'https://github.com/qwerhku999',
  linkedin: '',
  whatsappNumber: '233241829149',
  whatsappDisplay: '0241829149',
  whatsapp: `https://wa.me/233241829149?text=${encodeURIComponent(whatsappMessage)}`,
  whatsappMessage,
  siteUrl: 'https://nkammonoh.dev',
  profilePhoto: '/profile.jpeg',
  education: {
    institution: 'University of Professional Studies, Accra',
    degree: 'BSc Information Technology Management',
    graduation: 'Expected graduation: 2027'
  },
  experience: {
    company: 'Manaz Technologies and Solutions',
    role: 'IT Intern',
    dates: '30 June – 21 August 2026',
    project: 'manaztech.com redevelopment'
  }
};

export const projects = [
  {
    title: 'StockPilot GH',
    tagline: 'Smart Inventory & Business Management System',
    status: 'Under development',
    category: 'BUSINESS SYSTEM • IN DEVELOPMENT',
    description: 'A smart inventory and business management system.',
    problem: 'A system for managing inventory and business operations.',
    contribution: 'Project contribution details to be confirmed.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL'],
    features: ['Inventory management', 'Business management'],
    githubUrl: '',
    liveDemoUrl: '',
    previewLabel: 'Inventory • Products • Business'
  },
  {
    title: 'UPSA Connect',
    tagline: 'Digital Collaboration and Supervisor Tracking System',
    status: 'Academic project • completion status to confirm',
    category: 'ACADEMIC PROJECT',
    description: 'An academic project to improve group project coordination, document management and supervisor feedback.',
    problem: 'Group project coordination, document management and supervisor feedback can be difficult to keep organized.',
    contribution: 'Project contribution details to be confirmed.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma'],
    features: ['Group project coordination', 'Document management', 'Supervisor feedback'],
    githubUrl: '',
    liveDemoUrl: '',
    previewLabel: 'Teams • Documents • Feedback'
  },
  {
    title: 'Kick N Wash Studios',
    tagline: 'Sneaker care and laundry services website',
    status: 'Project status to confirm',
    category: 'BUSINESS WEBSITE',
    description: 'A business website for sneaker care and laundry services.',
    problem: 'Service and business challenge details to be confirmed.',
    contribution: 'Project contribution details to be confirmed.',
    techStack: ['Next.js', 'TypeScript'],
    features: ['Business website'],
    githubUrl: '',
    liveDemoUrl: '',
    previewLabel: 'Sneaker care • Laundry'
  },
  {
    title: 'ANE Foods',
    tagline: 'Corporate website and product catalogue',
    status: 'Project status to confirm',
    category: 'CORPORATE WEBSITE',
    description: 'A corporate website and product catalogue for a food manufacturing business.',
    problem: 'Business challenge details to be confirmed.',
    contribution: 'Project contribution details to be confirmed.',
    techStack: [],
    features: ['Corporate website', 'Product catalogue'],
    githubUrl: '',
    liveDemoUrl: '',
    previewLabel: 'Company • Products • Catalogue'
  },
  {
    title: 'Seasyn9 Bistro',
    tagline: 'Restaurant website with a digital menu and ordering workflow',
    status: 'Project status to confirm',
    category: 'HOSPITALITY WEBSITE',
    description: 'A restaurant website featuring a digital menu and ordering workflow.',
    problem: 'Restaurant challenge details to be confirmed.',
    contribution: 'Project contribution details to be confirmed.',
    techStack: [],
    features: ['Digital menu', 'Ordering workflow'],
    githubUrl: '',
    liveDemoUrl: '',
    previewLabel: 'Menu • Dishes • Orders'
  },
  {
    title: 'MinistryFlow',
    tagline: 'Church and ministry management platform',
    status: 'Full-stack platform • completion status to confirm',
    category: 'CHURCH MANAGEMENT • FULL STACK',
    description: 'A full-stack church and ministry management platform designed to centralize members, attendance, events, ministries, finance, donations, visitors, announcements, reports and administrative workflows.',
    problem: 'Church administrative work can be scattered across spreadsheets, paper records and disconnected tools, making reporting and day-to-day coordination slow.',
    contribution: 'The previous portfolio documents application architecture, authentication and authorization, admin dashboards, reporting, file handling and deployment.',
    architecture: 'A Next.js and React frontend communicates with a Node.js/Express REST API. MongoDB stores application data. JWT authentication and role-based access control govern access.',
    techStack: ['Next.js', 'React', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT', 'Role-Based Access Control'],
    features: ['Member and attendance management', 'Event and ministry organization', 'Finance and donation tracking', 'Visitor management', 'Announcements', 'Administrative reporting'],
    githubUrl: 'https://github.com/qwerhku999/',
    githubLabel: 'GitHub profile',
    liveDemoUrl: '',
    previewImage: ministryFlowPreview,
    previewWidth: 1899,
    previewHeight: 950,
    previewAlt: 'MinistryFlow dashboard showing sample member, donation, event and ministry data',
    previewCaption: 'Dashboard screenshot • sample account data'
  },
  {
    title: 'SENTINEL X',
    tagline: 'Security Operations and Information Management Platform',
    status: 'Functional development prototype',
    category: 'SECURITY OPERATIONS • PROTOTYPE',
    description: 'A security operations prototype covering monitoring, detection, alerts, incident investigation, threat intelligence, asset visibility, anomaly detection, response workflows and auditability.',
    problem: 'Security teams need a consolidated view of detections, alerts, incidents and assets, along with a reliable audit trail of investigations.',
    contribution: 'The previous portfolio documents detection, alert and incident workflows, threat intelligence, asset management, anomaly detection, role-based access and audit logging.',
    architecture: 'A Next.js and TypeScript frontend styled with Tailwind CSS is backed by a Node.js API. Drizzle ORM models data in PostgreSQL. Authentication uses JWT and bcrypt.',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Node.js', 'JWT', 'bcrypt'],
    features: ['Detection and alert management', 'Incident investigation workflow', 'Threat intelligence view', 'Asset inventory and visibility', 'Anomaly detection logic', 'Security event simulation', 'Role-based access control', 'Audit logging'],
    githubUrl: 'https://github.com/qwerhku999/sentinel-x',
    liveDemoUrl: '',
    previewImage: sentinelXPreview,
    previewWidth: 1913,
    previewHeight: 952,
    previewAlt: 'SENTINEL X security operations dashboard showing simulated alerts and assets',
    previewCaption: 'Functional prototype screenshot • simulated event data'
  }
];

export const skillGroups = [
  { title: 'Frontend development', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'] },
  { title: 'Backend development', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'OAuth'] },
  { title: 'Databases', skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Mongoose', 'Drizzle ORM'] },
  { title: 'Programming languages', skills: ['TypeScript', 'JavaScript'] },
  { title: 'Development tools', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Docker'] },
  { title: 'Deployment & infrastructure', skills: ['Linux', 'Networking', 'Windows Server', 'Hardware', 'Troubleshooting'] }
];

export const services = [
  'Website development',
  'Full-stack application development',
  'Business website development',
  'Database-driven systems',
  'Website maintenance and improvements',
  'IT support and troubleshooting',
  'Networking and systems support'
];
