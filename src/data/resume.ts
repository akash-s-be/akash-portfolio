export interface MarqueeTechItem {
  name: string;
  tag: string;
  category: "frontend" | "state" | "mobile" | "quality" | "workflow";
}

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  accent: "cyan" | "violet" | "emerald" | "amber" | "blue" | "rose";
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  domain: string;
  platform: string;
  accent: "cyan" | "emerald" | "violet";
  summary: string;
  impactMetric: string;
  impactLabel: string;
  tech: string[];
  highlights: string[];
  architectureNotes: {
    label: string;
    value: string;
  }[];
}

export interface QualityStage {
  step: number;
  name: string;
  tool: string;
  description: string;
}

export interface AwardItem {
  title: string;
  badge: string;
  description: string;
}

export const RESUME = {
  profile: {
    name: "Akash S",
    role: "Frontend Developer",
    headlineRoles: [
      "React.js",
      "Next.js",
      "React Native",
      "TypeScript",
    ],
    experienceYears: "3.5+",
    email: "s.akash.be@gmail.com",
    phone: "+91 7339442964",
    phoneHref: "tel:+917339442964",
    linkedinUrl: "https://www.linkedin.com/in/s-akash-be",
    linkedinDisplay: "linkedin.com/in/s-akash-be",
    location: "Pollachi, Coimbatore, Tamil Nadu, India",
    summary: [
      "Frontend Developer with 3.5+ years of experience building scalable web and mobile applications using React.js, Next.js, React Native, TypeScript and JavaScript. Skilled in building applications from scratch, reusable component architecture, and enterprise features such as RBAC, multi-tenancy, dynamic theming, SSO and complex workflows.",
      "Experienced in AI-powered feature integration and AI-assisted development across FinTech, ESG and Insurance domains. Proficient in state management, API integration, performance optimization, automated testing, CI/CD, SIT/UAT/PROD releases, production support, developer mentoring and code quality practices using SonarQube, ESLint and testing tools.",
    ],
  },
  resumeFiles: {
    pdfUrl: "/resume/Akash_S_FE_Resume.pdf",
    pdfFilename: "Akash_S_FE_Resume.pdf",
    pdfSize: "102 KB",
    docxUrl: "/resume/Akash_S_FE_Resume.docx",
    docxFilename: "Akash_S_FE_Resume.docx",
    docxSize: "12 KB",
  },
  metrics: [
    {
      value: 3.5,
      suffix: "+",
      label: "Years Experience",
      detail: "Scalable Web & Mobile Apps",
    },
    {
      value: 3,
      suffix: "",
      label: "Production Applications",
      detail: "Live in FinTech, ESG & Insurance",
    },
    {
      value: 100,
      suffix: "+",
      label: "Reusable Components",
      detail: "~80% UI duplication reduced",
    },
    {
      value: 70,
      suffix: "+",
      label: "Granular Permissions",
      detail: "Enterprise RBAC & Multi-tenancy",
    },
    {
      value: 0,
      suffix: "",
      label: "SonarQube Issues",
      detail: "<3% duplication via 6-gate Husky",
    },
  ] satisfies MetricItem[],
  heroSpotlightTabs: [
    {
      id: "fintech",
      label: "FinTech SSR",
      project: "KAYTES",
      badge: "Next.js · Redux · Ant Design",
      title: "100+ Reusable Components & 20+ Admin Modules",
      description:
        "Architected an enterprise investment platform from scratch with SSR, 70+ role-based permissions, and ~80% reduction in UI code duplication.",
      stats: ["~80% Less Duplication", "20+ Back-Office Modules", "70+ RBAC Rules"],
    },
    {
      id: "esg",
      label: "White-Label ESG",
      project: "ZICE",
      badge: "React · TypeScript · Zustand · AWS Amplify",
      title: "White-Label Multi-Tenant ESG Platform",
      description:
        "Architected a white-label multi-tenant platform supporting 3 organization types, dynamic org-level theming, drag-and-drop customization, and 5 AI modules.",
      stats: ["White-Label Multi-Tenant", "Dynamic Org Theming", "3 Org Hierarchies"],
    },
    {
      id: "insurance",
      label: "Mobile & Web",
      project: "SINGLIFE CLAIMS",
      badge: "React.js · React Native · Vite · Fastlane · Husky",
      title: "Zero-Issue Quality Pipeline Across iOS, Android & Web",
      description:
        "Shipped mobile claims submission & web processing with SSO, RBAC, TestFlight/Fastlane releases, and a 6-stage Husky pre-commit gate.",
      stats: ["6 Quality Gates", "0 SonarQube Issues", "<3% Duplication"],
    },
  ],
  marqueeTracks: {
    rowOne: [
      { name: "React.js", tag: "UI Architecture", category: "frontend" },
      { name: "Next.js (SSR)", tag: "Fullstack Web", category: "frontend" },
      { name: "React Native", tag: "iOS & Android", category: "mobile" },
      { name: "TypeScript", tag: "Strict Typing", category: "frontend" },
      { name: "JavaScript (ES6+)", tag: "Core Language", category: "frontend" },
      { name: "Tailwind CSS", tag: "Design Systems", category: "frontend" },
      { name: "Ant Design", tag: "FinTech UI", category: "frontend" },
      { name: "PrimeReact", tag: "Enterprise UI", category: "frontend" },
      { name: "Shadcn/ui", tag: "Composable UI", category: "frontend" },
    ] satisfies MarqueeTechItem[],
    rowTwo: [
      { name: "Redux", tag: "App State", category: "state" },
      { name: "Zustand", tag: "Atomic Store", category: "state" },
      { name: "TanStack Query", tag: "Server Cache", category: "state" },
      { name: "REST APIs", tag: "Swagger & Postman", category: "state" },
      { name: "Firebase", tag: "App Distribution", category: "mobile" },
      { name: "TestFlight & Fastlane", tag: "Mobile CI/CD", category: "mobile" },
      { name: "Vite", tag: "Fast Bundler", category: "quality" },
      { name: "AWS Amplify", tag: "Cloud Hosting", category: "quality" },
      { name: "SonarQube", tag: "0 Issues Gate", category: "quality" },
      { name: "Jest & Vitest", tag: "Unit Testing", category: "quality" },
      { name: "Husky & ESLint", tag: "Pre-Commit", category: "quality" },
    ] satisfies MarqueeTechItem[],
    rowThree: [
      { name: "RBAC (70+ Rules)", tag: "Access Control", category: "workflow" },
      { name: "Multi-Tenant SaaS", tag: "Org Hierarchies", category: "workflow" },
      { name: "Dynamic Theming", tag: "Drag & Drop UI", category: "frontend" },
      { name: "SSO Authentication", tag: "Enterprise Auth", category: "quality" },
      { name: "5 AI Capabilities", tag: "Chat, Img, PPT, Tone", category: "workflow" },
      { name: "100+ Components", tag: "~80% Less Duplication", category: "frontend" },
      { name: "6-Gate Husky", tag: "<3% Duplication", category: "quality" },
      { name: "Cursor & Codex", tag: "AI Dev Workflow", category: "workflow" },
      { name: "Antigravity", tag: "AI Engineering", category: "workflow" },
    ] satisfies MarqueeTechItem[],
  },
  skillCategories: [
    {
      id: "frontend",
      label: "Frontend & UI",
      description: "Responsive SSR web apps, cross-platform mobile interfaces, and accessible component libraries.",
      accent: "cyan",
      items: [
        "React.js",
        "Next.js (SSR)",
        "React Native",
        "TypeScript",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Web Design",
        "Ant Design",
        "PrimeReact",
        "Shadcn/ui",
      ],
    },
    {
      id: "state",
      label: "State & Data",
      description: "Predictable client stores, normalized server-state caching, and Swagger/Postman-verified REST workflows.",
      accent: "violet",
      items: [
        "Redux",
        "Zustand",
        "TanStack Query",
        "REST API Integration",
        "Client State Management",
        "API Caching",
        "Swagger",
        "Postman",
      ],
    },
    {
      id: "mobile",
      label: "Mobile & Release",
      description: "Production Android & iOS engineering, native builds, distribution, and store publishing.",
      accent: "emerald",
      items: [
        "React Native (Android & iOS)",
        "Firebase",
        "TestFlight",
        "Fastlane",
        "Android App Submission",
        "iOS App Publishing",
      ],
    },
    {
      id: "quality",
      label: "Quality & DevOps",
      description: "Modern build tooling, cloud hosting, automated pre-commit gates, unit testing, and Git pipelines.",
      accent: "amber",
      items: [
        "Vite",
        "AWS Amplify",
        "Jest",
        "Vitest",
        "SonarQube",
        "Husky",
        "ESLint",
        "Prettier",
        "Git",
        "GitHub",
        "AWS CodeCommit",
      ],
    },
    {
      id: "workflow",
      label: "Agile & AI Tooling",
      description: "AI-assisted development workflows paired with structured Agile & Scrum sprint execution.",
      accent: "blue",
      items: [
        "Cursor",
        "OpenAI Codex",
        "Antigravity",
        "Jira",
        "Agile Methodology",
        "Scrum",
      ],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: "kaytes",
      name: "KAYTES",
      subtitle: "Investment Platform",
      domain: "Investment / FinTech",
      platform: "Web Application (Next.js SSR)",
      accent: "cyan",
      summary:
        "Enterprise investment platform supporting complex financial workflows with multiple user roles, granular permissions, and administrative operations, developed from scratch and deployed to production.",
      impactMetric: "~80%",
      impactLabel: "Less UI Code Duplication",
      tech: [
        "Next.js",
        "JavaScript",
        "Tailwind CSS",
        "Redux",
        "Ant Design",
        "SonarQube",
      ],
      highlights: [
        "Built scalable financial workflow modules using Next.js (SSR), Tailwind CSS, Redux, and Ant Design.",
        "Implemented role-based and permission-based access control across multiple user roles and permission tiers.",
        "Developed 100+ reusable UI components, reducing UI code duplication by approximately 80%.",
        "Built a centralized Back-office portal covering 20+ administrative modules and 70+ permissions for roles and user management.",
        "Integrated SonarQube quality gates and handled post-release production support alongside ongoing feature delivery.",
      ],
      architectureNotes: [
        { label: "Component Library", value: "100+ Reusable Modules" },
        { label: "Back-Office Scope", value: "20+ Admin Modules" },
        { label: "Access Control", value: "70+ Role Permissions" },
        { label: "Efficiency Gain", value: "~80% Duplication Cut" },
      ],
    },
    {
      id: "zice",
      name: "ZICE",
      subtitle: "ESG Reporting Platform",
      domain: "ESG / Sustainability Reporting",
      platform: "White-Label Multi-Tenant Web App",
      accent: "emerald",
      summary:
        "White-label, multi-tenant ESG reporting platform live in production—supporting 3 organization types, organizational hierarchies, dynamic client theming, drag-and-drop customization, and AI-assisted report generation.",
      impactMetric: "White-Label",
      impactLabel: "Multi-Tenant Architecture",
      tech: [
        "React.js",
        "Vite",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Query",
        "Zustand",
        "PrimeReact",
        "SonarQube",
        "AWS Amplify",
      ],
      highlights: [
        "Created the frontend codebase from scratch with React.js + Vite; defined architecture, reusable component structure, and coding standards.",
        "Engineered a multi-tenant architecture supporting 3 types of organizations, multiple organizational hierarchies, and RBAC.",
        "Built a dynamic theming system and drag & drop components enabling organization-specific customization of application appearance.",
        "Developed complex ESG report-generation workflows on hierarchy-level data with subscription-based feature gating.",
        "Integrated 5 AI-powered capabilities: chatbot, chart generation, image generation, PowerPoint generation, and tone adjustment.",
        "Paired Zustand for client state with TanStack Query for server state and API caching; PrimeReact for enterprise UI.",
        "Built a separate Back-office portal for master data, roles, permissions, organization, and subscription administration.",
        "Integrated SonarQube and deployed via AWS Amplify while leveraging AI-assisted tooling to accelerate delivery safely.",
      ],
      architectureNotes: [
        { label: "Multi-Tenancy", value: "3 Org Types + Hierarchies" },
        { label: "AI Features", value: "Chat, Charts, Img, PPT, Tone" },
        { label: "Customization", value: "Dynamic Theme + Drag & Drop" },
        { label: "Deployment", value: "AWS Amplify + Back-Office" },
      ],
    },
    {
      id: "singlife-claims",
      name: "SINGLIFE CLAIMS",
      subtitle: "Claims Submission & Processing",
      domain: "Insurance / Claims Management",
      platform: "Mobile (iOS & Android) + Web Application",
      accent: "violet",
      summary:
        "End-to-end insurance claims ecosystem spanning React Native mobile claim submission and a ground-up React web claims processing portal with SSO, RBAC, and automated 6-stage quality gates.",
      impactMetric: "0 Issues",
      impactLabel: "SonarQube Quality Gate",
      tech: [
        "React Native",
        "React.js",
        "Vite",
        "TypeScript",
        "Redux",
        "TanStack Query",
        "Tailwind CSS",
        "Firebase",
        "TestFlight",
        "Fastlane",
        "Husky",
        "SonarQube",
      ],
      highlights: [
        "Mobile (Claim Submission): Analyzed an existing React Native codebase and built claim-submission flows, navigation, and business workflows for Android and iOS without disrupting existing modules; managed state with Redux.",
        "Release Support: Handled UAT, pre-production, and production releases using Firebase, TestFlight, and Fastlane in close collaboration with QA and backend teams.",
        "Web (Claims Processing): Built the frontend from scratch using React, Vite, TypeScript, TanStack Query, Redux, and Tailwind CSS with reusable component architecture.",
        "Security & Workflows: Implemented RBAC, permission-based features, and SSO authentication alongside complex claims-processing validations.",
        "Quality Pipeline: Designed a strict Husky pre-commit pipeline enforcing 6 levels of checks—achieving zero SonarQube issues and under 3% code duplication.",
      ],
      architectureNotes: [
        { label: "Mobile Release", value: "Firebase, TestFlight, Fastlane" },
        { label: "Security", value: "SSO + RBAC Permissions" },
        { label: "Pre-Commit Gate", value: "6 Automated Quality Checks" },
        { label: "Code Health", value: "0 Sonar Issues · <3% Dup" },
      ],
    },
  ] satisfies ProjectItem[],
  experience: {
    role: "Frontend Developer",
    company: "Pirai Infotech Private Limited",
    companyUrl: "https://www.piraiinfo.com/",
    period: "June 2023 – Present",
    location: "Pollachi, Coimbatore, Tamil Nadu",
    responsibilities: [
      "Design and develop scalable web and mobile applications using React.js, Next.js, React Native, TypeScript and JavaScript, translating business requirements into production-ready solutions.",
      "Build enterprise applications with multiple roles, granular permissions, organizations, hierarchies, subscriptions, SSO authentication and complex business workflows.",
      "Establish project structures, coding conventions and reusable component libraries for new applications from scratch—cutting UI duplication significantly.",
      "Manage application and server state with Redux, Zustand and TanStack Query with API caching; build responsive UIs with Tailwind CSS, Ant Design, PrimeReact and Shadcn/ui.",
      "Integrate AI-powered product capabilities (chatbots, chart/image/PowerPoint generation, tone adjustment) and leverage AI-assisted tools (Cursor, OpenAI Codex, Antigravity) to accelerate delivery.",
      "Maintain strict code quality via SonarQube, Husky pre-commit gates, ESLint, Prettier and TypeScript validation; write automated unit tests with Jest and Vitest.",
      "Coordinate SIT, UAT, pre-production and production releases across AWS Amplify, Firebase, TestFlight and Fastlane while troubleshooting live production issues.",
      "Conduct thorough code reviews, mentor junior developers, and collaborate closely with backend, QA (Swagger/Postman) and product teams in Agile/Scrum sprints.",
    ],
    highlights: [
      { label: "Domains Delivered", value: "FinTech · ESG · Insurance" },
      { label: "Release Lifecycle", value: "SIT → UAT → Pre-Prod → PROD" },
      { label: "Enterprise Core", value: "RBAC · Multi-Tenancy · SSO" },
      { label: "Leadership", value: "Code Reviews & Mentoring" },
    ],
  },
  qualityPipeline: [
    {
      step: 1,
      name: "Formatting",
      tool: "Prettier",
      description: "Enforces deterministic code formatting across every staged file prior to commit.",
    },
    {
      step: 2,
      name: "Static Linting",
      tool: "ESLint",
      description: "Catches anti-patterns, accessibility issues, and hook violations automatically.",
    },
    {
      step: 3,
      name: "Type Safety",
      tool: "TypeScript",
      description: "Strict compile-time type validation eliminating runtime contract mismatches.",
    },
    {
      step: 4,
      name: "Dead Code Check",
      tool: "Unused Files / Exports",
      description: "Detects orphaned modules and unused functions to keep bundles lean.",
    },
    {
      step: 5,
      name: "Production Build",
      tool: "Vite / Next Build",
      description: "Verifies full production bundle compilation before code enters the repository.",
    },
    {
      step: 6,
      name: "Quality Gate",
      tool: "SonarQube",
      description: "Maintains 0 issues across quality categories and < 3% code duplication.",
    },
  ] satisfies QualityStage[],
  awards: [
    {
      title: "Star of the Month (2×)",
      badge: "Kaytes & Zice",
      description:
        "Awarded twice for outstanding technical contribution and delivery impact on both the Kaytes and Zice projects.",
    },
    {
      title: "Employee of the Year Nominee",
      badge: "Top 3 Finalist",
      description:
        "Recognized among the Top 3 employees in the annual company-wide recognition process.",
    },
  ] satisfies AwardItem[],
  education: {
    degree: "Bachelor of Engineering (B.E.) – CSE",
    period: "2019 – 2023",
    institution: "SSM Institute of Engineering and Technology, Dindigul",
    cgpa: "8.17 / 10",
  },
} as const;
