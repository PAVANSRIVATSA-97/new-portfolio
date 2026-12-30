import { certifications, publication } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Reveal } from "../Reveal";
import { ArrowUpRight } from "../icons";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className="border-t border-line px-5 py-24 md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[110rem]">
        <SectionHeader id="certifications-title" index="06" label="Certifications" title="Credentials &" emphasis="research." />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {certifications.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow text-[0.62rem] text-accent">{c.issuer}</p>
                    {c.inProgress && (
                      <span className="eyebrow rounded-full border border-accent/40 px-2.5 py-1 text-[0.55rem] text-accent">
                        In progress
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-serif text-2xl leading-snug text-fg">{c.name}</p>
                  {c.date && <p className="mt-auto pt-4 text-sm text-muted">{c.date}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-6">
          <article className="rounded-3xl border border-accent/20 bg-[linear-gradient(135deg,rgba(31,58,104,0.35),transparent_60%)] p-7 md:p-10">
            <p className="eyebrow text-accent">
              Publication · {publication.venue} · {publication.year}
            </p>
            <h3 className="mt-4 max-w-3xl font-serif text-3xl leading-tight text-fg md:text-5xl">
              <em>{publication.title}</em>
            </h3>
            <p className="mt-4 max-w-2xl text-body">
              {publication.role}. {publication.summary}
            </p>
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-surface/60 px-5 py-3 text-[0.95rem] text-fg transition-colors hover:border-accent/60 hover:bg-navy"
            >
              Read the paper (PDF)
              <span className="sr-only">, opens in a new tab</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
