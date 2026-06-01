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
  title: "Keyblade Wielder · Software Developer",
  tagline:
    "I open doors to new worlds — building thoughtful, resilient software one heart at a time.",
  location: "Destiny Islands → Anywhere",
  available: true,
};

export const about = {
  heading: "My Story",
  paragraphs: [
    "A developer with a strong knack for infrastructure and end-to-end programming. Always open to new challenges and problems to solve, and ready to be an asset anywhere he is positioned.",
    "Just a developer from the Bronx, ready to take on the world.",
  ],
  stats: [
    { label: "Worlds Visited", value: "12+", note: "projects shipped" },
    { label: "Years Wielding", value: "5", note: "of experience" },
    { label: "Allies Made", value: "∞", note: "great teammates" },
  ],
  abilities: [
    "TypeScript",
    "React / Next.js",
    "Node.js",
    "Python",
    "UI / UX Design",
    "Cloud & DevOps",
  ],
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
    title: "Final Form",
    role: "Creator · Live App",
    blurb:
      "An AI fitness & nutrition app: a workout engine that rebuilds plans daily around your level and recovery, macro-matched nutrition, a voice food logger, and 24/7 AI coaching — all on one dashboard.",
    tags: ["Next.js", "AI", "TypeScript", "Vercel"],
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
