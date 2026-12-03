import { useEffect } from "react";

import Nav from "./components/Nav";
import Hero from "./sections/Hero";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import About from "./sections/About";
import Contact from "./sections/Contact";

const App = () => {
  // Fade elements with .reveal in as they enter the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Work />
        <About />
        <Contact />
      </main>
    </>
  );
};

export default App;
