import { profile } from "../constants";
import { ArrowUpRight, CopyEmail } from "../components/ui";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "Resume", href: profile.resume },
];

const Contact = () => (
  <section id="contact" className="border-t border-line bg-paper-2/50 pt-28 sm:pt-36">
    <div className="wrap">
      <div className="reveal grid gap-6 lg:grid-cols-12">
        <p className="label pt-3 lg:col-span-3">
          <span className="text-accent">04</span> — Contact
        </p>
        <div className="lg:col-span-9">
          <h2 className="display text-6xl sm:text-8xl md:text-[8.5rem]">
            Let&apos;s <em className="text-accent">talk.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted">
            I&apos;m looking for software engineering internships, and I&apos;m always happy to talk about backend
            systems or AI agents. Email is the fastest way to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`mailto:${profile.email}`}
              className="nudge group inline-flex items-center gap-3 font-serif text-3xl sm:text-5xl"
            >
              <span className="link">{profile.email}</span>
              <ArrowUpRight width={28} height={28} className="text-accent" />
            </a>
            <CopyEmail email={profile.email} />
          </div>

          <ul className="mt-12 flex flex-wrap gap-3">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="nudge btn btn-line">
                  {l.label} <ArrowUpRight width={14} height={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <footer className="mt-28 flex flex-col gap-3 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <p className="font-mono text-xs">{profile.location}</p>
        <a href="#top" className="link self-start sm:self-auto">Back to top ↑</a>
      </footer>
    </div>
  </section>
);

export default Contact;
