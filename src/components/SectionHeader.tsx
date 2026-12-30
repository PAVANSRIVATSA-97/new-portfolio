import { Reveal } from "./Reveal";

// "02 / About" label + large title. `emphasis` is rendered in the accent colour.
export function SectionHeader({
  index,
  label,
  title,
  emphasis,
  id,
}: {
  index: string;
  label: string;
  title: string;
  emphasis?: string;
  id: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-14">
      <p className="eyebrow mb-5 text-accent">
        {index} / {label}
      </p>
      <h2 id={id} className="font-serif text-4xl leading-[1] text-fg md:text-6xl">
        {title} {emphasis && <em className="text-accent/95">{emphasis}</em>}
      </h2>
    </Reveal>
  );
}
