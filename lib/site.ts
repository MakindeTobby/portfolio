// DRAFT copy. Anything marked TODO needs your real details.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tobimakinde.com";

export const site = {
  name: "Tobi Makinde",
  initials: "TM",
  fullName: "Oluwatobi Makinde",
  role: "Full-Stack Software Engineer",
  tagline: "Full-stack engineer building web, mobile and AI-powered products.",
  summary:
    "4+ years shipping production apps with TypeScript, React, Next.js, NestJS and React Native, including a multi-tenant workforce platform and an AI contract-analysis product.",
  cv: "/Tobi_Makinde_C.pdf", // file lives in /public
  location: "Lagos, Nigeria",
  tz: "WAT, UTC+1",
  email: "makinde.tobiloba@gmail.com",
  portrait: "/portrait.jpg",
  heroImage: "", // TODO: a transparent PNG of your hero illustration, e.g. "/hero.png" (file in /public)
  status: "Open to full-stack roles, remote or Lagos-based",
  links: [
    { label: "X @Oluwatobistack", href: "https://x.com/Oluwatobistack" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/makinde-tobi/" },
    { label: "GitHub", href: "https://github.com/MakindeTobby" },
    { label: "WhatsApp", href: "https://wa.me/2348106067323" },
  ],
};

export const stops = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "play", label: "Detour" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const stack = [
  "Next.js 15",
  "TypeScript",
  "React",
  "React Native",
  "Expo",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "pgvector",
  "Supabase",
  "Firebase",
  "Paystack",
  "Stripe",
];

export const services = [
  {
    title: "Web software",
    note: "Web apps and backends built around how your business actually runs.",
  },
  {
    title: "Mobile",
    note: "iOS and Android apps your customers and team use every day.",
  },
  {
    title: "Automation & AI",
    note: "Cut repetitive work and add AI features that solve a real need.",
  },
  {
    title: "Integrations",
    note: "Connect your tools, services and data so your systems work together.",
  },
];

export const packages = [
  {
    name: "Web MVP",
    fare: "Fixed scope, quote in 48h",
    tone: "bg-surface",
    before: "An idea, or a design with no working product.",
    after: "A live web app with login, database and payments.",
    includes: [
      "Scoped plan in writing",
      "Next.js, Supabase, Paystack or Stripe",
      "Deployed, with docs",
    ],
  },
  {
    name: "Mobile app",
    fare: "Fixed scope, quote in 48h",
    tone: "bg-butter",
    before: "A web product and no app.",
    after: "An iOS and Android app, built once with Expo, on your backend.",
    includes: [
      "Expo and React Native",
      "Store build and submission help",
      "Push notifications",
    ],
  },
  {
    name: "Automation & AI",
    fare: "Fixed scope, quote in 48h",
    tone: "bg-mint",
    before: "Manual work and copy-pasting between tools.",
    after: "Workflows and AI features wired into your tools, with logs.",
    includes: [
      "Process mapped first",
      "Integrations and background jobs",
      "Monitoring and handover notes",
    ],
  },
];

export const projects = [
  {
    name: "Counselr",
    tagline: "AI contract analysis, built end to end. Live in beta.",
    role: "Full-stack developer",
    stack: ["Next.js", "TypeScript", "pgvector", "RAG", "OpenRouter"],
    tone: "bg-butter",
    fit: "contain",
    points: [
      "Reads NDAs, service agreements and employment contracts, flags risky clauses and suggests rewrites",
      "RAG pipeline with chunking, embeddings and pgvector retrieval for context-aware document chat",
      "Mistral OCR fallback for scanned files, plus multi-tenant orgs, role-based access and background jobs",
    ],
    result: "Average analysis time: about 20 seconds.",
    // url: "https://counselr.io",
    url: "https://counselr2.vercel.app/",
    image: "/projects/counselr-homepage.png",
  },
  {
    name: "Workforce Management Platform",
    tagline:
      "Multi-tenant platform for payroll, timesheets, documents and ticketing, with a React Native field app.",
    role: "Technical team lead, frontend",
    stack: ["React", "TypeScript", "React Native", "Node.js", "Firebase"],
    tone: "bg-mint",
    fit: "cover",
    points: [
      "Used by 2 organisations and 100+ staff, with role-based interfaces for admins, coordinators and support workers",
      "Geofenced clock-in so staff can only check in near their visit location",
      "Shift push notifications, and the app released to Google Play and the Apple App Store",
    ],
    result: "Built at Promax IT Solutions, Oct 2022 to Feb 2026.",

    url: "https://app.promaxcare.com.au",
    image: "/projects/promax-updated.png",
  },
  {
    name: "SwiftBite",
    tagline:
      "Food delivery for Ibadan, with a restaurant dashboard and a customer app.",
    role: "Web and mobile developer",
    stack: ["React Native", "Expo"],
    tone: "bg-lilac",
    fit: "contain",
    points: [
      "Restaurant dashboard for orders, menu and sales",
      "Customer app with menus, categories and prices in naira",
    ],
    result: "",
    url: "",
    image: "/projects/swiftbite.webp",
  },
  {
    name: "Maxi Care Plus",
    tagline: "A website for an NDIS care and support provider.",
    role: "Web developer",
    stack: ["Next.js"],
    tone: "bg-pink",
    fit: "contain",
    points: [
      "Website for a registered NDIS provider in Canberra",
      "Clear paths to refer someone, find support or get in touch",
    ],
    result: "",
    url: "https://maxicareplus.com.au",
    image: "/projects/maxicare.webp",
  },
  {
    name: "Shemewé Collective",
    tagline: "A website and blog for a workplace wellbeing consultancy.",
    role: "Freelance web developer",
    stack: ["Next.js", "Supabase", "Resend"],
    tone: "bg-mint",
    fit: "contain",
    points: [
      "DOCX-to-JSON ingestion and slug-based routing, so articles publish without developer help",
      "Newsletter signups and email delivery; traffic and signups grew alongside the client's marketing",
    ],
    result: "",
    url: "https://shemewe.com.au",
    image: "/projects/shemewe.webp",
  },
]; // TODO: add a Counselr screenshot and a Workforce Platform screenshot (in /public/projects) if you are allowed to show them.

export const experience = [
  {
    role: "Independent Product Developer",
    org: "Shutterport (MVP in development)",
    when: "Jul 2026 – Present",
    points: [
      "Building a platform for photography studios to organise galleries and deliver photos to clients (NestJS, PostgreSQL, Drizzle ORM, Next.js).",
      "Designing workflows for gallery management, collaboration, client access and controlled downloads, with Cloudinary for image delivery.",
    ],
  },
  {
    role: "Technical Partner (Freelance)",
    org: "Shemewé Collective",
    when: "Mar 2026 – Jun 2026",
    points: [
      "Built the website and blog for an international consulting client with Next.js and Supabase, including a DOCX-to-JSON publishing workflow.",
      "Managed twice-monthly article publishing; site traffic and newsletter signups grew alongside the client's marketing.",
      "Set up Microsoft 365 Business and provided ongoing technical support.",
    ],
  },
  {
    role: "Technical Team Lead",
    org: "Promax IT Solutions (Remote, Australia)",
    when: "Oct 2022 – Feb 2026",
    points: [
      "Led frontend engineering for a multi-tenant workforce platform used by 2 organisations and 100+ staff: payroll, timesheets, documents and ticketing.",
      "Automated manual payroll and timesheet processes, and added AI-assisted support for non-trivial complaints, which reduced support tickets.",
      "Built the React Native field app and released it to Google Play and the Apple App Store, with geofenced clock-in and shift push notifications.",
      "Mentored 5+ developers, including interns and bootcamp graduates.",
    ],
  },
  {
    role: "Lead Software Engineer (part-time, concurrent)",
    org: "Greall Technologies",
    when: "Dec 2024 – Dec 2025",
    points: [
      "Built the frontend for Greall Socials, a social media growth platform, and a React Native auction app with real-time countdown timers.",
      "Built the company website in Next.js with a focus on performance and SEO.",
      "Set up Azure DevOps CI/CD, cutting deployments from 30–40 minutes of manual cPanel uploads to live in under 2 minutes.",
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript (ES6+)", "TypeScript", "SQL"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "React Query", "Tailwind CSS"],
  },
  {
    group: "Backend",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "REST APIs",
      "Supabase Auth",
      "RBAC",
    ],
  },
  {
    group: "Mobile",
    items: [
      "React Native",
      "Expo",
      "Firebase",
      "Push notifications",
      "Geofencing",
    ],
  },
  {
    group: "AI & Data",
    items: [
      "RAG",
      "Vector embeddings",
      "Semantic search",
      "OpenAI API",
      "Mistral OCR",
      "pgvector",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "Supabase", "Drizzle ORM"],
  },
  {
    group: "Tools & Testing",
    items: [
      "Jest",
      "Vitest",
      "Azure DevOps",
      "CI/CD",
      "Trigger.dev",
      "Resend",
      "Vercel",
      "Git",
    ],
  },
];

export const education = [
  {
    title: "Diploma, Software Engineering",
    org: "SQI College of ICT",
    when: "2021",
  },
  {
    title: "HNG11 Internship: Finalist, Mobile Development",
    org: "About 50 finalists from 500–800 participants",
    when: "2024",
  },
];

export const steps = [
  {
    title: "You send a brief",
    text: "Tell me what the product should do. A short call is optional.",
  },
  {
    title: "I quote a fixed price",
    text: "Scope, price and timeline in writing before any work starts.",
  },
  {
    title: "I build in milestones",
    text: "You see working builds along the way, so nothing is a surprise.",
  },
  {
    title: "I hand it over",
    text: "You get the code, the docs and a walkthrough.",
  },
];

export const checklist = [
  "Scope and price agreed in writing",
  "Tested on real devices and browsers",
  "Errors and edge cases handled",
  "Environment setup and docs handed over",
  "You own the source code on final payment",
];

export const intents = [
  { label: "I have an idea", pkg: 0 },
  { label: "I need an app", pkg: 1 },
  { label: "My work is too manual", pkg: 2 },
  { label: "Not sure yet", pkg: -1 },
];

export const testimonials = [
  {
    quote:
      "I have worked with Tobi since 2023. He built two websites for me and provided me with additional digital systems support. I have always found Tobi to be honest, courteous and attentive to his work and have continued to work with him because of his commitment to quality work. Tobi’s communication skills and capacity for cross cultural working relationships set him apart from many of his peers. He is a valued colleague in my network.",
    name: "Toni Hanna",
    initials: "TH",
    role: "Group Facilitator, Trainer, Practitioner & Consultant",
    relation: "Client",
    date: "October 2026",
  },
  {
    quote:
      "I highly recommend Oluwatobi Makinde as a Frontend & Mobile Developer. With expertise in React.js, Next.js, and Expo React Native, Oluwatobi excels at building fast, scalable digital products for startups. His technical skill and product-driven mindset make him a great asset to any team.",
    name: "Taye Abolarin",
    initials: "TA",
    role: "Product Designer",
    relation: "Teammate",
    date: "May 2025",
  },
];
