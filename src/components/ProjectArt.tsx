// Illustrated covers for project rows (concept art, not app screenshots).
// Drawn as SVG so they stay sharp and match the site palette.
// Add a key here and set `art: "<key>"` on a project in content.ts.

const NAVY = "#1f3a68";
const ACCENT = "#8ea9db";
const FG = "#efece6";
const LINE = "rgba(255,255,255,0.08)";

function Frame({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor={NAVY} stopOpacity="0.75" />
          <stop offset="100%" stopColor="#0b0c10" stopOpacity="1" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke={LINE} strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="800" height="500" fill={`url(#${id}-glow)`} />
      <rect width="800" height="500" fill={`url(#${id}-grid)`} />
      {children}
    </svg>
  );
}

// RescuNet: a 10 km radius around an emergency, nearby volunteers linked in.
function RescuNetArt() {
  const helpers: [number, number][] = [
    [262, 170], [548, 150], [600, 300], [300, 360], [470, 395], [215, 280], [640, 200],
  ];
  const cx = 420, cy = 260;
  return (
    <Frame id="rn">
      {/* streets */}
      <g stroke="rgba(255,255,255,0.10)" strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M-20 320 C 160 300, 260 220, 420 260 S 700 330, 820 280" />
        <path d="M300 -20 C 320 120, 380 200, 420 260 S 470 420, 460 520" />
        <path d="M80 -20 L 230 520" strokeWidth="3" />
        <path d="M820 90 L 520 520" strokeWidth="3" />
      </g>
      {/* 10 km radius */}
      <circle cx={cx} cy={cy} r="190" fill={ACCENT} fillOpacity="0.04" stroke={ACCENT} strokeOpacity="0.45" strokeDasharray="6 8" />
      <circle cx={cx} cy={cy} r="120" fill="none" stroke={ACCENT} strokeOpacity="0.18" />
      <circle cx={cx} cy={cy} r="60" fill="none" stroke={ACCENT} strokeOpacity="0.28" />
      <text x={cx + 196} y={cy - 6} fill={ACCENT} fontSize="15" fontFamily="var(--font-space-grotesk)" letterSpacing="2">10 KM</text>
      {/* links to helpers */}
      {helpers.map(([x, y]) => (
        <line key={`l${x}`} x1={cx} y1={cy} x2={x} y2={y} stroke={ACCENT} strokeOpacity="0.35" strokeDasharray="3 6" />
      ))}
      {helpers.map(([x, y]) => (
        <g key={`h${x}`}>
          <circle cx={x} cy={y} r="13" fill="#0b0c10" stroke={ACCENT} strokeWidth="2" />
          <circle cx={x} cy={y - 3} r="3.5" fill={ACCENT} />
          <path d={`M${x - 6} ${y + 7} a6 6 0 0 1 12 0`} fill={ACCENT} />
        </g>
      ))}
      {/* emergency pin */}
      <circle cx={cx} cy={cy} r="34" fill="#e5484d" fillOpacity="0.18" />
      <circle cx={cx} cy={cy} r="20" fill="#e5484d" />
      <path d={`M${cx} ${cy - 9} v12 M${cx} ${cy + 7} v1`} stroke={FG} strokeWidth="4" strokeLinecap="round" />
      {/* alert card */}
      <g transform="translate(46 40)">
        <rect width="250" height="66" rx="14" fill="#111215" stroke="rgba(255,255,255,0.12)" />
        <circle cx="32" cy="33" r="12" fill="#e5484d" />
        <text x="56" y="29" fill={FG} fontSize="16" fontFamily="var(--font-space-grotesk)" fontWeight="600">Emergency nearby</text>
        <text x="56" y="49" fill={ACCENT} fontSize="12" fontFamily="var(--font-space-grotesk)" letterSpacing="1.5">VOLUNTEERS NOTIFIED</text>
      </g>
    </Frame>
  );
}

// PolyFile: files flowing through one converter.
function PolyFileArt() {
  const file = (x: number, y: number, label: string, rot: number, color: string) => (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M0 0 H76 L104 28 V136 H0 Z" fill="#111215" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <path d="M76 0 V28 H104" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
      <rect x="14" y="94" width="58" height="26" rx="6" fill={color} />
      <text x="43" y="112" textAnchor="middle" fill={FG} fontSize="13" fontWeight="700" fontFamily="var(--font-space-grotesk)" letterSpacing="1">{label}</text>
      <rect x="14" y="44" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.14)" />
      <rect x="14" y="58" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.10)" />
    </g>
  );
  return (
    <Frame id="pf">
      {/* inputs */}
      {file(70, 90, "JPG", -8, "#3a6ea5")}
      {file(110, 270, "PNG", 6, "#2f7d6d")}
      {/* flow lines */}
      <g fill="none" stroke={ACCENT} strokeOpacity="0.5" strokeWidth="2" strokeDasharray="4 7">
        <path d="M200 170 C 280 170, 300 245, 360 250" />
        <path d="M230 330 C 290 330, 310 260, 360 255" />
        <path d="M480 250 C 540 250, 560 200, 600 190" />
      </g>
      {/* converter hub: 25 tools as a 5x5 dot grid */}
      <circle cx="420" cy="252" r="72" fill="#0b0c10" stroke={ACCENT} strokeOpacity="0.6" strokeWidth="2" />
      {Array.from({ length: 25 }, (_, i) => (
        <circle
          key={i}
          cx={420 - 36 + (i % 5) * 18}
          cy={252 - 36 + Math.floor(i / 5) * 18}
          r="4.5"
          fill={i === 12 ? FG : ACCENT}
          fillOpacity={i === 12 ? 1 : 0.55}
        />
      ))}
      <text x="420" y="356" textAnchor="middle" fill={ACCENT} fontSize="14" fontFamily="var(--font-space-grotesk)" letterSpacing="3">25 FILE TOOLS</text>
      {/* output PDF with a signature */}
      <g transform="translate(590 110)">
        <path d="M0 0 H104 L140 36 V196 H0 Z" fill="#16181d" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        <path d="M104 0 V36 H140" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        <rect x="18" y="50" width="96" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
        <rect x="18" y="66" width="80" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
        <rect x="18" y="82" width="90" height="6" rx="3" fill="rgba(255,255,255,0.12)" />
        {/* drag-and-resize signature box */}
        <rect x="16" y="110" width="108" height="44" rx="4" fill="none" stroke={ACCENT} strokeDasharray="4 4" />
        <path d="M26 140 c10 -22 18 -22 20 -4 c2 14 10 -18 18 -12 c6 4 4 16 12 10 c8 -6 14 -12 24 -6" fill="none" stroke={FG} strokeWidth="2.5" strokeLinecap="round" />
        {[[16, 110], [124, 110], [16, 154], [124, 154]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill={ACCENT} />
        ))}
        <rect x="18" y="166" width="58" height="22" rx="5" fill="#b5443b" />
        <text x="47" y="182" textAnchor="middle" fill={FG} fontSize="12" fontWeight="700" fontFamily="var(--font-space-grotesk)" letterSpacing="1">PDF</text>
      </g>
    </Frame>
  );
}

// Emotion analysis: one sentence, several emotions at once (multi-label).
function EmotionArt() {
  // Illustrative bar lengths only; no scores are shown.
  const bars: [string, number][] = [
    ["joy", 0.88],
    ["excitement", 0.72],
    ["gratitude", 0.5],
    ["surprise", 0.34],
    ["nervousness", 0.14],
  ];
  return (
    <Frame id="em">
      {/* input sentence */}
      <g transform="translate(60 56)">
        <rect width="680" height="70" rx="16" fill="#111215" stroke="rgba(255,255,255,0.12)" />
        <text x="28" y="44" fill={FG} fontSize="22" fontFamily="var(--font-inter)">“We actually shipped it, thank you all!”</text>
      </g>
      {/* token -> model -> labels */}
      <path d="M400 130 V 168" stroke={ACCENT} strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4 6" />
      <g transform="translate(300 168)">
        <rect width="200" height="44" rx="22" fill={NAVY} stroke={ACCENT} strokeOpacity="0.5" />
        <text x="100" y="28" textAnchor="middle" fill={FG} fontSize="15" fontWeight="600" fontFamily="var(--font-space-grotesk)" letterSpacing="1">RoBERTa · sigmoid</text>
      </g>
      <path d="M400 212 V 240" stroke={ACCENT} strokeOpacity="0.6" strokeWidth="2" strokeDasharray="4 6" />
      {bars.map(([label, v], i) => {
        const y = 256 + i * 44;
        const on = v >= 0.3;
        return (
          <g key={label}>
            <text x="230" y={y + 17} textAnchor="end" fill={on ? FG : "rgba(239,236,230,0.4)"} fontSize="16" fontFamily="var(--font-inter)">{label}</text>
            <rect x="250" y={y + 4} width="330" height="16" rx="8" fill="rgba(255,255,255,0.06)" />
            <rect x="250" y={y + 4} width={330 * v} height="16" rx="8" fill={on ? ACCENT : "rgba(142,169,219,0.3)"} />
          </g>
        );
      })}
      {/* threshold line */}
      <line x1={250 + 330 * 0.3} y1="248" x2={250 + 330 * 0.3} y2="478" stroke={FG} strokeOpacity="0.35" strokeDasharray="3 5" />
      <g transform="translate(610 270)">
        <rect width="140" height="80" rx="14" fill="#111215" stroke="rgba(255,255,255,0.12)" />
        <text x="70" y="40" textAnchor="middle" fill={FG} fontSize="30" fontWeight="600" fontFamily="var(--font-space-grotesk)">28</text>
        <text x="70" y="62" textAnchor="middle" fill={ACCENT} fontSize="11" fontFamily="var(--font-space-grotesk)" letterSpacing="2">EMOTIONS</text>
      </g>
    </Frame>
  );
}

export const projectArt = {
  rescunet: RescuNetArt,
  polyfile: PolyFileArt,
  emotion: EmotionArt,
} as const;

export type ProjectArtKey = keyof typeof projectArt;
