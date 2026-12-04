export const PROFILE = {
  name: 'Kenn Apolinario',
  fullName: 'Kenn Ignatius P. Apolinario',
  handle: 'ignatiuskenn',
  githubUsername: 'ignatiuskenn',
  location: 'Sogod, Southern Leyte, Philippines',
  availability: 'Open for Web or Software Development Internship (OJT)',
  roles: [
    'Full-Stack Web Developer',
    'BSIT Programming Student',
    'IoT & ESP32 Builder',
    'Interactive UI Designer',
  ],
  bio: 'I build full-stack web apps with React, Laravel, and PostgreSQL, alongside ESP32 hardware systems. I practice agentic engineering to ship reliable software faster, and I am actively seeking a Web or Software Development Internship (OJT).',
  aboutParagraphs: [
    'I am an Information Technology student at Southern Leyte State University, Tomas Oppus Campus, majoring in Programming and expected to graduate in 2027. I build systems that solve practical local problems, spanning web applications, mobile apps, and embedded IoT hardware.',
    'Recent work includes a full-stack streetwear e-commerce storefront with a 3D garment rack, a multi-role online ordering platform for local food caterers, and a Wi-Fi-controlled ESP32 robotic car with six operating modes.',
  ],
  portrait: '/images/kenn.png',
  resumeUrl: '/Kenn_Ignatius_Apolinario_Resume.pdf',
  email: 'ignatiuskenn23@gmail.com',
  phoneDisplay: '0912 573 3306',
  phoneHref: 'tel:+639125733306',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ignatiuskenn' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kenn-ignatius-apolinario-969527435/' },
    { label: 'Instagram', href: 'https://www.instagram.com/sinigang_na_pakbet/' },
    { label: 'Facebook', href: 'https://www.facebook.com/kennignatius.apolinario.9' },
  ],
  verifiedMetrics: [
    { value: '1.40', label: "GWA · 2x Dean's List", href: '#background' },
    { value: '06', label: 'Projects Built', href: '#projects' },
    { value: '06', label: 'Coursera Certs', href: '#background' },
    { value: '2027', label: 'SLSU BSIT Grad', href: '#background' },
  ],
};

export const PROJECTS = [
  {
    id: 'envy-ecommerce',
    index: '01',
    featured: true,
    title: 'ENVY: Athletic & Streetwear E-Commerce Store',
    shortTitle: 'ENVY Storefront',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    period: 'Nov 2026',
    status: 'Project-Based',
    role: 'Full-Stack & 3D UI Developer',
    summary:
      'Full-stack e-commerce storefront and role-protected admin dashboard featuring an interactive 3D spatial garment rack.',
    challenge:
      'Standard catalog grids rarely convey streetwear fit and depth, while concurrent checkouts risk overselling limited inventory when multiple shoppers order the same size.',
    solution:
      'Combined a React, Three.js, and GSAP spatial storefront with Laravel REST APIs and PostgreSQL row-level locking, live stock and price conflict detection, and immutable order-item snapshots.',
    points: [
      'Built storefront and admin dashboard with React, Laravel REST APIs, PostgreSQL, Three.js, and GSAP.',
      'Engineered transactional checkout with row-level database locking, live stock and price conflict detection, and order-item snapshots.',
    ],
    tags: ['React', 'Laravel', 'PHP', 'PostgreSQL', 'Tailwind CSS', 'Three.js', 'GSAP'],
    repo: 'https://github.com/ignatiuskenn/ENVY',
    liveUrl: null,
    videoUrl: null,
    accentTone: 'emerald',
    architectureNotes: ['React + Three.js Rack', 'Laravel REST API', 'PostgreSQL Row Locks'],
  },
  {
    id: 'catering-system',
    index: '02',
    featured: true,
    title: 'Online Catering Ordering & Management System',
    shortTitle: 'ENVY Catering Platform',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    period: 'Jun - Jul 2026',
    status: 'Project-Based',
    role: 'Full-Stack Web Developer',
    summary:
      'Multi-role web platform (Customer, Admin, Driver) automating order-taking that local caterers previously managed manually in Messenger chat.',
    challenge:
      'Local caterers tracked orders, payment screenshots, and delivery assignments inside Messenger threads, causing missed items and manual spreadsheet reconciliation.',
    solution:
      'Built a dedicated three-role Laravel platform with GCash QR checkout, automated transactional email updates from placement to delivery, driver assignment, 6-month sales charts, and CSV export.',
    points: [
      'Implemented GCash QR checkout and automated email notifications across order placement to delivery.',
      'Built an admin dashboard to manage drivers, track 6-month sales trends, and export monthly reports to CSV.',
    ],
    tags: ['Laravel', 'PHP', 'PostgreSQL', 'MySQL', 'Tailwind CSS', 'JavaScript'],
    repo: 'https://github.com/ignatiuskenn/ENVYCateringSystem',
    liveUrl: null,
    videoUrl: null,
    accentTone: 'slate',
    architectureNotes: ['3-Role RBAC', 'GCash QR Flow', 'CSV Sales Export'],
  },
  {
    id: 'robotic-car',
    index: '03',
    featured: false,
    title: 'Wi-Fi-Controlled Multi-Mode Robotic Car',
    shortTitle: 'HIM-Controller Car',
    category: 'iot',
    categoryLabel: 'IoT',
    period: 'Apr - May 2026',
    status: 'Hardware + Web',
    role: 'Embedded & Web Developer',
    summary:
      'ESP32 robotic car with a responsive OLED face and 6 operating modes (voice command, obstacle avoidance, target following, maze solving, edge detection, manual D-pad) controlled in real time over Laravel Reverb.',
    challenge:
      'Needed low-latency bidirectional control from a browser interface to an ESP32 rover while switching cleanly across six autonomous and manual behaviors.',
    solution:
      'Paired ESP32 C/C++ firmware and OLED feedback with a web controller backed by Laravel Reverb WebSockets for live mode switching and directional telemetry.',
    points: [
      'Programmed six modes: voice command, obstacle avoidance, target following, maze solving, edge detection, and manual D-pad.',
      'Connected browser controls to ESP32 hardware over real-time Laravel Reverb WebSockets.',
    ],
    tags: ['ESP32', 'C/C++ (Arduino)', 'Laravel', 'Laravel Reverb'],
    repo: null,
    liveUrl: 'https://ignatiuskenn.github.io/HIM-Controller/',
    liveLabel: 'Open Web Controller',
    videoUrl: 'https://drive.google.com/file/d/1RavFNfFxNHlWMRxUL4w6Xw7GQyZZ3TG5/view?usp=sharing',
    accentTone: 'emerald',
    architectureNotes: ['ESP32 Firmware', '6 Autonomous Modes', 'Laravel Reverb WS'],
  },
  {
    id: 'atlas-attendance',
    index: '04',
    featured: false,
    title: 'ATLAS: Attendance Tracking, Logging & Analytics System',
    shortTitle: 'ATLAS Capstone',
    category: 'mobile',
    categoryLabel: 'Mobile',
    period: 'Aug 2026 - Present',
    status: 'Capstone',
    role: 'Systems & Mobile Developer',
    summary:
      'Departmental mobile attendance system using Geofencing and Facial Recognition to replace manual paper sign-in sheets during school events.',
    challenge:
      'Paper sign-in sheets during university events created queues, proxy sign-ins, and slow manual tallying for student organizations.',
    solution:
      'Designed Flutter client workflows with Firebase and Cloud Functions to validate student presence using location geofencing and facial recognition checks.',
    points: [
      'Contributed to app architecture, event check-in workflows, and server-side validation logic.',
      'Replaced paper attendance logs with real-time digital records backed by Firebase.',
    ],
    tags: ['Flutter', 'Firebase', 'Cloud Functions'],
    repo: 'https://github.com/ignatiuskenn/Atlas',
    liveUrl: null,
    videoUrl: null,
    accentTone: 'slate',
    architectureNotes: ['Geofencing Check', 'Facial Verification', 'Firebase Functions'],
  },
  {
    id: 'ollie-delivery',
    index: '05',
    featured: false,
    title: 'Ollie: Local Food Delivery App',
    shortTitle: 'Ollie Delivery',
    category: 'mobile',
    categoryLabel: 'Mobile',
    period: 'Oct 2026 - Present',
    status: 'In Development',
    role: 'Mobile & Backend Developer',
    summary:
      'Mobile food ordering and delivery app built to help local eateries (karenderyas) and food vendors sell meals online, handling store menus, customer orders, and delivery tracking.',
    challenge:
      'Small neighborhood karenderyas rarely appear on major delivery platforms, leaving local diners without an organized way to browse daily menus.',
    solution:
      'Building a React Native (Expo) mobile client backed by a NestJS, PostgreSQL, and Prisma API for vendor storefronts, cart checkout, and order status tracking.',
    points: [
      'Modeling store menus, order lifecycles, and delivery states with Prisma ORM and PostgreSQL.',
      'Building cross-platform customer and vendor screens with React Native (Expo) and NestJS.',
    ],
    tags: ['React Native (Expo)', 'NestJS', 'PostgreSQL', 'Prisma'],
    repo: 'https://github.com/ignatiuskenn/Ollie',
    liveUrl: null,
    videoUrl: null,
    accentTone: 'emerald',
    architectureNotes: ['Expo Mobile Client', 'NestJS REST API', 'Prisma + PostgreSQL'],
  },
  {
    id: 'laravel-portfolio',
    index: '06',
    featured: false,
    title: 'Personal Portfolio (Laravel & Docker Edition)',
    shortTitle: 'Apolinario Portfolio v1',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    period: 'Sept 2026',
    status: 'Live',
    role: 'Creator & Full-Stack Developer',
    summary:
      'Responsive developer portfolio built with Laravel, Tailwind CSS, and an integrated Gemini Q&A assistant, containerized with Docker and deployed on Render.',
    challenge:
      'Wanted a fast, editorial personal hub that answered recruiter questions interactively and deployed reproducibly across environments.',
    solution:
      'Built a Blade + Tailwind portfolio with an embedded Gemini Q&A helper, packaged with a multi-stage Dockerfile for Render deployment.',
    points: [
      'Integrated a portfolio-scoped Gemini Q&A assistant for visitors exploring projects and experience.',
      'Containerized the Laravel application with Docker for consistent Render deployment.',
    ],
    tags: ['Laravel', 'Tailwind CSS', 'Docker', 'Render'],
    repo: 'https://github.com/ignatiuskenn/apolinario-portfolio',
    liveUrl: 'https://apolinario-portfolio.onrender.com',
    liveLabel: 'Live Site',
    videoUrl: null,
    accentTone: 'slate',
    architectureNotes: ['Laravel Blade', 'Gemini Q&A', 'Docker on Render'],
  },
];

export const MARQUEE_TECH = [
  'React',
  'Laravel',
  'Three.js',
  'GSAP',
  'JavaScript',
  'PHP',
  'PostgreSQL',
  'MySQL',
  'Tailwind CSS',
  'Next.js',
  'Docker',
  'Flutter',
  'React Native',
  'NestJS',
  'Prisma',
  'ESP32',
  'C / C++',
  'Git & GitHub',
];

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Full-Stack Web Systems',
    stackSummary: 'React · Laravel · PHP · PostgreSQL · MySQL',
    description:
      'End-to-end web applications from relational schema design and transactional REST APIs to responsive frontends and role-protected admin dashboards.',
    deliverables: [
      'Role-based dashboards (Customer, Admin, Driver)',
      'Transactional checkout & row-level stock locking',
      'Automated email notifications & CSV reporting',
    ],
    relatedProject: 'ENVY E-Commerce & Catering Platform',
  },
  {
    index: '02',
    title: 'Interactive 3D & Motion Interfaces',
    stackSummary: 'Three.js · GSAP · ScrollTrigger · Modern CSS',
    description:
      'Purposeful scroll choreography, WebGL spatial scenes, and tactile micro-interactions engineered for 60fps performance and accessibility across desktop and mobile.',
    deliverables: [
      'WebGL scenes with smooth pointer parallax and clean disposal',
      'GSAP timelines, scroll reveals, and hardware-accelerated transitions',
      'Reduced-motion fallbacks and WCAG AA dark/light themes',
    ],
    relatedProject: 'ENVY 3D Garment Rack & This Portfolio',
  },
  {
    index: '03',
    title: 'IoT & Real-Time Hardware Control',
    stackSummary: 'ESP32 · C/C++ (Arduino) · Laravel Reverb',
    description:
      'Bridging microcontrollers with web interfaces through WebSockets for low-latency control, sensor-driven autonomy, and visual feedback.',
    deliverables: [
      'Multi-mode autonomous & manual ESP32 firmware',
      'Live browser controller synced over Laravel Reverb',
      'Sensor integration (ultrasonic, IR, voice, OLED display)',
    ],
    relatedProject: 'Wi-Fi-Controlled Multi-Mode Robotic Car',
  },
  {
    index: '04',
    title: 'Cross-Platform Mobile & Backend APIs',
    stackSummary: 'Flutter · React Native (Expo) · Firebase · NestJS · Prisma',
    description:
      'Mobile applications built for practical campus and community workflows, backed by structured APIs and cloud validation.',
    deliverables: [
      'Geofenced & facial-recognition event check-in flows',
      'Vendor menu management and live order tracking',
      'Type-safe database modeling with Prisma & PostgreSQL',
    ],
    relatedProject: 'ATLAS Capstone & Ollie Delivery App',
  },
];

export const STACK_GROUPS = [
  {
    label: 'Languages & Frameworks',
    exploring: false,
    items: [
      'HTML',
      'CSS',
      'Tailwind CSS',
      'JavaScript',
      'React',
      'Next.js',
      'PHP',
      'Laravel',
      'Laravel Reverb',
      'C/C++ (Arduino)',
      'SQL',
    ],
  },
  {
    label: 'Databases & Tools',
    exploring: false,
    items: [
      'PostgreSQL',
      'MySQL',
      'phpMyAdmin',
      'Docker',
      'Git',
      'GitHub',
      'Node.js (npm)',
      'Arduino IDE',
      'VS Code',
      'Antigravity IDE',
    ],
  },
  {
    label: 'AI & Agentic Dev',
    exploring: false,
    items: ['Antigravity', 'OpenCode', 'Obsidian', 'Claude', 'Gemini', 'ChatGPT'],
  },
  {
    label: 'Currently Exploring',
    exploring: true,
    items: ['React Native (Expo)', 'NestJS', 'Prisma ORM'],
  },
];

export const EXPERIENCES = [
  {
    year: '2026',
    role: 'Full-Stack Web Developer',
    type: 'Independent Project-Based',
    org: 'Local Catering Platform · Southern Leyte',
    summary:
      'Designed and built an end-to-end Laravel ordering and management platform with Customer, Admin, and Driver roles, GCash QR checkout, automated email updates, and CSV sales reporting.',
  },
  {
    year: '2026',
    role: 'Systems & Mobile Developer',
    type: 'Capstone Team Project',
    org: 'ATLAS · SLSU Tomas Oppus',
    summary:
      'Collaborated on a departmental mobile attendance platform using Flutter, Firebase, Cloud Functions, Geofencing, and Facial Recognition to replace paper sign-in sheets.',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science in Information Technology',
  major: 'Major in Programming',
  school: 'Southern Leyte State University, Tomas Oppus Campus',
  address: 'Brgy. San Isidro, Tomas Oppus, Southern Leyte',
  graduation: 'Expected 2027',
  standing: "1.40 GWA · 2x Dean's Lister",
  terms: '2nd Yr 1st Sem & 3rd Yr 1st Sem',
  organization: 'Computer Society (ComSoc)',
};

export const CERTIFICATIONS = [
  {
    id: 'arduino-c',
    title: 'The Arduino Platform and C Programming',
    issuer: 'UC Irvine · Coursera',
    date: 'Apr 2026',
    image: '/images/certifications/arduino-platform-c.png',
  },
  {
    id: 'data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'IBM · Coursera',
    date: 'Apr 2026',
    image: '/images/certifications/intro-data-analytics.png',
  },
  {
    id: 'interfacing-arduino',
    title: 'Interfacing with the Arduino',
    issuer: 'UC Irvine · Coursera',
    date: 'Feb 2026',
    image: '/images/certifications/interfacing-arduino.png',
  },
  {
    id: 'guided-web-dev',
    title: 'Guided Website Development Project',
    issuer: 'Univ. of Washington · Coursera',
    date: 'Feb 2026',
    image: '/images/certifications/guided-website-development.png',
  },
  {
    id: 'business-systems',
    title: 'Analysis for Business Systems',
    issuer: 'Univ. of Minnesota · Coursera',
    date: 'Feb 2026',
    image: '/images/certifications/analysis-for-business-systems.png',
  },
  {
    id: 'intro-web-dev',
    title: 'Introduction to Web Development with HTML, CSS, JavaScript',
    issuer: 'IBM · Coursera',
    date: 'Feb 2026',
    image: '/images/certifications/intro-web-development.png',
  },
];
