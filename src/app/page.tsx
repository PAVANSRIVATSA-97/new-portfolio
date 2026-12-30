import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { ScrollToTop } from "@/components/ScrollToTop";
import { profile } from "@/data/content";

export default function Home() {
  return (
    <>
      <Nav />
      <ScrollToTop />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-8 md:px-10">
        <div className="eyebrow mx-auto flex max-w-[110rem] flex-col justify-between gap-3 text-[0.62rem] text-muted sm:flex-row">
          <p>
            © {profile.firstName} {profile.lastName}
          </p>
          <p>{profile.headline}</p>
          <a href="#top" className="hover:text-fg">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
