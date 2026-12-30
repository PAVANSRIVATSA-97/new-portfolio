import { skillIcons, type Glyph } from "@/data/skillIcons";

// Simple outline glyphs for skills that have no published logo.
const glyphPaths: Record<Glyph, React.ReactNode> = {
  cloud: <path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17 8.5a4.75 4.75 0 0 1 .25 9.5H7Z" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  api: <path d="M4 12h4m8 0h4M8 8h8v8H8zM12 4v4m0 8v4" />,
  flow: <path d="M6 4v6a2 2 0 0 0 2 2h8a2 2 0 0 1 2 2v6M6 4H3m3 0h3M18 20h-3m3 0h3M12 12V8" />,
  check: <path d="M4 12.5 9 17.5 20 6.5" />,
  shield: <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />,
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6" />,
  table: <path d="M3.5 5h17v14h-17zM3.5 10h17M3.5 14.5h17M9 10v9" />,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" />,
  brain: (
    <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V7a3 3 0 0 0-3-3ZM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0" />
  ),
  users: <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6" />,
  doc: <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
  search: <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4" />,
  terminal: <path d="M3.5 4.5h17v15h-17zM7 9l3 3-3 3M12.5 15H17" />,
};

// Pick a brand colour that is readable on the dark background.
function readable(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum < 0.28 ? "var(--fg)" : `#${hex}`;
}

export function SkillLogo({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const icon = skillIcons[name];

  if (icon?.kind === "brand") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden className={className} style={{ fill: readable(icon.icon.hex) }}>
        <path d={icon.icon.path} />
      </svg>
    );
  }

  if (icon?.kind === "text") {
    return (
      <span
        aria-hidden
        className={`${className} flex items-center justify-center rounded-md bg-accent/15 text-[0.6rem] font-bold leading-none text-accent`}
      >
        {icon.text}
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} text-accent`}
    >
      {glyphPaths[icon?.kind === "glyph" ? icon.glyph : "code"]}
    </svg>
  );
}
