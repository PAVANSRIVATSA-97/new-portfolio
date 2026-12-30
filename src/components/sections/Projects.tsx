import Image from "next/image";
import { projects, type Project } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Reveal } from "../Reveal";
import { siHuggingface } from "simple-icons";
import { GitHubIcon } from "../icons";
import { projectArt } from "../ProjectArt";

// `featured` projects get a full row; the rest are listed compactly under "More work".
const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

const pad = (n: number) => String(n).padStart(2, "0");

function Screenshot({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
        <Image
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
    );
  }
  if (project.art) {
    const Art = projectArt[project.art];
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
          <Art />
        </div>
      </div>
    );
  }
  // Placeholder until a screenshot is added in content.ts
  return (
    <div
      aria-hidden
      className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(31,58,104,0.55),transparent_60%)] transition-opacity duration-700 group-hover:opacity-70" />
      <span className="relative px-8 text-center font-serif text-[clamp(2.2rem,4.5vw,4.5rem)] leading-[0.95] text-fg/85">
        {project.title}
      </span>
      <span className="eyebrow absolute bottom-4 right-5 text-[0.58rem] text-muted">Screenshot coming soon</span>
    </div>
  );
}

const linkClass =
  "inline-flex items-center gap-2.5 rounded-full border border-white/12 px-5 py-2.5 text-sm text-fg transition hover:border-accent/50 hover:bg-navy";

// GitHub and/or live-demo buttons. Renders nothing if the project has neither.
function ProjectLinks({ project, className = "" }: { project: Project; className?: string }) {
  if (!project.github && !project.demo) return null;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {project.demo && (
        <a href={project.demo.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill={`#${siHuggingface.hex}`}>
            <path d={siHuggingface.path} />
          </svg>
          {project.demo.label}
          <span className="sr-only">: {project.title}</span>
          <span aria-hidden>↗</span>
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <GitHubIcon className="h-4 w-4" />
          View on GitHub
          <span className="sr-only">: {project.title}</span>
          <span aria-hidden>↗</span>
        </a>
      )}
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-x-4 gap-y-1.5">
      {items.map((s) => (
        <li key={s} className="eyebrow text-[0.62rem] text-accent">
          {s}
        </li>
      ))}
    </ul>
  );
}

function FeatureRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article className="group grid items-start gap-8 lg:items-center border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <Screenshot project={project} />
        </div>

        <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-serif text-sm text-muted">{pad(index + 1)}</span>
            <span className="h-px w-8 bg-line" aria-hidden />
            <p className="eyebrow text-[0.62rem] text-body">{project.kind}</p>
            {project.status && (
              <span className="eyebrow rounded-full border border-accent/40 px-2.5 py-1 text-[0.56rem] text-accent">
                {project.status}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-serif text-4xl leading-[1] text-fg md:text-5xl">{project.title}</h3>
          {project.description && <p className="mt-5 text-lg leading-relaxed text-body">{project.description}</p>}

          <div className="mt-6">
            <Stack items={project.stack} />
          </div>

          <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[0.95rem] leading-relaxed text-body">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <ProjectLinks project={project} className="mt-8" />
        </div>
      </article>
    </Reveal>
  );
}

function MoreRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow text-[0.6rem] text-muted">{project.kind}</p>
            {project.status && (
              <span className="eyebrow rounded-full border border-accent/40 px-2.5 py-1 text-[0.54rem] text-accent">
                {project.status}
              </span>
            )}
          </div>
          <h4 className="mt-2 font-serif text-2xl leading-tight text-fg md:text-3xl">{project.title}</h4>
        </div>
        <div className="md:col-span-7">
          {project.description && <p className="mb-3 text-lg leading-relaxed text-fg/90">{project.description}</p>}
          <ul className="space-y-2 leading-relaxed text-body">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <div className="mt-4">
            <Stack items={project.stack} />
          </div>
          <ProjectLinks project={project} className="mt-5" />
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[110rem]">
        <SectionHeader id="projects-title" index="04" label="Projects" title="Things I've" emphasis="built." />

        <div className="border-b border-line">
          {featured.map((p, i) => (
            <FeatureRow key={p.title} project={p} index={i} />
          ))}
        </div>

        {more.length > 0 && (
          <div className="mt-20">
            <h3 className="eyebrow mb-2 text-accent">More work</h3>
            <div className="border-b border-line">
              {more.map((p, i) => (
                <MoreRow key={p.title} project={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
