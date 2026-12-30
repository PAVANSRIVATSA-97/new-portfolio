import { contact, profile } from "@/data/content";
import { DotPortrait } from "../DotPortrait";
import { MotionToggle } from "../MotionToggle";
import { Reveal } from "../Reveal";
import { ArrowDown, ArrowUpRight, FileIcon, GitHubIcon } from "../icons";

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-5 pt-24 md:h-[100svh] md:min-h-[600px] md:px-10 md:pt-[6.5rem]"
    >
      {/* Top corner labels */}
      <div className="relative mx-auto flex w-full max-w-[110rem] items-start justify-between gap-4">
        <p className="eyebrow flex items-center gap-3 text-body">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          {profile.headline}
        </p>
        <p className="eyebrow hidden text-body md:block">Based in {profile.location}</p>
      </div>

      {/* Left column: section marker + focus areas (desktop) */}
      <div className="absolute left-5 top-1/3 hidden md:left-10 xl:block">
        <p className="eyebrow text-accent">01 / Hello</p>
        <p aria-hidden className="mt-10 text-2xl leading-none text-accent">+</p>
        <ul className="eyebrow mt-4 space-y-3 text-body">
          {profile.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>

      {/* Centre: portrait + name */}
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center pt-4 text-center">
        {/* On laptops/desktops the portrait takes whatever height is left,
            so the whole hero always fits on one screen. No frame: its edges
            fade into the background. */}
        <DotPortrait
          src={profile.photo}
          alt={profile.photoAlt}
          fallbackText={profile.initials}
          className="relative h-[40svh] min-h-[240px] w-full max-w-[900px] md:h-auto md:min-h-[140px] md:max-h-[520px] md:flex-1"
        />

        <p className="eyebrow relative -mt-3 mb-2 max-w-3xl px-2 text-[0.62rem] leading-relaxed text-body md:text-[0.7rem]">
          {profile.tagline}
        </p>

        <h1 className="relative font-serif text-[clamp(2.6rem,min(7vw,12svh),8.5rem)] leading-[0.95] tracking-[-0.045em] text-fg">
          {profile.firstName} <em className="text-accent">{profile.lastName}</em>
        </h1>

        <Reveal delay={0.3} className="mt-5 max-w-3xl lg:max-w-4xl">
          <p className="text-base leading-relaxed text-body md:text-[1.05rem]">{profile.shortBio}</p>
        </Reveal>

        <Reveal delay={0.45} className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-navy px-6 py-3.5 text-fg ring-1 ring-accent/30 transition hover:bg-[#28497f]"
          >
            <FileIcon className="h-4 w-4" />
            Resume
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-full border border-white/12 bg-surface px-6 py-3.5 text-fg transition hover:border-accent/40"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="#contact"
            className="group ml-1 flex items-center gap-4 border-b border-white/25 px-1 py-2 text-fg transition hover:border-accent"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>

      {/* Bottom bar */}
      <div className="relative mx-auto mt-6 flex w-full max-w-[110rem] items-center justify-between gap-4">
        <a href="#about" className="eyebrow flex items-center gap-3 border-l border-accent pl-4 text-body hover:text-fg">
          Scroll to discover
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
        <MotionToggle />
      </div>
    </section>
  );
}
