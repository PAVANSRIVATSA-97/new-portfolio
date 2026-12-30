"use client";

import { useEffect, useRef } from "react";
import { useMotionPref } from "./MotionProvider";

type Dot = {
  tx: number; // target position (in the finished portrait)
  ty: number;
  r: number; // final radius — bigger = brighter
  sx: number; // scattered start position
  sy: number;
  delay: number; // seconds before this dot starts moving
  ex: number; // where the dot drifts to as the page is scrolled
  ey: number;
  lag: number; // 0..1, how late this dot starts breaking away on scroll
};

const DURATION = 1.5; // seconds each dot takes to fly in
const DOT_COLOR = "#efece6";
const DOT_ALPHA = 0.55; // the portrait sits behind the text, so keep it soft

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/**
 * Halftone dot portrait. The photo is redrawn as dots whose size follows
 * brightness. Dots gather from scattered positions into the face when the
 * page loads. After that the effect follows the scroll position: scrolling
 * down breaks the picture apart into drifting, fading dots while it stays
 * pinned on screen; scrolling back up re-forms it.
 * If the photo is missing, it draws the `fallbackText` (initials) instead.
 */
export function DotPortrait({
  src,
  alt,
  fallbackText,
  className,
}: {
  src: string;
  alt: string;
  fallbackText: string;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionOn } = useMotionPref();
  const motionRef = useRef(motionOn);

  useEffect(() => {
    motionRef.current = motionOn;
  }, [motionOn]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let startTime = 0;
    let totalTime = 0;
    let source: HTMLImageElement | HTMLCanvasElement | null = null;
    let isFallback = false; // true when showing the initials instead of a photo
    let scroll = 0; // smoothed scroll progress, 0..1
    let lastFrame = 0;
    let disposed = false;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canAnimate = () => motionRef.current && !reduced.matches;

    // ---- Build dot targets from the source image ----
    function build() {
      if (!source || !canvas || !ctx || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (!width || !height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Distance between dot centres: grows a little on big screens so the
      // dot count (and drawing cost) stays reasonable.
      const gap = clamp(width / 300, 3.6, 5.6);
      const cols = Math.floor(width / gap);
      const rows = Math.floor(height / gap);
      const offX = (width - cols * gap) / 2 + gap / 2;
      const offY = (height - rows * gap) / 2 + gap / 2;

      // Draw the source into a tiny canvas: one pixel per dot.
      const sample = document.createElement("canvas");
      sample.width = cols;
      sample.height = rows;
      const s = sample.getContext("2d", { willReadFrequently: true });
      if (!s) return;
      s.fillStyle = "#000";
      s.fillRect(0, 0, cols, rows);
      const sw = source instanceof HTMLImageElement ? source.naturalWidth : source.width;
      const sh = source instanceof HTMLImageElement ? source.naturalHeight : source.height;
      // "Contain" fit: the whole photo, centred, as tall as the area.
      // The fade below dissolves its edges so there is no visible box.
      const scale = Math.min(cols / sw, rows / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const ix = (cols - dw) / 2;
      const iy = (rows - dh) / 2;
      s.drawImage(source, ix, iy, dw, dh);
      const data = s.getImageData(0, 0, cols, rows).data;

      const maxR = gap * 0.56;
      const cx = width / 2;
      const cy = height / 2;
      const next: Dot[] = [];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          let lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
          lum = clamp((lum - 0.06) / 0.86); // a little extra contrast

          // Soft fade toward the photo's bottom and sides, so it melts
          // into the background instead of sitting in a rectangle.
          const fy = (y - iy) / dh;
          const fx = Math.abs((x - ix) / dw - 0.5) * 2;
          // (The initials placeholder only gets a light edge fade so the
          // letters stay whole.)
          const fade = isFallback
            ? smoothstep(0, 0.05, fy) * (1 - smoothstep(0.9, 1, fy)) * (1 - smoothstep(0.85, 1, fx))
            : smoothstep(0, 0.1, fy) * (1 - smoothstep(0.55, 1, fy)) * (1 - smoothstep(0.45, 1, fx));

          const r = maxR * Math.pow(lum * fade, 0.85);
          if (r < 0.35) continue;

          const tx = offX + x * gap;
          const ty = offY + y * gap;
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.max(width, height) * (0.45 + Math.random() * 0.8);
          // Scroll-away drift: outward from the centre, biased upward.
          const out = Math.atan2(ty - cy, tx - cx) + (Math.random() - 0.5) * 1.6;
          const drift = Math.max(width, height) * (0.12 + Math.random() * 0.5);
          next.push({
            tx,
            ty,
            ex: tx + Math.cos(out) * drift,
            ey: ty + Math.sin(out) * drift - height * (0.1 + Math.random() * 0.35),
            r,
            sx: cx + Math.cos(angle) * dist,
            sy: cy + Math.sin(angle) * dist,
            // Top of the face settles first, with some randomness.
            delay: Math.random() * 0.45 + (ty / height) * 0.35,
            // The bottom of the portrait fades first as you scroll.
            lag: clamp(Math.random() * 0.55 + (1 - ty / height) * 0.45),
          });
        }
      }
      dots = next;
      totalTime = 0.45 + 0.35 + DURATION;
    }

    // ---- Drawing ----
    function drawFinal() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.beginPath();
      for (const d of dots) {
        ctx.moveTo(d.tx + d.r, d.ty);
        ctx.arc(d.tx, d.ty, d.r, 0, Math.PI * 2);
      }
      ctx.globalAlpha = DOT_ALPHA;
      ctx.fillStyle = DOT_COLOR;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // How far the page has been scrolled away from the hero: 0 = top, 1 = gone.
    // It finishes before the bottom of the hero scrolls past the pinned picture.
    const scrollTarget = () => clamp(window.scrollY / (window.innerHeight * 0.55));

    // Keep the picture fixed on screen while the page scrolls, so the name
    // slides up over it as it fades. (Off when motion is off.)
    function pin() {
      if (!wrap) return;
      const y = canAnimate() ? Math.min(window.scrollY, window.innerHeight) : 0;
      wrap.style.transform = y ? `translate3d(0, ${y}px, 0)` : "";
    }

    function draw(t: number, s: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      if (s >= 0.999) return; // fully dissolved
      ctx.beginPath();
      for (const d of dots) {
        // Gather-in on load.
        const p = easeOutCubic(clamp((t - d.delay) / DURATION));
        let x = d.sx + (d.tx - d.sx) * p;
        let y = d.sy + (d.ty - d.sy) * p;
        let r = d.r * (0.35 + 0.65 * p);
        // Break apart with scroll: each dot drifts away and shrinks on its own
        // slightly staggered timing, so the picture dissolves gradually.
        const q = s > 0 ? easeInOut(clamp((s - d.lag * 0.5) / 0.5)) : 0;
        if (q > 0) {
          x += (d.ex - x) * q;
          y += (d.ey - y) * q;
          r *= 1 - 0.8 * q;
        }
        if (r < 0.2) continue;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.globalAlpha = DOT_ALPHA * (1 - 0.7 * s);
      ctx.fillStyle = DOT_COLOR;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // One loop drives both the load animation and the scroll effect.
    // It stops itself once nothing is moving, and restarts on scroll.
    function frame(now: number) {
      raf = 0;
      if (!ctx || disposed) return;
      pin();
      if (!canAnimate()) {
        drawFinal();
        return;
      }
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      const target = scrollTarget();
      // Ease toward the real scroll position so it feels smooth, not jumpy.
      scroll += (target - scroll) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - scroll) < 0.001) scroll = target;

      const t = (now - startTime) / 1000;
      draw(t, scroll);

      if (t < totalTime || scroll !== target) raf = requestAnimationFrame(frame);
    }

    function kick() {
      if (raf || disposed || !dots.length) return;
      lastFrame = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function play() {
      cancelAnimationFrame(raf);
      raf = 0;
      scroll = scrollTarget();
      startTime = performance.now();
      kick();
    }

    const onScroll = () => {
      pin();
      kick();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ---- Rebuild on resize ----
    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const rect = wrap.getBoundingClientRect();
        if (Math.abs(rect.width - width) < 1 && Math.abs(rect.height - height) < 1) return;
        build();
        startTime = -1e9; // already gathered; just redraw at the current scroll
        cancelAnimationFrame(raf);
        raf = 0;
        kick();
      }, 150);
    });

    // ---- Fallback: initials drawn in dots ----
    async function makeFallback() {
      await document.fonts.ready;
      const c = document.createElement("canvas");
      // Tight canvas around the letters so they fill the portrait area.
      c.width = 760;
      c.height = 420;
      const g = c.getContext("2d");
      if (!g) return null;
      const glow = g.createRadialGradient(380, 210, 20, 380, 210, 380);
      glow.addColorStop(0, "rgba(255,255,255,0.16)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = glow;
      g.fillRect(0, 0, 760, 420);
      const family =
        getComputedStyle(document.documentElement).getPropertyValue("--font-space-grotesk").trim() ||
        "sans-serif";
      g.fillStyle = "#fff";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = `700 300px ${family}`;
      g.fillText(fallbackText, 380, 215);
      return c;
    }

    function start(img: HTMLImageElement | HTMLCanvasElement) {
      if (disposed) return;
      source = img;
      build();
      play();
      ro.observe(wrap!);
    }

    const img = new Image();
    img.decoding = "async";
    img.onload = () => start(img);
    img.onerror = async () => {
      const fb = await makeFallback();
      if (fb) {
        isFallback = true;
        start(fb);
      }
    };
    img.src = src;

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [src, fallbackText]);

  return (
    <div ref={wrapRef} role="img" aria-label={alt} className={className ?? "relative"}>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
    </div>
  );
}
