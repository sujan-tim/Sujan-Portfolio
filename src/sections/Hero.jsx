import { impact, profile } from "../constants";
import { ArrowDown, ArrowUpRight, CopyEmail, GitHubIcon, LinkedInIcon } from "../components/ui";

const now = [
  { k: "Now", role: "Software Engineering Extern", org: "Ingredion", note: "Building a Claude research agent" },
  { k: "Now", role: "Learning Assistant, Physics II", org: "Rutgers", note: "Leading weekly labs for ~30 students" },
  { k: "Before", role: "Backend Engineer Fellow", org: "Blueprint", note: "FastAPI · PostgreSQL · CI" },
];

const Hero = () => (
  <section id="top" className="relative pt-28 sm:pt-36">
    <div className="wrap">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left */}
        <div className="lg:col-span-8">
          <p className="rise label flex items-center gap-2.5" style={{ "--d": "0ms" }}>
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-emerald-500 animate-[pulse-ring_2s_ease-out_infinite]" />
              <span className="relative size-2 rounded-full bg-emerald-500" />
            </span>
            Software Engineer · Rutgers CS · {profile.location}
          </p>

          <h1 className="rise display mt-6 text-[17vw] sm:text-[7.5rem] lg:text-[8.5rem]" style={{ "--d": "80ms" }}>
            Sujan
            <br />
            Timilsina
          </h1>

          <p
            className="rise mt-8 max-w-2xl font-serif text-[1.75rem] leading-[1.2] text-ink-2 sm:text-4xl"
            style={{ "--d": "180ms" }}
          >
            I build backend systems and AI tools that people <em className="text-accent">actually use</em>,
            from LLM agents to live platforms with real traffic.
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ "--d": "280ms" }}>
            <a href="#work" className="btn btn-solid">
              See my work <ArrowDown width={15} height={15} />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="nudge btn btn-line">
              Resume (PDF) <ArrowUpRight width={15} height={15} />
            </a>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-ink">
              <GitHubIcon width={20} height={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-ink">
              <LinkedInIcon width={19} height={19} />
            </a>
          </div>
        </div>

        {/* Right: currently */}
        <aside className="rise lg:col-span-4 lg:pt-6" style={{ "--d": "360ms" }}>
          <div className="rounded-2xl border border-line bg-card p-6">
            <p className="label">Currently</p>
            <ul className="mt-4 divide-y divide-line">
              {now.map((n) => (
                <li key={n.role} className="py-4 first:pt-1 last:pb-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-medium leading-snug">{n.role}</p>
                    <span className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${n.k === "Now" ? "text-accent" : "text-muted"}`}>
                      {n.k}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-muted">
                    {n.org} — {n.note}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-paper-2 px-4 py-3">
              <a href={`mailto:${profile.email}`} className="link truncate text-sm">
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </div>
        </aside>
      </div>

      {/* Impact strip */}
      <dl className="mt-20 grid grid-cols-2 border-y border-line lg:grid-cols-4">
        {impact.map((m, i) => (
          <div
            key={m.value}
            className={`reveal px-1 py-7 sm:px-6 ${i % 2 ? "border-l border-line pl-5" : ""} ${i > 0 && i % 2 === 0 ? "lg:border-l lg:border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""}`}
            style={{ "--d": `${i * 80}ms` }}
          >
            <dt className="sr-only">{m.label}</dt>
            <dd className="display text-4xl sm:text-5xl">{m.value}</dd>
            <dd className="mt-2 max-w-[24ch] text-sm leading-snug text-muted">{m.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Hero;
