import { education, profile } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Reveal } from "../Reveal";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[110rem]">
        <SectionHeader id="about-title" index="02" label="About" title="Building for the people" emphasis="around me." />

        <div className="grid items-start gap-14 lg:grid-cols-[1.7fr_1fr] lg:gap-20 xl:gap-28">
          <div className="space-y-6 text-lg leading-relaxed text-body xl:text-xl xl:leading-relaxed">
            {profile.longBio.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "text-xl text-fg md:text-2xl md:leading-snug xl:text-3xl" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>

          {/* Stays in view while the bio scrolls past (desktop) */}
          <aside aria-label="Education" className="rounded-3xl border border-line bg-surface p-7 md:p-9 lg:sticky lg:top-10">
            <p className="eyebrow mb-7 text-accent">Education</p>
            <ul className="space-y-8">
              {education.map((e) => (
                <li key={e.degree} className="border-l-2 border-navy pl-5">
                  <p className="font-serif text-3xl leading-tight text-fg">{e.degree}</p>
                  <p className="mt-1.5 text-body">{e.school}</p>
                  <p className="mt-1 text-sm text-muted">
                    {e.place} · {e.dates}
                    {"detail" in e && e.detail ? ` · ${e.detail}` : ""}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-9 border-t border-line pt-6">
              <p className="eyebrow mb-2 text-muted">Based in</p>
              <p className="text-fg">{profile.location}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
