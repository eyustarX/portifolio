export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  accent: 'cobalt' | 'violet' | 'cyan';
  items: {
    name: string;
    context: string;
  }[];
}

export interface ProjectArchitectureStep {
  step: string;
  title: string;
  detail: string;
}

export interface FeaturedProject {
  id: 'canopy' | 'didactic-ai' | 'trustnear';
  index: string;
  title: string;
  tagline: string;
  category: string;
  statusLabel: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  architectureFlow: ProjectArchitectureStep[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  badgeColor: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  timeframe: string;
  focus: string;
  description: string;
  highlights: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface CraftLinkCard {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  url?: string;
  linkLabel?: string;
  statusNote?: string;
}

export const aboutFocusAreas = [
  {
    id: 'backend',
    label: 'Backend Architecture',
    tag: 'API & DATA SYSTEMS',
    summary:
      'Designing structured REST APIs, relational and geospatial database schemas, and transactional workflows built for reliability under real-world constraints.',
    stack: ['FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'PostGIS'],
  },
  {
    id: 'ai',
    label: 'Applied AI & Agents',
    tag: 'LLM & RAG PIPELINES',
    summary:
      'Engineering grounded Retrieval-Augmented Generation (RAG) systems, strict Pydantic output guardrails, and task-oriented AI agents that solve concrete problems.',
    stack: ['Python', 'RAG', 'FAISS', 'AI Agents', 'Pydantic', 'Groq LLM'],
  },
  {
    id: 'algorithms',
    label: 'Algorithms & Systems Thinking',
    tag: 'DSA & COMPLEXITY',
    summary:
      'Applying data structures, algorithmic patterns, and time-space complexity discipline to design clean, predictable software and mentor fellow students.',
    stack: ['Python', 'C++', 'Data Structures', 'Algorithms'],
  },
  {
    id: 'product',
    label: 'Full-Stack Product Execution',
    tag: 'END-TO-END DELIVERY',
    summary:
      'Bridging backend logic with responsive, intuitive React interfaces to ship complete, usable software products with startup-minded focus.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
  },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core languages for systems logic, algorithms, and web applications.',
    accent: 'cobalt',
    items: [
      { name: 'Python', context: 'Backend services, AI/RAG pipelines & data processing' },
      { name: 'C++', context: 'Data structures, algorithms & core systems foundations' },
      { name: 'JavaScript', context: 'Interactive web interfaces & Node.js services' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Responsive, accessible user interfaces and modular component systems.',
    accent: 'cyan',
    items: [
      { name: 'React', context: 'Component architecture, dashboards & SPAs' },
      { name: 'HTML', context: 'Semantic document structure & accessibility' },
      { name: 'CSS', context: 'Custom layouts, animations & visual polish' },
      { name: 'Tailwind CSS', context: 'Utility-first design systems & responsive UI' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Clean API boundaries, business logic, and service orchestration.',
    accent: 'violet',
    items: [
      { name: 'Node.js', context: 'Event-driven server runtime & API services' },
      { name: 'Express', context: 'Modular routing, auth & middleware pipelines' },
      { name: 'FastAPI', context: 'Typed async Python APIs & OpenAPI contracts' },
      { name: 'REST APIs', context: 'Structured endpoints, validation & state flows' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Relational integrity, spatial indexing, and structured persistence.',
    accent: 'cobalt',
    items: [
      { name: 'PostgreSQL', context: 'Relational modeling, constraints & transactions' },
      { name: 'SQL', context: 'Analytical queries, joins & schema design' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML',
    description: 'Grounded language model applications and retrieval architectures.',
    accent: 'violet',
    items: [
      { name: 'Python', context: 'Model orchestration & evaluation tooling' },
      { name: 'LLM Applications', context: 'Structured generation & prompt engineering' },
      { name: 'RAG', context: 'Semantic chunking, vector retrieval & grounding' },
      { name: 'AI Agents', context: 'Decomposed reasoning & multi-step workflows' },
      { name: 'Data Processing', context: 'Document parsing, sanitization & vectorization' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Version control, issue tracking, and daily engineering workflow.',
    accent: 'cyan',
    items: [
      { name: 'Git', context: 'Branching workflows & clean commit history' },
      { name: 'GitHub', context: 'Code collaboration, reviews & CI pipelines' },
      { name: 'VS Code', context: 'Primary development & debugging environment' },
      { name: 'Jira', context: 'Sprint planning & collaborative task tracking' },
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'canopy',
    index: '01',
    title: 'Canopy',
    tagline:
      'AI-powered travel platform connecting international travelers with local tourism operators in Ethiopia.',
    category: 'Backend Architecture · Geospatial · Applied AI',
    statusLabel: 'Active Build · Architecture Spotlight',
    role: 'Backend & Full-Stack Architecture (FastAPI, PostgreSQL/PostGIS, Groq LLM integration, Booking Workflows)',
    summary:
      'Canopy bridges the gap between travelers exploring Ethiopia and trusted local tourism operators—combining natural-language itinerary planning with location-aware discovery and conflict-free booking workflows.',
    problem:
      'International visitors often struggle to discover trustworthy local tour operators, organize multi-day itineraries, and coordinate reservations—while local operators lack streamlined digital channels to reach travelers.',
    solution:
      'A full-stack travel platform where travelers input trip duration and interests to receive Groq LLM-generated itineraries, browse verified local operators backed by PostGIS spatial data, and lock experiences via timed temporary reservation holds that prevent double-booking during checkout.',
    highlights: [
      'AI itinerary generation powered by Groq LLM tailored to trip duration, history, nature, and cultural preferences.',
      'Timed temporary reservation hold mechanism preventing multiple travelers from claiming the same slot concurrently.',
      'Geospatial operator and destination modeling built with PostgreSQL, PostGIS, and SQLAlchemy.',
      'End-to-end RESTful workflows covering discovery, reservation states, and payment status tracking.',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Traveler Preferences',
        detail: 'Captures destination, duration, cultural/nature interests, and trip requirements.',
      },
      {
        step: '02',
        title: 'Groq LLM Itinerary',
        detail: 'Synthesizes structured personalized day-by-day travel recommendations.',
      },
      {
        step: '03',
        title: 'Local Operator Discovery',
        detail: 'Matches curated experiences and operators via PostgreSQL + PostGIS queries.',
      },
      {
        step: '04',
        title: 'Slot-Locked Booking',
        detail: 'Places a temporary timed hold to prevent race-condition double bookings.',
      },
      {
        step: '05',
        title: 'Payment & Confirmation',
        detail: 'Tracks payment status transitions and finalizes booking records cleanly.',
      },
    ],
    technologies: ['FastAPI', 'React', 'SQLAlchemy', 'PostgreSQL', 'PostGIS', 'Groq LLM'],
    badgeColor: 'text-cobalt-400 border-cobalt-400/25 bg-cobalt-500/10',
  },
  {
    id: 'didactic-ai',
    index: '02',
    title: 'Didactic AI',
    tagline:
      'AI-powered educational assistant transforming lecture materials into structured learning resources, rubrics, and automated grading.',
    category: 'Applied AI · RAG · FastAPI · Evaluation',
    statusLabel: 'Live & Open Source',
    role: 'Creator & Full-Stack AI Engineer',
    summary:
      'An open-source AI assistant built for educators to ingest course materials, synthesize learning objectives and normalized grading rubrics, evaluate student answers with verbatim evidence citations, and surface cohort learning insights.',
    problem:
      'Preparing balanced assessments and grading open-ended student submissions consistently against lecture material is time-consuming and prone to rubric drift.',
    solution:
      'A FastAPI + React evaluation studio combining PDF/PPTX/DOCX ingestion, Retrieval-Augmented Generation (RAG), specialized AI agents for learning objectives and rubrics, strict Pydantic schema validation, and automated grading and feedback workflows.',
    highlights: [
      'Implemented Retrieval-Augmented Generation (RAG) to provide context-aware responses grounded in lecture materials.',
      'Developed specialized AI agents for generating learning objectives and normalized 100%-weighted assessment rubrics.',
      'Designed decomposed automated grading and remediation feedback workflows with verbatim evidence citations.',
      'Built backend services, PostgreSQL persistence, 118 automated pytest tests, and Prometheus /metrics observability.',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Lecture Ingestion',
        detail: 'Extracts and semantically chunks PDF, PPTX, and DOCX course materials.',
      },
      {
        step: '02',
        title: 'RAG Vector Retrieval',
        detail: 'Grounds prompts in relevant lecture chunks via vector indexing and embeddings.',
      },
      {
        step: '03',
        title: 'Objectives & Rubrics',
        detail: 'Generates Bloom-aligned questions, learning objectives, and normalized rubrics.',
      },
      {
        step: '04',
        title: 'Decomposed Grading Agent',
        detail: 'Scores submissions per criterion under strict Pydantic validation with citations.',
      },
      {
        step: '05',
        title: 'Feedback & Gradebook',
        detail: 'Delivers targeted remediation feedback and cohort misconception analytics.',
      },
    ],
    technologies: ['Python', 'FastAPI', 'AI Agents', 'RAG', 'FAISS', 'Pydantic', 'React'],
    githubUrl: 'https://github.com/eyustarX/didactic-ai',
    liveUrl: 'https://didactic-ai-tau.vercel.app',
    badgeColor: 'text-violet-400 border-violet-400/25 bg-violet-500/10',
  },
  {
    id: 'trustnear',
    index: '03',
    title: 'TrustNear',
    tagline:
      'Location-based proximity business discovery platform with a dedicated Business Owner dashboard and verified governance.',
    category: 'Full-Stack Web · Dashboards · Team Project (08/2026)',
    statusLabel: 'Live Group Project',
    role: 'Business Owner Web Developer — Owner Module, Dashboard & Profile Pages',
    summary:
      'TrustNear connects consumers with verified nearby businesses through PostGIS proximity search, transparent reviews, structured ownership claims, and dedicated web portals for business owners and platform administrators.',
    problem:
      'Local business discovery frequently suffers from inaccurate schedules, unverified listings, and fake reviews that erode user trust.',
    solution:
      'Collaborated within a 5-person engineering team in a shared monorepo to build the Business Owner module (`apps/web-app/src/owner`) with React, Vite, and Tailwind CSS—connecting Owner Dashboard and profile management directly to the shared PostgreSQL/Prisma backend.',
    highlights: [
      'Built the Business Owner module enabling owners to manage their business profiles, hours, and contact information.',
      'Developed the Owner Dashboard and profile pages integrated with the shared Express, Prisma, and PostgreSQL backend.',
      'Implemented workflows for owner verification claims, review responses, listing analytics, and promotional visibility.',
      'Collaborated with a 5-person team in a shared monorepo to align API contracts and maintain consistent data flow.',
    ],
    architectureFlow: [
      {
        step: '01',
        title: 'Auth & Role Portal',
        detail: 'Shared login/registration routing owners cleanly into their dedicated workspace.',
      },
      {
        step: '02',
        title: 'Owner Dashboard',
        detail: 'Surfaces visits, review metrics, and listing health in a responsive React UI.',
      },
      {
        step: '03',
        title: 'Profile & Claims',
        detail: 'Manages business details and submits verification documents for claim approval.',
      },
      {
        step: '04',
        title: 'Monorepo Integration',
        detail: 'Connects cleanly to shared Express, Prisma, and PostgreSQL/PostGIS services.',
      },
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'PostgreSQL', 'Prisma'],
    githubUrl: 'https://github.com/TrustNear-Group-Project/Trust-Near',
    liveUrl: 'https://trust-near-eight.vercel.app',
    badgeColor: 'text-emerald-400 border-emerald-400/25 bg-emerald-500/10',
  },
];

export const experienceTimeline: ExperienceItem[] = [
  {
    id: 'tech-lead-tracking',
    organization: 'Engineering & Mentorship Operations',
    role: 'Technical Lead — Attendance & Project-Progress System',
    timeframe: 'Technical Leadership',
    focus: 'Team Lead & Systems',
    description:
      'Leading and coordinating mentors while architecting and building a student attendance and project-progress tracking system to keep cohorts organized and accountable.',
    highlights: [
      'Managing mentor workflows, technical alignment, and milestone visibility across student groups.',
      'Designing structured tracking workflows for student attendance and project deliverables.',
    ],
  },
  {
    id: 'ai-robotics-club',
    organization: 'AI and Robotics Innovation Club (AASTU)',
    role: 'Python Instructor & Mentor',
    timeframe: 'Selected December 2026',
    focus: 'Teaching & Curriculum',
    description:
      'Selected as a Python Instructor/Mentor in December 2026, teaching Python programming fundamentals to first- and second-year university students.',
    highlights: [
      'Breaking down core Python concepts into accessible, hands-on sessions for incoming students.',
      'Mentoring first- and second-year learners on debugging habits, clean syntax, and problem decomposition.',
    ],
  },
  {
    id: 'gdg-aastu',
    organization: 'GDG AASTU (Google Developer Group on Campus)',
    role: 'Core Team Member',
    timeframe: 'Campus Developer Community',
    focus: 'Community & Engineering',
    description:
      'Contributing as a Core Team Member to campus developer initiatives, peer learning sessions, and collaborative engineering culture at AASTU.',
    highlights: [
      'Helping organize technical workshops and community-driven software learning sessions.',
      'Connecting students around practical web, backend, and AI development workflows.',
    ],
  },
  {
    id: 'insa-summer-camp',
    organization: 'INSA Summer Camp',
    role: 'DSA Peer Mentor — Volunteer',
    timeframe: 'July 2026 – August 2026',
    focus: 'Peer Mentorship',
    description:
      'Volunteered alongside a fellow student to support 75+ high school and university students with little or no prior Data Structures & Algorithms background.',
    highlights: [
      'Taught Python, sorting, two pointers, sliding window, stacks/queues, time complexity, and prefix sums.',
      'Provided dedicated after-class mentorship to help students keep pace and build confidence.',
    ],
  },
  {
    id: 'a2sv',
    organization: 'Africa to Silicon Valley (A2SV)',
    role: 'Data Structures & Algorithms Training Program',
    timeframe: 'April 2025 – September 2025',
    focus: 'Algorithmic Foundations',
    description:
      'Completed intensive DSA training featuring daily technical lectures and structured problem-solving sessions across core computer science foundations.',
    highlights: [
      'Covered Python, arrays, trees, graphs, sorting, searching, dynamic programming, and greedy algorithms.',
      'Documented clean algorithmic solutions in a public Python repository for continuous reference.',
    ],
    link: {
      label: 'View A2SV Solutions Repo',
      url: 'https://github.com/eyustarX/A2SV_Solved_Questions',
    },
  },
];

export const craftLinks: CraftLinkCard[] = [
  {
    id: 'github-profile',
    name: 'GitHub Engineering Archive',
    subtitle: 'github.com/eyustarX',
    description:
      'Full-stack systems, FastAPI backends, React dashboards, and open-source educational tools built across personal and team repositories.',
    url: 'https://github.com/eyustarX',
    linkLabel: 'Explore Repositories',
  },
  {
    id: 'a2sv-github',
    name: 'A2SV DSA Solutions',
    subtitle: 'github.com/eyustarX/A2SV_Solved_Questions',
    description:
      'Structured Python implementations covering trees, graphs, dynamic programming, sliding window, and greedy algorithms from A2SV training.',
    url: 'https://github.com/eyustarX/A2SV_Solved_Questions',
    linkLabel: 'Browse DSA Archive',
  },
  {
    id: 'applied-ai-rag',
    name: 'Applied AI & RAG Architecture',
    subtitle: 'github.com/eyustarX/didactic-ai',
    description:
      'Production-minded RAG pipelines, strict Pydantic validation, and decomposed AI agent workflows built with Python and FastAPI.',
    url: 'https://github.com/eyustarX/didactic-ai',
    linkLabel: 'Inspect AI Architecture',
  },
  {
    id: 'aastu-academics',
    name: 'AASTU BSc Software Engineering',
    subtitle: '10/2024 – 07/2029 · CGPA 3.91 / 4.0',
    description:
      'Coursework in Software Engineering & Computing, Discrete Mathematics, Probability & Statistics, Database Design & Management, and Networking.',
    statusNote: 'CGPA 3.91 / 4.0',
  },
];
