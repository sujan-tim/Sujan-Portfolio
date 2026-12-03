import { education, skills } from "../constants";
import { SectionHead } from "../components/ui";

const About = () => (
  <section id="about" className="py-28 sm:py-36">
    <div className="wrap">
      <SectionHead n="03" label="About" title="A bit about me" />

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="reveal space-y-5 text-lg leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-4">
          <p>
            I&apos;m a Computer Science student in the Honors College at Rutgers, and I like building software that
            still works once real people start using it.
          </p>
          <p className="text-muted">
            Most of my work is on the backend: APIs, data models, job queues, and lately LLM agents that do real
            research work instead of demos. I&apos;ve shipped sites for local businesses that get real traffic, built
            tooling a corporate sales team uses, and written plenty of tests along the way.
          </p>
          <p className="text-muted">
            I&apos;m also a Learning Assistant for Physics II, which has made me much better at explaining technical
            ideas clearly. That turns out to be half of engineering.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        {/* Education */}
        <div className="reveal lg:col-span-5 lg:col-start-4 xl:col-span-4 xl:col-start-4">
          <p className="label">Education</p>
          <div className="mt-4 rounded-2xl border border-line bg-card p-6">
            <p className="font-serif text-2xl leading-tight">{education.school}</p>
            <p className="mt-1 text-ink-2">{education.degree}</p>
            <p className="mt-1 font-mono text-xs text-muted">{education.grad}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {education.honors.map((h) => (
                <span key={h} className="pill !border-accent/30 !text-accent">{h}</span>
              ))}
            </div>
            <p className="label mt-6">Coursework</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{education.coursework.join(" · ")}</p>
          </div>
        </div>

        {/* Skills */}
        <div className="reveal lg:col-span-7 lg:col-start-4 xl:col-span-5 xl:col-start-8" style={{ "--d": "100ms" }}>
          <p className="label">Toolkit</p>
          <dl className="mt-4 border-t border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-2 border-b border-line py-4 sm:grid-cols-[9rem_1fr]">
                <dt className="text-sm text-muted">{s.group}</dt>
                <dd className="text-[15px] text-ink">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);

export default About;
