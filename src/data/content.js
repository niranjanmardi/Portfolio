// ============================================================
// SINGLE SOURCE OF TRUTH
// Edit this file to update any content on the site.
// ============================================================

export const profile = {
  name: 'Niranjan V',
  initials: 'NV',
  roles: [
    'Cyber Security Engineer',
    'Ethical Hacker',
    'Frontend Developer',
    'AI Security Enthusiast',
  ],
  location: 'Coimbatore, India',
  email: 'niranjanvijay2007@gmail.com',
  phone: '+91 8056318339',
  github: 'https://github.com/niranjanmardi',
  linkedin: 'https://www.linkedin.com/in/niranjanv-cybersec/',
  resumeUrl:
    'https://blobs.vusercontent.net/blob/Niranjan_V_Resume%20%281%29-qYWRcJDj431baPF9YImAvoNz5UOIhE.docx',
  resumeHighlights: [
    'Cybersecurity undergraduate seeking analyst and penetration testing opportunities.',
    'Hands-on with VAPT, ethical hacking, application security, and network security.',
    'Builder of AI-assisted endpoint protection, responsive web apps, and ESP32 IoT systems.',
  ],
  tagline:
    'Securing intelligent systems and building the interfaces that run them.',
  about: [
    'I work at the intersection of AI/ML security and offensive defense — vulnerability assessment, penetration testing, and the emerging discipline of LLM safety. I spend as much time thinking about how systems break as how they should be built.',
    "That same instinct carries into frontend engineering. I design and ship clean, modern interfaces, then bring a security-first lens to the applications I build — because software that isn't secure by design isn't finished.",
    "My long-term goal is to become an elite AI Security Engineer: someone who develops secure AI systems while actively researching the offensive and defensive techniques that keep them honest.",
  ],
  values: [
    { label: 'Curious', detail: 'Default to asking how a system actually works, not how it claims to.' },
    { label: 'Calm under pressure', detail: 'Incident response and CTFs reward composure over speed.' },
    { label: 'Minimalist', detail: 'Fewer moving parts, fewer attack surfaces, cleaner interfaces.' },
    { label: 'Continuous learner', detail: 'Security and AI both move fast enough that standing still is falling behind.' },
  ],
}

export const domains = [
  { key: 'security', label: 'Security', short: 'SEC' },
  { key: 'ai', label: 'AI / ML', short: 'AI' },
  { key: 'frontend', label: 'Frontend', short: 'DEV' },
]

export const skillGroups = [
  {
    id: 'security',
    title: 'Cyber Security',
    blurb: 'Offensive and defensive fundamentals',
    skills: [
      'Ethical Hacking',
      'VAPT',
      'Application Security',
      'Network Security',
      'Cyber Attack Analysis',
      'Threat Modeling',
      'Linux Security',
      'Security Testing',
    ],
  },
  {
    id: 'tools',
    title: 'Security Tooling',
    blurb: 'Environments I operate in daily',
    skills: ['Kali Linux', 'Nmap', 'Metasploit', 'Wireshark', 'Cisco Networking', 'VMware', 'VirtualBox'],
  },
  {
    id: 'programming',
    title: 'Programming',
    blurb: 'Languages I write and read fluently',
    skills: ['Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    blurb: 'Building the interface layer',
    skills: ['React', 'Tailwind CSS', 'Responsive Design', 'Modern UI Design', 'Component Architecture'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    blurb: 'Where security meets machine learning',
    skills: ['Prompt Engineering', 'LLM Security', 'AI Applications'],
  },
  {
    id: 'networking',
    title: 'Networking',
    blurb: 'The layer everything else runs on',
    skills: ['TCP', 'UDP', 'HTTP', 'HTTPS', 'Cisco Networking', 'Network Architecture'],
  },
  {
    id: 'hardware',
    title: 'Hardware & IoT',
    blurb: 'Security thinking applied to physical devices',
    skills: ['ESP32', 'Arduino UNO', 'IoT', 'Bluetooth', 'WiFi', 'Sensors', 'Motor Drivers'],
  },
  {
    id: 'tooling',
    title: 'Version Control',
    blurb: 'How I ship and collaborate',
    skills: ['Git', 'GitHub', 'Vercel'],
  },
]

export const techStack = [
  'React 19',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'JavaScript / TypeScript',
  'Python',
  'Git & GitHub',
  'Linux',
]

export const projects = [
  {
    id: 'endpoint-protection',
    title: 'AI Intelligent Endpoint Protection Platform',
    status: 'In development',
    description:
      'An AI-powered endpoint protection platform built for legacy Windows systems. Uses behavioural analysis rather than signature matching to flag suspicious software, stays lightweight on resource-constrained machines, and is designed for a future local AI assistant to sit alongside it.',
    tech: ['Python', 'React', 'Artificial Intelligence', 'Cyber Security'],
    links: { github: null, demo: null },
    featured: true,
  },
  {
    id: 'password-checker',
    title: 'Password Strength Checker',
    status: 'Complete',
    description:
      'Evaluates password strength in real time and returns concrete recommendations, built to make security feedback legible to non-technical users instead of a pass/fail bar.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    links: { github: 'https://github.com/niranjanmardi', demo: null },
    featured: true,
  },
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    status: 'Complete',
    description:
      'A responsive currency converter pulling real-time exchange rates, built to practice clean API integration and responsive layout fundamentals.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    links: { github: 'https://github.com/niranjanmardi', demo: null },
    featured: false,
  },
  {
    id: 'iot-vehicle',
    title: 'IoT Smart Vehicle',
    status: 'Complete',
    description:
      'A mobile-app-controlled smart vehicle built on ESP32, combining Bluetooth and WiFi control paths with ultrasonic and IR sensors for obstacle awareness.',
    tech: ['ESP32', 'Bluetooth', 'WiFi', 'Sensors', 'Motor Driver'],
    links: { github: 'https://github.com/niranjanmardi', demo: null },
    featured: false,
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    status: 'Complete',
    description:
      'This site — a React portfolio built to present security and frontend work with the same care as production software.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    links: { github: 'https://github.com/niranjanmardi', demo: null },
    featured: false,
  },
]

export const journey = [
  {
    year: '2025',
    title: 'Started B.E. Computer Science (Cyber Security)',
    category: 'Education',
    detail: 'Began specializing in cyber security at Sri Shakthi Institute of Engineering and Technology.',
  },
  {
    year: '2025',
    title: 'First security tooling — Kali & network fundamentals',
    category: 'Cybersecurity',
    detail: 'Set up a home lab with Kali Linux, VirtualBox and VMware to start practicing VAPT fundamentals.',
  },
  {
    year: '2026',
    title: 'Frontend foundations',
    category: 'Frontend',
    detail: 'Picked up React and Tailwind CSS, shipping small responsive projects to pair with security work.',
  },
  {
    year: '2026',
    title: 'IoT & hardware security',
    category: 'Networking',
    detail: 'Built an ESP32-based smart vehicle, exploring the security implications of connected hardware.',
  },
  {
    year: '2026',
    title: 'AI & LLM security',
    category: 'AI',
    detail: 'Started researching prompt engineering and LLM safety, the intersection driving current project work.',
  },
  {
    year: 'Ongoing',
    title: 'Building the endpoint protection platform',
    category: 'Cybersecurity',
    detail: 'Currently developing an AI-driven endpoint protection tool for legacy Windows systems.',
  },
]

export const certificateCategories = [
  { title: 'Cisco Certifications', count: null },
  { title: 'Hackathon Certificates', count: null },
  { title: 'Workshop Certificates', count: null },
  { title: 'Participation Certificates', count: null },
  { title: 'Winning Certificates', count: null },
]

export const milestones = [
  { value: projects.length, label: 'Projects built' },
  { value: 25, suffix: '+', label: 'Technologies learned' },
  { value: 5, suffix: '+', label: 'Certificate categories' },
  { value: '∞', label: 'Continuous learning', isText: true },
]

export const education = {
  institution: 'Sri Shakthi Institute of Engineering and Technology',
  degree: 'B.E. Computer Science and Engineering (Cyber Security)',
  graduation: 'Expected 2029',
}

export const nav = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
