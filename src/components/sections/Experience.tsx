import { experience } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Reveal } from "../Reveal";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[110rem]">
        <SectionHeader id="experience-title" index="05" label="Experience" title="Where I've" emphasis="worked." />

        <ol className="relative border-l border-line md:ml-[12rem]">
          {experience.map((job, i) => (
            <li key={job.role + job.org} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
              {/* Timeline marker */}
              <span
                aria-hidden
                className={`absolute -left-[6.5px] top-2 h-3 w-3 rounded-full border-2 ${
                  i === 0 ? "border-accent bg-navy" : "border-muted bg-bg"
                }`}
              />
              {/* Date + marker are static so the timeline never lags; only the details fade in */}
              <p className="eyebrow mb-3 text-[0.65rem] text-accent md:absolute md:-left-[12rem] md:top-1.5 md:mb-0 md:w-40 md:text-right">
                {job.dates}
              </p>
              <Reveal>
                <div className="xl:grid xl:grid-cols-[1fr_1.25fr] xl:gap-16">
                <div>
                  <h3 className="font-serif text-3xl leading-tight text-fg md:text-4xl">{job.role}</h3>
                  <p className="mt-1 text-body">
                    {job.org} <span className="text-muted">· {job.location}</span>
                  </p>
                  <p className="mt-4 max-w-3xl text-lg text-fg/90">{job.summary}</p>
                </div>
                <ul className="mt-4 max-w-3xl space-y-2.5 leading-relaxed text-body xl:mt-1">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
