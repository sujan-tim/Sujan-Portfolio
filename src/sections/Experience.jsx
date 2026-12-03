import { experience } from "../constants";
import { Rich, SectionHead } from "../components/ui";

const Experience = () => (
  <section id="experience" className="py-28 sm:py-36">
    <div className="wrap">
      <SectionHead n="01" label="Experience" title="Where I've worked" />

      <ol className="mt-16 border-t border-line">
        {experience.map((job) => (
          <li key={job.role} className="reveal grid gap-4 border-b border-line py-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              <p className="font-mono text-sm text-ink-2">{job.date}</p>
              <p className="mt-1 text-sm text-muted">{job.place}</p>
            </div>

            <div className="lg:col-span-9">
              <h3 className="text-2xl font-medium tracking-tight sm:text-[1.7rem]">
                {job.role}
                <span className="text-muted"> · </span>
                <span className="font-serif text-[1.15em] italic">{job.org}</span>
              </h3>
              {job.via && <p className="mt-1 text-sm text-muted">via {job.via}</p>}

              <ul className="mt-6 space-y-3 text-[15.5px] leading-relaxed text-ink-2">
                {job.points.map((p) => (
                  <li key={p} className="relative pl-6">
                    <span className="absolute left-0 top-[0.7em] h-px w-3 bg-accent" />
                    <Rich text={p} />
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <span key={t} className="pill">{t}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
