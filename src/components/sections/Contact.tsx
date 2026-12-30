import { contact, profile } from "@/data/content";
import { Reveal } from "../Reveal";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "../icons";

export function Contact() {
  const links = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, Icon: MailIcon, external: false },
    {
      label: "LinkedIn",
      value: contact.linkedin.replace(/^https?:\/\//, ""),
      href: contact.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: "GitHub",
      value: contact.github.replace(/^https?:\/\//, ""),
      href: contact.github,
      Icon: GitHubIcon,
      external: true,
    },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[110rem]">
        <Reveal>
          <p className="eyebrow mb-5 text-accent">07 / Contact</p>
          <h2 id="contact-title" className="max-w-4xl font-serif text-5xl leading-[0.95] text-fg md:text-7xl">
            Let&rsquo;s build something <em className="text-accent">useful.</em>
          </h2>
          <p className="mt-7 max-w-xl text-lg text-body">{profile.tagline}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <a
            href={`mailto:${contact.email}`}
            className="group inline-flex items-center gap-4 rounded-full bg-navy px-7 py-4 text-lg text-fg ring-1 ring-accent/30 transition hover:bg-[#28497f]"
          >
            Email me
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <ul className="grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {links.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-start gap-4 px-1 py-7 transition-colors hover:bg-surface md:px-6"
                >
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <span className="min-w-0">
                    <span className="eyebrow block text-[0.62rem] text-muted">{label}</span>
                    <span className="mt-1.5 block break-words text-fg group-hover:text-accent">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-muted">
            <PinIcon className="h-4 w-4" /> {contact.location}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
