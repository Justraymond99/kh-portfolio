export type Project = {
  title: string;
  role: string;
  blurb: string;
  tags: string[];
  href?: string;
  rarity: "Keyblade" | "Summon" | "Drive";
};

export const profile = {
  name: "Raymond Sekyere",
  title: "Keyblade Wielder · Software Engineer",
  tagline:
    "I open doors to new worlds — building thoughtful, resilient software one heart at a time.",
  location: "Bronx, New York",
  resumeUrl: "/Raymond_Sekyere_Resume.pdf",
  available: true,
};

export const about = {
  heading: "My Story",
  paragraphs: [
    "A developer with a strong knack for infrastructure and end-to-end programming. Always open to new challenges and problems to solve, and ready to be an asset anywhere he is positioned.",
    "Just a developer from the Bronx, ready to take on the world.",
  ],
  stats: [
    { label: "Daily Users", value: "2.6K", note: "served at scale" },
    { label: "P95 Latency", value: "-40%", note: "faster systems" },
    { label: "Uptime", value: "99.9%", note: "in production" },
  ],
  abilities: [
    "Python",
    "Go",
    "TypeScript",
    "React / Next.js",
    "React Native",
    "gRPC",
    "PyTorch",
    "Redis",
    "PostgreSQL",
    "Docker",
    "AWS",
    "CI/CD",
  ],
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer",
    company: "Adden Technology Limited",
    location: "Remote",
    period: "Aug 2020 — Present",
    bullets: [
      "Owned architecture and delivery of core web and AI platforms serving 5,000+ monthly users under high-concurrency load, driving 2,000 → 2,600 DAU growth across APIs, data models, and frontend systems.",
      "Re-architected backend services and data access layers, achieving 35–40% P95 latency reduction and enabling horizontal scaling while stabilizing production traffic.",
      "Led design and rollout of an AI legal assistant handling 5,000+ monthly queries with sub-second responses, improving customer satisfaction and retention.",
      "Designed CI/CD and release automation, cutting deployment cycles from days to hours and accelerating iteration by 40%.",
      "Owned production reliability and engineering standards, reducing error rates by 18% through observability, incident response, architecture reviews, and mentorship.",
    ],
  },
];

export const education = {
  school: "CUNY Borough of Manhattan Community College",
  degree: "A.A.S. in Computer Science",
  location: "Manhattan, New York",
};

export const projects: Project[] = [
  {
    title: "Buddy Walk",
    role: "Creator · Mobile",
    blurb:
      "Accessibility-first navigation for blind and low-vision travelers. Capture surroundings, ask by voice or text, hear AI answers aloud, and walk with haptic turn-by-turn guidance.",
    tags: ["Expo", "React Native", "OpenAI", "Azure Speech", "Firebase"],
    rarity: "Keyblade",
    href: "https://github.com/Justraymond99/buddy_walk",
  },
  {
    title: "Final Form AI",
    role: "Creator · Live SaaS",
    blurb:
      "A production AI fitness SaaS that automates personalized coaching. Achieved 40% lower inference cost, ~200ms perceived latency reduction, and 99%+ uptime via 6 specialized AI services with edge caching, per-user quotas, and real-time Supabase + React Query sync across 25+ tables.",
    tags: ["Next.js", "React Native", "TypeScript", "PostgreSQL", "Supabase"],
    rarity: "Summon",
    href: "https://final-form-ai.vercel.app/",
  },
  {
    title: "Inferno",
    role: "Creator · Distributed AI Platform",
    blurb:
      "A high-performance distributed AI inference platform. Multi-GPU inference for 3× throughput, dynamic model loading, intelligent batching, and a real-time Next.js dashboard with WebSocket metrics — Kubernetes-ready with GPU-based auto-scaling.",
    tags: ["PyTorch", "Ray", "Redis", "FastAPI", "Kubernetes"],
    rarity: "Keyblade",
    href: "https://github.com/Justraymond99/inferno",
  },
  {
    title: "Aero Arc Relay",
    role: "Team of 3 · Distributed Systems",
    blurb:
      "A Redis-backed relay coordination system reaching 99.9% routing availability, resolving ownership in a single O(1) Redis GET. Built alongside two other devs: TTL/half-life session ownership, graceful degradation during Redis outages, deterministic lifecycle tests, and Prometheus instrumentation cut production incidents by ~50%.",
    tags: ["Go", "gRPC", "Redis", "Prometheus"],
    rarity: "Drive",
    href: "https://github.com/Aero-Arc",
  },
  {
    title: "HeadCrackBot",
    role: "Creator",
    blurb:
      "A sports-betting parlay system that ingests odds and player data, scores value with confidence and ML models, builds optimized parlays, and tracks ROI through a Streamlit dashboard.",
    tags: ["Python", "Streamlit", "Machine Learning", "PostgreSQL"],
    rarity: "Summon",
    href: "https://github.com/Justraymond99/headcrackbot",
  },
  {
    title: "tclip",
    role: "Creator",
    blurb:
      "A Twitch VOD analyzer and auto-clipper. Downloads VODs, detects highlights from audio with librosa, and exports labeled 30s clips via a web UI or CLI.",
    tags: ["Python", "Flask", "librosa", "ffmpeg", "Docker"],
    rarity: "Drive",
    href: "https://github.com/Justraymond99/tclip",
  },
];
