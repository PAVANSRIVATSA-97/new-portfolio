import { skills, type SkillGroup } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Reveal } from "../Reveal";
import { SkillLogo } from "../SkillLogo";
import { skillIcons } from "@/data/skillIcons";

// Only show skills that have a real logo. The full list stays in content.ts,
// so a skill reappears as soon as a logo is added for it in skillIcons.ts.
const withLogos = (groups: SkillGroup[]): SkillGroup[] =>
  groups
    .map((g) => ({ ...g, items: g.items.filter((name) => skillIcons[name]?.kind === "brand") }))
    .filter((g) => g.items.length > 0);

// Strips with only a few skills sit still instead of sliding.
const MIN_FOR_MARQUEE = 6;

type StripItem = { type: "label"; text: string } | { type: "skill"; name: string };

// Flatten groups into one strip, with the group name as a small divider.
function toStrip(groups: SkillGroup[]): StripItem[] {
  return groups.flatMap((g) => [
    { type: "label" as const, text: g.label },
    ...g.items.map((name) => ({ type: "skill" as const, name })),
  ]);
}

function StripContent({ items, duplicate }: { items: StripItem[]; duplicate?: boolean }) {
  return (
    <ul className={`flex shrink-0 items-center gap-3 pr-3 ${duplicate ? "marquee-dup" : ""}`}>
      {items.map((item, i) =>
        item.type === "label" ? (
          <li key={`l-${i}`} className="eyebrow flex items-center gap-3 whitespace-nowrap px-3 text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item.text}
          </li>
        ) : (
          <li
            key={`s-${i}`}
            className="flex items-center gap-3 whitespace-nowrap px-4 py-3 text-[1.05rem] text-fg"
          >
            <SkillLogo name={item.name} className="h-6 w-6 shrink-0" />
            {item.name}
          </li>
        )
      )}
    </ul>
  );
}

function Strip({ groups, reverse }: { groups: SkillGroup[]; reverse?: boolean }) {
  const items = toStrip(groups);
  const skillCount = items.filter((i) => i.type === "skill").length;
  if (skillCount < MIN_FOR_MARQUEE) {
    return (
      <div className="mx-auto max-w-[110rem] overflow-x-auto px-5 py-1.5 md:px-10">
        <StripContent items={items} />
      </div>
    );
  }
  return (
    <div
      className="marquee py-1.5"
      data-reverse={reverse ? "" : undefined}
      style={{ "--marquee-duration": `${items.length * 3}s` } as React.CSSProperties}
    >
      <div className="marquee-track">
        <StripContent items={items} />
        <StripContent items={items} duplicate />
      </div>
    </div>
  );
}

function ToolkitTitle({ title }: { title: string }) {
  return (
    <div className="mx-auto mb-5 max-w-[110rem] px-5 md:px-10">
      <h3 className="font-serif text-3xl text-fg md:text-4xl">{title}</h3>
    </div>
  );
}

export function Skills() {
  const sw = withLogos(skills.software);
  // Salesforce skills have no published logos, so they keep their simple icons.
  const sf = skills.salesforce;

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-24 md:py-28">
      <div className="mx-auto max-w-[110rem] px-5 md:px-10">
        <SectionHeader id="skills-title" index="03" label="Skills" title="Two toolkits." emphasis="One builder." />
      </div>

      {/* Full list for screen readers (the moving strips are decorative copies) */}
      <div className="sr-only">
        {[
          { title: "Software", groups: sw },
          { title: "Salesforce", groups: sf },
        ].map((t) => (
          <div key={t.title}>
            <h3>{t.title}</h3>
            <dl>
              {t.groups.map((g) => (
                <div key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div aria-hidden>
        <Reveal>
          <ToolkitTitle title="Software" />
          <div className="space-y-3">
            <Strip groups={sw.slice(0, 3)} />
            <Strip groups={sw.slice(3)} reverse />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <ToolkitTitle title="Salesforce" />
          <Strip groups={sf} />
        </Reveal>
      </div>

      <Reveal delay={0.15} className="mx-auto mt-14 max-w-[110rem] px-5 md:px-10">
        <div className="rounded-3xl border border-line bg-surface p-7 md:p-9">
          <h3 className="eyebrow mb-4 text-accent">Practices</h3>
          <p className="font-serif text-2xl leading-snug text-fg md:text-3xl">{skills.practices.join(" · ")}</p>
        </div>
      </Reveal>
    </section>
  );
}
