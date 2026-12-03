import { useEffect, useState } from "react";

import { nav, profile } from "../constants";
import { ArrowUpRight } from "./ui";

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-serif text-2xl leading-none tracking-tight">
          Sujan Timilsina<span className="text-accent">.</span>
        </a>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm">
            {nav.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`link transition-colors ${active === href ? "text-ink" : "text-muted hover:text-ink"}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="nudge btn btn-solid !px-4 !py-1.5 text-sm"
          >
            Resume <ArrowUpRight width={14} height={14} />
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Nav;
