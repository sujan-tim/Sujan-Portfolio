// Small, honest product diagrams for projects without a public deployment.
// Everything is drawn with theme tokens so it works in light and dark mode.

export const Frame = ({ label, children, className = "" }) => (
  <div className={`overflow-hidden rounded-xl border border-line bg-card shadow-[0_1px_0_var(--line),0_30px_60px_-30px_rgb(0_0_0/0.25)] ${className}`}>
    <div className="flex items-center gap-1.5 border-b border-line bg-paper-2/60 px-4 py-2.5">
      <span className="size-2.5 rounded-full bg-line" />
      <span className="size-2.5 rounded-full bg-line" />
      <span className="size-2.5 rounded-full bg-line" />
      <span className="ml-3 truncate font-mono text-[11px] text-muted">{label}</span>
    </div>
    {children}
  </div>
);

/* ── Campus RideShare: map + ride lifecycle ─────────────── */
const states = ["Created", "Requested", "Accepted", "Completed"];

export const RideVisual = () => (
  <div className="grid aspect-[16/10] grid-cols-[1.35fr_1fr]">
    <div className="relative overflow-hidden border-r border-line bg-paper-2/50">
      <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* street grid */}
        <g stroke="var(--line)" strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M-10 60 H310 M-10 140 H310 M60 -10 V230 M170 -10 V230 M250 -10 V230" />
          <path d="M-10 200 Q120 170 310 190" />
        </g>
        <path d="M0 105 Q80 90 150 120 T310 100" stroke="var(--accent-soft)" strokeWidth="14" fill="none" />
        {/* route */}
        <path
          id="route"
          d="M60 170 L60 140 L170 140 L170 60 L250 60 L250 40"
          stroke="var(--ink)"
          strokeWidth="3"
          strokeDasharray="6 6"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="60" cy="170" r="7" fill="var(--card)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="250" cy="40" r="7" fill="var(--accent)" />
        <circle r="6" fill="var(--accent)" stroke="var(--card)" strokeWidth="2.5">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            keyPoints="0;1"
            keyTimes="0;1"
            calcMode="spline"
            keySplines=".5 0 .5 1"
            path="M60 170 L60 140 L170 140 L170 60 L250 60 L250 40"
          />
        </circle>
        <text x="72" y="185" fontSize="10" fontFamily="Geist Mono, monospace" fill="var(--muted)">College Ave</text>
        <text x="188" y="30" fontSize="10" fontFamily="Geist Mono, monospace" fill="var(--muted)">Busch</text>
      </svg>
      <div className="absolute bottom-3 left-3 rounded-lg border border-line bg-card px-3 py-2 text-xs shadow-sm">
        <p className="font-medium">2 seats left</p>
        <p className="font-mono text-[10px] text-muted">ETA 11 min</p>
      </div>
    </div>

    <div className="flex flex-col justify-center gap-1 p-4 sm:p-6">
      <p className="label mb-2">Ride lifecycle</p>
      {states.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <span
              className={`grid size-6 place-items-center rounded-full border text-[10px] font-mono ${
                i < 3 ? "border-ink bg-ink text-paper" : "border-accent text-accent"
              }`}
            >
              {i < 3 ? "✓" : "●"}
            </span>
            {i < states.length - 1 && <span className="h-5 w-px bg-line" />}
          </div>
          <div className="-mt-5 first:mt-0">
            <p className={`text-sm ${i === 3 ? "font-medium text-accent" : ""}`}>{s}</p>
          </div>
        </div>
      ))}
      <p className="mt-3 font-mono text-[10px] text-muted">POST /rides/:id/complete → 200</p>
    </div>
  </div>
);

/* ── AI Video Editor: prompt → tracks ───────────────────── */
const tracks = [
  { name: "Text", clips: [[8, 22], [40, 18], [70, 20]], tone: "accent" },
  { name: "Video", clips: [[4, 30], [35, 26], [62, 34]], tone: "ink" },
  { name: "B-roll", clips: [[28, 14], [78, 12]], tone: "muted" },
  { name: "Music", clips: [[4, 92]], tone: "wave" },
];

export const TimelineVisual = () => (
  <div className="flex aspect-[16/10] flex-col">
    <div className="grid flex-1 grid-cols-[1fr_auto] gap-4 p-4 sm:p-5">
      <div className="flex flex-col justify-center gap-3">
        <div className="max-w-[90%] self-end rounded-2xl rounded-br-sm bg-ink px-3.5 py-2 text-xs text-paper sm:text-sm">
          Remove the pauses, add captions, make it 9:16
        </div>
        <div className="max-w-[95%] rounded-2xl rounded-bl-sm border border-line bg-paper-2/60 px-3.5 py-2.5 font-mono text-[10px] leading-relaxed text-ink-2 sm:text-[11px]">
          <span className="text-muted">plan →</span> cut_silences(min=0.4s)
          <br />
          <span className="text-muted">plan →</span> captions(style=&quot;bold&quot;)
          <br />
          <span className="text-muted">plan →</span> reframe(9:16, fill)
          <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-accent animate-[blink_1s_steps(1)_infinite]" />
        </div>
      </div>
      {/* 9:16 preview */}
      <div className="relative hidden aspect-[9/16] h-full max-h-44 self-center overflow-hidden rounded-lg bg-ink sm:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--muted),transparent_60%)] opacity-40" />
        <p className="absolute inset-x-2 bottom-6 text-center text-[10px] font-bold uppercase leading-tight text-white">
          this is <span className="bg-accent px-0.5">the</span> part
        </p>
      </div>
    </div>

    <div className="relative border-t border-line bg-paper-2/50 px-3 py-3 sm:px-4">
      <div className="space-y-1.5">
        {tracks.map((t) => (
          <div key={t.name} className="flex items-center gap-2">
            <span className="w-11 shrink-0 font-mono text-[9px] text-muted">{t.name}</span>
            <div className="relative h-4 flex-1">
              {t.clips.map(([l, w], i) => (
                <span
                  key={i}
                  className={`absolute inset-y-0 rounded-[3px] ${
                    t.tone === "accent"
                      ? "bg-accent/80"
                      : t.tone === "ink"
                      ? "bg-ink/80"
                      : t.tone === "muted"
                      ? "bg-muted/50"
                      : "bg-[repeating-linear-gradient(90deg,var(--muted)_0_1px,transparent_1px_3px)] opacity-60"
                  }`}
                  style={{ left: `${l}%`, width: `${w}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <span
        className="absolute inset-y-2 w-px bg-accent"
        style={{ animation: "playhead 7s linear infinite", marginLeft: "2.75rem" }}
      />
    </div>
  </div>
);

/* ── Agent Platform: tenant-scoped chat with citations ──── */
export const AgentVisual = () => (
  <div className="grid aspect-[16/10] grid-cols-[1fr_0.62fr]">
    <div className="flex flex-col justify-center gap-3 p-4 sm:p-5">
      <div className="self-end rounded-2xl rounded-br-sm bg-ink px-3.5 py-2 text-xs text-paper sm:text-sm">
        How many PTO days carry over?
      </div>
      <div className="rounded-2xl rounded-bl-sm border border-line bg-paper-2/60 px-3.5 py-3 text-xs leading-relaxed text-ink-2 sm:text-sm">
        Up to <strong className="font-medium text-ink">5 unused days</strong> carry into the next year; the rest expire on Jan 31.
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-line bg-card px-2 py-0.5 font-mono text-[10px] text-muted">
            <span className="text-accent">[1]</span> Handbook.pdf · p.12
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-line bg-card px-2 py-0.5 font-mono text-[10px] text-muted">
            <span className="text-accent">[2]</span> HR-policy.md
          </span>
        </div>
      </div>
    </div>

    <div className="flex flex-col justify-center gap-4 border-l border-line bg-paper-2/50 p-4 sm:p-5">
      <div>
        <p className="label">Tenant</p>
        <p className="mt-1 text-sm font-medium">Acme Co.</p>
      </div>
      <div>
        <p className="label">Tools</p>
        <ul className="mt-2 space-y-1.5 font-mono text-[10px] sm:text-[11px]">
          <li className="flex justify-between gap-2"><span>search_docs</span><span className="text-emerald-600">on</span></li>
          <li className="flex justify-between gap-2"><span>web_search</span><span className="text-emerald-600">on</span></li>
          <li className="flex justify-between gap-2"><span>update_sheet</span><span className="text-accent">approval</span></li>
          <li className="flex justify-between gap-2"><span>save_note</span><span className="text-muted">off</span></li>
        </ul>
      </div>
      <p className="font-mono text-[10px] text-muted">audit_log += 3 events</p>
    </div>
  </div>
);

