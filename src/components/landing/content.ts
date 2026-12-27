export type SourceId = "notion" | "drive" | "gmail" | "github" | "desktop";

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SourceItem {
  id: SourceId;
  name: string;
  detail: string;
}

export interface CitationItem {
  index: number;
  label: string;
  source: string;
  excerpt: string;
}

export interface FeatureItem {
  id:
    | "cited-answers"
    | "auto-wiki"
    | "galaxy-3d"
    | "grounded-chat"
    | "predictive-reading"
    | "local-ingest";
  title: string;
  description: string;
  span: "wide" | "normal";
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  tag: string;
}

export interface TrustPoint {
  id: "private" | "rls" | "control";
  title: string;
  description: string;
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  caption: string;
  staticLabel?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE = {
  name: "Noema",
  tagline: "Your own Wikipedia, compiled from your files.",
  meaning: 'From Greek "noema" — object of thought.',
  liveUrl: "https://noema-app-main.vercel.app",
  githubUrl: "https://github.com",
  demoHref: "/demo",
  signInHref: "/signin",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Sources", href: "#sources" },
  { label: "FAQ", href: "#faq" },
];

export const HERO = {
  pill: "Private by default · Cited answers",
  headlineBefore: "Your own ",
  headlineAccent: "Wikipedia",
  headlineAfter: ", compiled from your files.",
  subtext:
    "Connect Notion, Drive, Gmail, GitHub and your desktop. Noema builds a living wiki you can explore in 3D and ask anything, with every answer cited to the source.",
  primaryCta: "Try the demo",
  secondaryCta: "Sign in",
  mock: {
    windowTitle: "Ask Noema",
    status: "Grounded on 5 sources",
    question: "What did we decide about Q3 pricing tiers and enterprise rollout?",
    answerSegments: [
      {
        text: "You settled on keeping the starter tier free during beta, moving team seats to annual billing with a Q3 launch window",
        citations: [1],
      },
      {
        text: ". Design notes confirm the self-serve onboarding flow ships before enterprise SSO",
        citations: [2],
      },
      {
        text: ", and the pricing email thread flags volume discounts for annual workspace plans",
        citations: [3],
      },
    ],
    streamingTail: " — linked directly in your Pricing wiki page.",
    citations: [
      {
        index: 1,
        label: "Q3-roadmap.pdf",
        source: "Google Drive",
        excerpt: "Target Q3 launch for team annual billing...",
      },
      {
        index: 2,
        label: "design-notes (Notion)",
        source: "Notion",
        excerpt: "Ship self-serve flow prior to SSO work...",
      },
      {
        index: 3,
        label: "Re: pricing thread (Gmail)",
        source: "Gmail",
        excerpt: "Volume discount tiers discussed for annual...",
      },
    ] satisfies CitationItem[],
    nextPageSuggestion: {
      label: "Next page you may need",
      title: "Wiki · Enterprise Rollout Checklist",
    },
  },
} as const;

export const SOURCES = {
  label: "Pulls knowledge from everywhere you keep it",
  items: [
    { id: "notion", name: "Notion", detail: "Pages & databases" },
    { id: "drive", name: "Google Drive", detail: "Docs, PDFs & slides" },
    { id: "gmail", name: "Gmail", detail: "Threads & decisions" },
    { id: "github", name: "GitHub", detail: "Repos, READMEs & issues" },
    { id: "desktop", name: "Desktop", detail: "Local folders in-browser" },
  ] satisfies SourceItem[],
} as const;

export const PROBLEM = {
  eyebrow: "The problem",
  statement:
    "Drive folders untouched for months. Important emails buried in noise. Repos starred and forgotten. Your knowledge is scattered, and most of it goes unused.",
} as const;

export const FEATURES = {
  eyebrow: "Capabilities",
  title: "One calm system for everything you know.",
  subtitle:
    "Noema turns fragmented files into connected pages, a navigable galaxy, and grounded answers you can verify.",
  items: [
    {
      id: "cited-answers",
      title: "Cited answers",
      description:
        "Every claim links back to the exact file it came from.",
      span: "wide",
    },
    {
      id: "auto-wiki",
      title: "Auto-built wiki",
      description:
        "Entity pages, categories and highlights generated from your own content.",
      span: "normal",
    },
    {
      id: "galaxy-3d",
      title: "3D knowledge galaxy",
      description:
        "Fly through your knowledge as an interactive graph.",
      span: "normal",
    },
    {
      id: "grounded-chat",
      title: "Grounded chat",
      description:
        "Streaming answers built on your real files.",
      span: "wide",
    },
    {
      id: "predictive-reading",
      title: "Predictive reading",
      description:
        "Noema suggests the page you will need next.",
      span: "normal",
    },
    {
      id: "local-ingest",
      title: "Local-first desktop ingest",
      description:
        "Pick a folder. Your files are read in your browser.",
      span: "normal",
    },
  ] satisfies FeatureItem[],
} as const;

export const GALAXY_PREVIEW = {
  eyebrow: "Interactive Map",
  title: "Your knowledge, as a map.",
  subtitle:
    "Every topic becomes a star; every shared concept draws a thread. Move your cursor to drift through the graph.",
  labels: [
    { name: "Pricing", x: 0.28, y: 0.34, color: "#7C5CFF" },
    { name: "Roadmap", x: 0.62, y: 0.28, color: "#22D3EE" },
    { name: "Research", x: 0.49, y: 0.62, color: "#FFB86B" },
    { name: "Onboarding", x: 0.74, y: 0.66, color: "#7C5CFF" },
    { name: "Architecture", x: 0.22, y: 0.69, color: "#22D3EE" },
  ],
  hint: "Move cursor to orbit · Click any region to explore",
} as const;

export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  title: "From scattered files to living memory.",
  steps: [
    {
      number: "01",
      title: "Connect",
      description: "Sign in and choose your sources.",
      tag: "Notion · Drive · Gmail · GitHub · Desktop",
    },
    {
      number: "02",
      title: "Ingest",
      description:
        "Noema extracts clean text from docs, PDFs, emails and code.",
      tag: "Clean structured indexing",
    },
    {
      number: "03",
      title: "Explore",
      description: "Browse the wiki or fly through the galaxy.",
      tag: "Pages · Entities · 3D graph",
    },
    {
      number: "04",
      title: "Ask",
      description: "Get grounded answers with citations.",
      tag: "Streaming · [1] [2] [3] links",
    },
  ] satisfies StepItem[],
} as const;

export const TRUST = {
  eyebrow: "Trust & privacy",
  title: "Built to stay yours.",
  points: [
    {
      id: "private",
      title: "Private by default",
      description:
        "Your workspace is isolated to you. Nothing is published or shared unless you choose to.",
    },
    {
      id: "rls",
      title: "Row-level security",
      description:
        "Access rules are enforced at the database layer so queries only touch your own records.",
    },
    {
      id: "control",
      title: "You control every connector",
      description:
        "Connect only the sources you want, and pick desktop folders directly inside your browser.",
    },
  ] satisfies TrustPoint[],
  stats: [
    {
      value: 5,
      label: "sources",
      caption: "Notion, Drive, Gmail, GitHub & desktop",
    },
    {
      value: 1,
      label: "private wiki",
      caption: "Compiled automatically from your files",
    },
    {
      value: 100,
      suffix: "%",
      label: "Every answer cited",
      caption: "Inline references back to real files",
    },
  ] satisfies StatItem[],
} as const;

export const FAQ = {
  eyebrow: "FAQ",
  title: "Questions, answered clearly.",
  items: [
    {
      id: "sources",
      question: "Which sources are supported?",
      answer:
        "Noema connects Notion, Google Drive, Gmail, GitHub, and local desktop folders. Desktop files are selected and read directly in your browser so you decide exactly what enters your workspace.",
    },
    {
      id: "privacy",
      question: "Is my data private?",
      answer:
        "Yes. Noema is private by default with row-level security protecting your records. You control every connector and can choose exactly which sources and local folders to include.",
    },
    {
      id: "citations",
      question: "How are answers cited?",
      answer:
        "Every answer includes inline citation chips like [1] and [2] that link back to the exact file, email thread, Notion page, or repository document used to ground the response.",
    },
    {
      id: "account",
      question: "Do I need an account to try it?",
      answer:
        "No. You can explore the product flow from the demo entry point without setting up connectors first, then sign in whenever you are ready to connect your own files.",
    },
    {
      id: "model",
      question: "Which AI model powers the chat?",
      answer:
        "The chat is powered by an open large language model (Llama 3.3 70B via Groq), and every response is grounded on your own indexed files with inline citations.",
    },
  ] satisfies FaqItem[],
} as const;

export const FINAL_CTA = {
  eyebrow: "Begin",
  title: "Turn your scattered files into knowledge you can ask.",
  subtitle:
    "Explore the demo or sign in to start compiling your own private wiki.",
  primaryCta: "Try the demo",
  secondaryCta: "Sign in",
} as const;

export const FOOTER = {
  links: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "FAQ", href: "#faq" },
    { label: "GitHub", href: "https://github.com", external: true },
  ],
  copyright: "© Noema",
} as const;
