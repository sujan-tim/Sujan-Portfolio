// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sujan Timilsina",
  location: "Hillsborough, NJ",
  email: "sujan.tim04@gmail.com",
  github: "https://github.com/sujan-tim",
  linkedin: "https://www.linkedin.com/in/sujan-tim",
  resume: "/Sujan_Timilsina_Resume.pdf",
};

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// Real numbers from the resume — shown under the hero
export const impact = [
  { value: "1h → 15m", label: "Research time per manufacturer, cut with a Claude agent at Ingredion" },
  { value: "~1,500", label: "Monthly visitors on a client platform I built and launched" },
  { value: "300+", label: "Rides arranged across ~100 verified Rutgers students" },
  { value: "500+", label: "Tickers ranked by a FastAPI screening backend" },
];

export const experience = [
  {
    role: "Software Engineering Extern",
    org: "Ingredion Incorporated",
    via: "Rutgers MBS Externship Exchange",
    date: "Sep 2026 — Present",
    place: "Remote",
    tags: ["Claude API", "LLM agents", "Prompt design"],
    points: [
      "Cut per-manufacturer research time from **~1 hour to ~15 minutes** for Ingredion's sales team by building an AI agent with the Claude API that researches co-manufacturers and evaluates their fit as partners.",
      "Co-developed the master prompt our eight-person team used to research and standardize **~2,000 U.S. and Canadian** contract-manufacturer profiles.",
      "Automated record upkeep with an on-demand change-monitoring job that re-checks manufacturers and alerts the team to changes, replacing manual data audits.",
      "Defined the partner-fit logic (capabilities, certifications, location) that turns sales needs into consistent, repeatable assessments.",
    ],
  },
  {
    role: "Backend Software Engineer Fellow",
    org: "Blueprint Fellowship",
    via: "Rutgers University",
    date: "Jan — May 2026",
    place: "New Brunswick, NJ",
    tags: ["FastAPI", "PostgreSQL", "Docker", "GitHub Actions"],
    points: [
      "Built a FastAPI stock-screening backend on a four-person team, ranking **500+ tickers** via REST APIs.",
      "Implemented RSI, MACD, VWAP, moving-average and volume-spike signals with NLP headline sentiment, combined into a weighted ranking score.",
      "Designed PostgreSQL schemas with Alembic migrations and a backtester that models fees and slippage.",
      "Containerized with Docker Compose; set up GitHub Actions CI running lint and **23 pytest tests**.",
    ],
  },
  {
    role: "Learning Assistant, Physics II",
    org: "Rutgers University",
    via: null,
    date: "Sep 2026 — Present",
    place: "New Brunswick, NJ",
    tags: ["Teaching"],
    points: [
      "Lead weekly labs for **~30 students** on electrostatics, circuits, magnetism, induction and optics, helping with setup, circuit debugging and error analysis.",
    ],
  },
];

// Featured projects. `visual` is either an image path or the name of a
// diagram component in src/components/Visuals.jsx.
export const work = [
  {
    title: "Chai Chenak Catering",
    kind: "Client platform",
    year: "2026",
    status: "Live",
    summary:
      "A full booking and inquiry platform for a local caterer, with a 230-item menu planner and an AI assistant that only answers from the real menu.",
    stats: [
      { value: "~1,500", label: "visitors / month" },
      { value: "~30", label: "inquiries / month" },
    ],
    points: [
      "Serverless backend on Cloudflare Workers with a D1 (SQLite) database and Drizzle migrations. Inquiries are saved before the email goes out, so no lead is lost if delivery fails.",
      "OpenAI chat assistant grounded in the menu catalog, protected by per-IP and site-wide rate limits, same-origin checks, token caps and a local FAQ fallback.",
      "Password-protected owner inbox to filter inquiries and track them from new → quoted → booked.",
    ],
    stack: ["JavaScript", "Cloudflare Workers", "D1 / SQLite", "Drizzle", "OpenAI API"],
    links: { live: "https://chaichenakcatering.com", code: "https://github.com/sujan-tim/chaichenak.catering" },
    visual: "/work/chaichenak.jpg",
  },
  {
    title: "Campus RideShare",
    kind: "Mobile app",
    year: "2026",
    status: null,
    summary:
      "Carpooling for Rutgers students only. Sign-in requires a university email, so every driver and rider is a verified student.",
    stats: [
      { value: "300+", label: "rides" },
      { value: "~100", label: "verified users" },
    ],
    points: [
      "Designed the full ride lifecycle (create, request, accept, complete) on a Node.js REST backend with PostgreSQL models for listings and seat reservations.",
      "Integrated maps for geospatial search, route display and ETA estimates.",
      "Added a Rutgers bus-tracker screen built around a server-side proxy (for caching and rate limiting), rather than calling transit endpoints straight from the browser.",
    ],
    stack: ["React Native", "Node.js", "PostgreSQL", "Google Maps API"],
    links: { code: "https://github.com/sujan-tim/Campus-RideShare" },
    visual: "ride",
  },
  {
    title: "AI Video Editor",
    kind: "Web app",
    year: "2026",
    status: null,
    summary:
      "Describe an edit in plain English (“remove the pauses, add captions, make it 9:16”) and an LLM turns it into real, validated FFmpeg operations on a multi-track timeline.",
    stats: [
      { value: "12", label: "transitions" },
      { value: "5", label: "caption styles" },
    ],
    points: [
      "LLM planner translates edit requests (trim, captions, pacing, reframing) into structured, validated tool calls instead of free-form commands.",
      "Asynchronous render-job queue with progress tracking and automatic retries for failed renders.",
      "Non-destructive, versioned edits with undo, an instant in-browser canvas preview, and auto-captions that follow every cut.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "FFmpeg", "Whisper", "LLM APIs"],
    links: { code: "https://github.com/sujan-tim/videoeditor" },
    visual: "timeline",
  },
  {
    title: "Agent Platform",
    kind: "Multi-tenant AI SaaS",
    year: "2026",
    status: null,
    summary:
      "An AI agent companies subscribe to. Each company's people chat by text or voice, and the agent answers from that company's own documents using only the tools its admin allows.",
    stats: [],
    points: [
      "Strict tenant isolation: one company never sees another's documents, conversations, notes or audit logs.",
      "Hybrid retrieval (embeddings plus keyword search with automatic fallback) with source citations on every answer.",
      "Per-company tool permissions, a human-approval queue for writes to Google Sheets, a full audit log, and lockouts plus rate limits on sign-in.",
      "Chrome side-panel extension that reads and acts on pages, and asks before anything that sends, buys or deletes.",
    ],
    stack: ["TypeScript", "Node.js", "Ollama / Claude", "Embeddings", "Chrome Extension"],
    links: { code: "https://github.com/sujan-tim/Agent-Platform" },
    visual: "agent",
  },
  {
    title: "360 Lakefront",
    kind: "Hotel & restaurant site",
    year: "2026",
    status: "Live",
    summary:
      "A booking site for a lakeside hotel and restaurant, with rooms, dining, menus and a gallery, and Stripe Checkout for paid reservations.",
    stats: [],
    points: [
      "Room booking with Stripe Checkout, plus a webhook that marks bookings as paid.",
      "Prisma data layer for bookings and guest feedback; menus, rooms and dining are data-driven so the owners can update them easily.",
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "Prisma", "SQLite"],
    links: { live: "https://360-lakefront.com", code: "https://github.com/sujan-tim/360-Lakefront" },
    visual: "/work/lakefront.jpg",
  },
];

export const moreWork = [
  {
    title: "Quant Intelligence Platform",
    desc: "Stock research dashboard: indicator rankings, SMA backtests with fees and slippage, and paper trading.",
    stack: "Python · FastAPI · PostgreSQL · Docker",
    href: "https://github.com/sujan-tim/quant-Intelligence-",
  },
  {
    title: "Chat Server",
    desc: "Multithreaded TCP chat daemon with a custom wire protocol for names, status, messages and user lists.",
    stack: "C · POSIX sockets · pthreads",
    href: "https://github.com/sujan-tim/chat-server",
  },
  {
    title: "Resume Analyzer",
    desc: "Full-stack app for uploading and reviewing resumes in a structured UI.",
    stack: "React Router · TypeScript · Docker",
    href: "https://github.com/sujan-tim/resume-analyzer",
  },
  {
    title: "Minesweeper",
    desc: "Minesweeper with a Swing GUI, flagging and recursive reveal of empty regions.",
    stack: "Java · Swing",
    href: "https://github.com/sujan-tim/MinesweeperGUI",
  },
  {
    title: "Snake",
    desc: "Snake with a real-time game loop, keyboard input, collision detection and scoring.",
    stack: "Java",
    href: "https://github.com/sujan-tim/Snake-Game",
  },
];

export const education = {
  school: "Rutgers University–New Brunswick",
  degree: "B.S. Computer Science",
  honors: ["Honors College", "Dean's List"],
  grad: "Expected May 2028",
  coursework: [
    "Data Structures",
    "Algorithms",
    "Systems Programming",
    "Computer Architecture",
    "Artificial Intelligence",
  ],
};

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C / C++", "SQL"] },
  { group: "Frameworks", items: ["FastAPI", "Node.js", "Next.js", "React", "React Native"] },
  { group: "Data & Cloud", items: ["PostgreSQL", "SQLite / D1", "Cloudflare Workers", "Docker"] },
  { group: "AI & Tools", items: ["Claude API", "OpenAI API", "LLM agents", "pytest", "GitHub Actions", "FFmpeg", "Git"] },
];
