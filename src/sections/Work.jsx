import { moreWork, work } from "../constants";
import { ArrowUpRight, GitHubIcon, SectionHead } from "../components/ui";
import { AgentVisual, Frame, RideVisual, TimelineVisual } from "../components/Visuals";

const visuals = { ride: RideVisual, timeline: TimelineVisual, agent: AgentVisual };

const hostOf = (url) => url.replace(/^https?:\/\/(www\.)?/, "");

const Visual = ({ project }) => {
  const Diagram = visuals[project.visual];
  const label = project.links.live
    ? hostOf(project.links.live)
    : `github.com/sujan-tim/${project.links.code.split("/").pop()}`;
  return (
    <Frame label={label}>
      {Diagram ? (
        <Diagram />
      ) : (
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={project.visual}
            alt={`Screenshot of ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.025]"
          />
        </div>
      )}
    </Frame>
  );
};

const Project = ({ project, index }) => (
  <article className="group reveal grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
    {/* Visual */}
    <div className="lg:col-span-7 lg:sticky lg:top-24 lg:self-start">
      <Visual project={project} />
    </div>

    {/* Copy */}
    <div className="flex flex-col lg:col-span-5">
      <div className="flex items-center gap-3 label">
        <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        <span>{project.kind}</span>
        <span>·</span>
        <span>{project.year}</span>
        {project.status && (
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-emerald-700 dark:text-emerald-400 normal-case tracking-normal">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            {project.status}
          </span>
        )}
      </div>

      <h3 className="display mt-4 text-4xl sm:text-5xl">{project.title}</h3>
      <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{project.summary}</p>

      {project.stats.length > 0 && (
        <dl className="mt-6 flex gap-8">
          {project.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-serif text-3xl leading-none">{s.value}</dd>
              <dt className="mt-1.5 text-xs text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-6 space-y-2.5 text-[14.5px] leading-relaxed text-muted">
        {project.points.map((p) => (
          <li key={p} className="relative pl-5">
            <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-accent" />
            {p}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((t) => (
          <span key={t} className="pill">{t}</span>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
        {project.links.live && (
          <a href={project.links.live} target="_blank" rel="noreferrer" className="nudge btn btn-solid !py-2">
            Visit live site <ArrowUpRight width={14} height={14} />
          </a>
        )}
        {project.links.code && (
          <a href={project.links.code} target="_blank" rel="noreferrer" className="nudge inline-flex items-center gap-2 text-ink">
            <GitHubIcon width={15} height={15} />
            <span className="link">Source</span>
            <ArrowUpRight width={13} height={13} />
          </a>
        )}
      </div>
    </div>
  </article>
);

const Work = () => (
  <section id="work" className="py-28 sm:py-36">
    <div className="wrap">
      <SectionHead n="02" label="Selected work" title="Things I've shipped">
        Two are live in production; the rest are open source. Each one started with a real problem.
      </SectionHead>

      <div className="mt-16 space-y-20 sm:space-y-28">
        {work.map((p, i) => (
          <Project key={p.title} project={p} index={i} />
        ))}
      </div>

      {/* More */}
      <div className="mt-28">
        <div className="reveal flex items-end justify-between gap-6">
          <h3 className="display text-4xl sm:text-5xl">More on GitHub</h3>
          <a
            href="https://github.com/sujan-tim"
            target="_blank"
            rel="noreferrer"
            className="nudge hidden items-center gap-1.5 text-sm text-muted hover:text-ink sm:inline-flex"
          >
            <span className="link">All repositories</span> <ArrowUpRight width={13} height={13} />
          </a>
        </div>
        <ul className="mt-8 border-t border-line">
          {moreWork.map((m) => (
            <li key={m.title} className="reveal">
              <a
                href={m.href}
                target="_blank"
                rel="noreferrer"
                className="group/row grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-5 transition-colors hover:bg-paper-2/60 sm:grid-cols-12 sm:px-3"
              >
                <span className="font-medium sm:col-span-3">{m.title}</span>
                <span className="col-span-2 order-3 text-sm text-muted sm:order-none sm:col-span-5">{m.desc}</span>
                <span className="hidden font-mono text-[11px] text-muted sm:col-span-3 sm:block">{m.stack}</span>
                <ArrowUpRight
                  width={15}
                  height={15}
                  className="justify-self-end text-muted transition-transform group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-accent sm:col-span-1"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Work;
