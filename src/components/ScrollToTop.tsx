"use client";

import { useEffect, useState } from "react";
import { useMotionPref } from "./MotionProvider";

// 1. A refresh always lands on the hero: stop the browser restoring the old
//    scroll position and drop any #section hash from the URL.
// 2. A floating "back to top" button appears once you've scrolled past the hero.
export function ScrollToTop() {
  const { motionOn } = useMotionPref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
    toTop();
    // The browser may still jump to a #hash after hydration; reset once more.
    const raf = requestAnimationFrame(toTop);
    const timer = window.setTimeout(toTop, 120);

    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: motionOn ? "smooth" : "auto" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={`fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-surface/90 text-fg shadow-lg shadow-black/40 backdrop-blur transition-all duration-300 hover:border-accent/60 hover:bg-navy md:bottom-8 md:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
