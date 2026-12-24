/**
 * Single source of truth for the portfolio's content.
 *
 * Every section renders from this file, so updating a role, a project, or a
 * link happens in exactly one place. Keep it free of JSX and styling — it is
 * plain data that server components read at build time.
 */

export const SITE_URL = "https://mohammad-mirzaie.ir";

export const PROFILE = {
  name: "Mohammad Mirzaie",
  role: "Backend & Full-Stack Engineer",
  location: "Tehran, Iran",
  timezone: "Asia/Tehran",
  yearsOfExperience: "5+",
  email: "mohammad.mirzaie.ghei@gmail.com",
  availability: "Open to backend & full-stack roles — remote or on-site",
} as const;

export type Channel = {
  label: string;
  handle: string;
  href: string;
};

export const CHANNELS = {
  github: {
    label: "GitHub",
    handle: "mohammad-mirzaie-gh",
    href: "https://github.com/mohammad-mirzaie-gh",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "in/mohammad-mirzaie",
    href: "https://www.linkedin.com/in/mohammad-mirzaie/",
  },
  telegram: {
    label: "Telegram",
    handle: "@mohammad_mirzaie_ghei",
    href: "https://t.me/mohammad_mirzaie_ghei",
  },
  npm: {
    label: "npm",
    handle: "~mohammad_mirzaie",
    href: "https://www.npmjs.com/~mohammad_mirzaie",
  },
} satisfies Record<string, Channel>;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const SECTIONS = [
  { id: "about", index: "01", label: "About" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "work", index: "03", label: "Work" },
  { id: "open-source", index: "04", label: "Open Source" },
  { id: "security", index: "05", label: "Security" },
  { id: "contact", index: "06", label: "Contact" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const FACTS = [
  { label: "Based in", value: "Tehran, Iran · UTC+3:30" },
  {
    label: "Education",
    value: "B.Sc. Biomedical Engineering — Islamic Azad University, Central Tehran Branch (2023 — present)",
  },
  { label: "Languages", value: "Persian (native) · English (upper-intermediate)" },
  { label: "Work mode", value: "Remote, hybrid or on-site" },
];

export type ToolkitRow = { label: string; items: string[] };

export const TOOLKIT: ToolkitRow[] = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "Bash", "HTML", "CSS"],
  },
  {
    label: "Backend",
    items: ["NestJS", "Node.js", "Express", "Fastify", "REST", "GraphQL", "gRPC", "WebSocket", "Socket.IO"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQLite", "Redis", "Prisma", "Sequelize"],
  },
  {
    label: "Queues & jobs",
    items: ["RabbitMQ", "BullMQ", "Background workers", "Scheduled jobs"],
  },
  {
    label: "Infra & ops",
    items: ["Docker", "Docker Compose", "Nginx", "Linux (LPIC-1 level)", "Git", "GitHub", "GitLab"],
  },
  {
    label: "Security",
    items: ["OWASP Top 10", "JWT & session auth", "RBAC", "CVE / CVSS triage", "TCP/IP & networking"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "Zustand", "React Query", "Tailwind CSS", "MUI", "Leaflet"],
  },
  {
    label: "Testing",
    items: ["Jest", "Vitest", "Unit", "Integration", "E2E"],
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Role = {
  title: string;
  company: string;
  companyNote?: string;
  location: string;
  start: string;
  end: string;
  duration: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const EXPERIENCE: Role[] = [
  {
    title: "Senior Full-Stack Engineer",
    company: "Yara",
    companyNote: "Yara Intelligent Cybersecurity Solutions",
    location: "Tehran, Iran · On-site",
    start: "Aug 2026",
    end: "Present",
    duration: "5 mos",
    summary:
      "Full-stack development at Yara, a cybersecurity company that builds its own software, including the Lamassu platform, alongside security engineering services and network hardware. I work across the front end, the back end and DevOps, and I also built the company website.",
    highlights: ["Front-end development.", "Back-end web development.", "DevOps."],
    stack: ["Front-end development", "Back-end development", "DevOps"],
    links: [
      { label: "yarasec.com", href: "https://yarasec.com" },
      { label: "yarasec.ir", href: "https://yarasec.ir" },
    ],
  },
  {
    title: "Backend Developer",
    company: "Zinder",
    location: "Remote · United States",
    start: "Nov 2025",
    end: "Aug 2026",
    duration: "9 mos",
    summary:
      "Backend for Zinder Service — a vehicle-services marketplace that connects customers with automotive service providers.",
    highlights: [
      "Designed and built the NestJS service layer: authentication, user and provider management, service workflows and order processing.",
      "Modelled relational data in PostgreSQL through Prisma, kept flexible document data in MongoDB, and used Redis for caching and short-lived state.",
      "Shipped RESTful APIs with request validation, role-based access and consistent error contracts that the client teams could build against.",
      "Containerised the services with Docker and supported the system from development through production deployment.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "MongoDB", "Docker"],
  },
  {
    title: "Full-Stack Developer",
    company: "Sharif Dynamic",
    companyNote: "Vira Sanat Pouya Sharif",
    location: "Tehran, Iran",
    start: "Feb 2025",
    end: "Nov 2025",
    duration: "9 mos",
    summary:
      "Owned core product features end to end, pairing a Node.js / Express backend with React front-ends.",
    highlights: [
      "Built an interactive geospatial mapping system with Leaflet that renders complex, location-based data while staying responsive.",
      "Developed APIs and features across the stack with Node.js, Express and React.",
      "Brought DevOps practice from freelance work into the team — containerised services with Docker and routed traffic through Nginx.",
    ],
    stack: ["Node.js", "Express", "React", "Leaflet", "Docker", "Nginx"],
  },
  {
    title: "React Instructor",
    company: "NahalIT",
    location: "Tehran, Iran",
    start: "Jun 2024",
    end: "Dec 2024",
    duration: "6 mos",
    summary:
      "Taught React from first component to production patterns and mentored interns through real projects.",
    highlights: [
      "Covered components, hooks, state management, data fetching and project structure through hands-on exercises.",
      "Reviewed student code and turned common mistakes into short, focused lessons — which sharpened my own fundamentals.",
    ],
    stack: ["React", "JavaScript", "Redux Toolkit"],
  },
  {
    title: "Front-End Developer",
    company: "Smart Land Optimizers",
    location: "Tehran, Iran",
    start: "Jun 2023",
    end: "Dec 2024",
    duration: "1 yr 6 mos",
    summary:
      "Took over a buggy e-commerce store and grew it into a multi-vendor marketplace built on Dokan.",
    highlights: [
      "Fixed long-standing defects across checkout, catalog and account flows, and rebuilt weak parts of the interface.",
      "Led the move from a single-seller shop to a multi-vendor platform where independent sellers list and manage their own products.",
      "Restructured state management with React and Redux Toolkit and tightened API integrations.",
    ],
    stack: ["React", "Redux Toolkit", "REST APIs", "Dokan"],
  },
  {
    title: "Freelance Engineer",
    company: "Independent",
    location: "Remote",
    start: "2022",
    end: "2023",
    duration: "",
    summary:
      "Where it started: specialised freelance projects with a strong DevOps focus.",
    highlights: [
      "Set up and maintained Linux servers, containerised applications with Docker and configured Nginx for client projects.",
      "Learned to own a system after launch — monitoring, patching and keeping it running — not just shipping it.",
    ],
    stack: ["Linux", "Docker", "Nginx", "Node.js"],
  },
];

/* ------------------------------------------------------------------ */
/* Selected work                                                       */
/* ------------------------------------------------------------------ */

export type ProjectSlug =
  | "yara-security"
  | "autosphere-dealer"
  | "gamevault"
  | "autosphere"
  | "userium"
  | "misaghi-coffee"
  | "regal-text-editor";

export type Project = {
  slug: ProjectSlug;
  title: string;
  category: string;
  description: string;
  href: string;
  tags: string[];
  wide?: boolean;
  /** the same site on a second domain */
  mirror?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "yara-security",
    title: "Yara Security",
    category: "Company website",
    description:
      "The website I built for Yara Intelligent Cybersecurity Solutions, in Persian and English: security services, the Lamassu platform and a network hardware catalog.",
    href: "https://yarasec.com",
    mirror: "https://yarasec.ir",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    wide: true,
  },
  {
    slug: "autosphere-dealer",
    title: "AutoSphere Dealer",
    category: "Full-stack platform",
    description:
      "Dealership management platform with authenticated dashboards, Prisma-backed data and real-time analytics — inventory, leads and sales tracked from one command center.",
    href: "https://auto-sphere-dealer.vercel.app/",
    tags: ["Next.js 16", "Prisma", "NextAuth", "Recharts", "Zod"],
    wide: true,
  },
  {
    slug: "gamevault",
    title: "GameVault",
    category: "Gaming marketplace",
    description:
      "Gaming storefront with live deals, category browsing and a shadcn/ui component system driven by Zustand state and Zod-validated forms.",
    href: "https://game-vault-fawn-nine.vercel.app/",
    tags: ["Next.js", "TypeScript", "Zustand", "Zod"],
  },
  {
    slug: "autosphere",
    title: "AutoSphere",
    category: "Automotive marketplace",
    description:
      "Discovery-first car marketplace — brand and price filtering, animated listings and an accessible UI built on Radix primitives.",
    href: "https://auto-sphere-gamma.vercel.app/",
    tags: ["Next.js 16", "React 19", "Radix UI"],
  },
  {
    slug: "userium",
    title: "Userium",
    category: "Project management",
    description:
      "Task and project workspace with velocity charts, status breakdowns, data analysis and role-based user management.",
    href: "https://userium.vercel.app/",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "misaghi-coffee",
    title: "Misaghi Coffee House",
    category: "Landing page",
    description:
      "Persian RTL landing page for a specialty coffee roastery — editorial hero, menu sections and a custom responsive layout.",
    href: "https://coffee-landing-sand.vercel.app/",
    tags: ["React", "Vite", "TypeScript", "RTL"],
  },
  {
    slug: "regal-text-editor",
    title: "Regal Text Editor",
    category: "Docs & product site",
    description:
      "Documentation and product site for my open-source editor ecosystem — a live playground, architecture docs and every plugin package in one place.",
    href: "https://regal-text-editor.vercel.app/",
    tags: ["Next.js", "TypeScript", "Plugin architecture"],
    wide: true,
  },
];

/* ------------------------------------------------------------------ */
/* Open source                                                         */
/* ------------------------------------------------------------------ */

export const REGAL = {
  name: "Regal Text Editor",
  scope: "@regal-text-editor",
  version: "0.2.0",
  description:
    "A modular rich-text editor built from scratch: a headless core, React bindings, and features that ship as independently installable plugins — install only what your editor needs.",
  install: "npm install @regal-text-editor/react",
  npmUrl: "https://www.npmjs.com/org/regal-text-editor",
  docsUrl: "https://regal-text-editor.vercel.app/",
  packages: [
    { name: "core", note: "headless engine" },
    { name: "browser", note: "DOM bindings" },
    { name: "react", note: "<RichTextEditor />, hooks" },
    { name: "ui", note: "toolbar & menus" },
    { name: "plugin-basic-blocks", note: "" },
    { name: "plugin-basic-marks", note: "" },
    { name: "plugin-code-block", note: "" },
    { name: "plugin-history", note: "" },
    { name: "plugin-image", note: "" },
    { name: "plugin-link", note: "" },
    { name: "plugin-lists", note: "" },
    { name: "plugin-table", note: "" },
  ],
};

export const SMSIR = {
  name: "nestjs-smsir",
  version: "2.0.0",
  description:
    "A NestJS dynamic module for the SMS.ir REST API — forRoot / forRootAsync configuration, full dependency injection, typed errors and zero runtime dependencies (native fetch).",
  install: "npm install nestjs-smsir",
  npmUrl: "https://www.npmjs.com/package/nestjs-smsir",
  githubUrl: "https://github.com/mohammad-mirzaie-gh/nestjs-smsir",
};

/* ------------------------------------------------------------------ */
/* Security track                                                      */
/* ------------------------------------------------------------------ */

export type SecurityModule = {
  code: string;
  title: string;
  status: string;
  state: "done" | "active";
  summary: string;
  topics: string[];
};

export const SECURITY: SecurityModule[] = [
  {
    code: "SEC-01",
    title: "Networking",
    status: "Network+ curriculum",
    state: "done",
    summary:
      "How traffic actually moves — the layer most backend developers treat as magic.",
    topics: ["OSI & TCP/IP", "Subnetting / CIDR", "Routing & switching", "VLANs", "DNS & DHCP", "Troubleshooting"],
  },
  {
    code: "SEC-02",
    title: "Linux",
    status: "LPIC-1 level",
    state: "done",
    summary:
      "Comfortable administering the machines my code runs on, from the shell up.",
    topics: ["Shell & scripting", "Filesystem & permissions", "Processes & systemd", "Users & groups", "Package management", "Logs"],
  },
  {
    code: "SEC-03",
    title: "Vulnerability research",
    status: "Ongoing practice",
    state: "active",
    summary:
      "Reading advisories, reproducing issues and judging real-world impact before patching.",
    topics: ["CVE advisories", "CVSS scoring", "Dependency auditing", "Patch prioritisation"],
  },
  {
    code: "SEC-04",
    title: "Application security",
    status: "Applied in production",
    state: "active",
    summary:
      "Secure-by-default habits I bring to every API I design.",
    topics: ["OWASP Top 10", "Auth & session design", "RBAC", "Input validation", "Rate limiting", "Secrets handling"],
  },
];

/* ------------------------------------------------------------------ */
/* Certificates (dates and number as printed on the paper certificate) */
/* ------------------------------------------------------------------ */

export const CERTIFICATES = [
  {
    title: "Web Design Specialist",
    course: "Web Design Pack · front-end development",
    issuer: "Tehran Institute of Technology (MFT)",
    issued: "August 2022",
    period: "February – July 2022",
    hours: "150 hours",
    score: "90 / 100",
    id: "1466095",
    // the page also accepts a nationalcode parameter: left out on purpose, this site is public
    verifyUrl: "https://mftplus.ir/verifycertificate?code=1466095",
    verifyLabel: "mftplus.ir",
  },
];
