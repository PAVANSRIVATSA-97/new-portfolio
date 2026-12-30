"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/content";
import { ArrowUpRight } from "./icons";

export function Nav() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50 px-3 pt-3 md:px-8 md:pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[110rem] items-center justify-between rounded-[1.6rem] border border-white/[0.07] bg-[#0d0e10]/80 py-2.5 pl-6 pr-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
      >
        <a
          href="#top"
          aria-label={`${profile.firstName} ${profile.lastName}, back to top`}
          className="font-serif text-2xl leading-none text-fg md:text-[1.7rem]"
        >
          {profile.initials}
          <span aria-hidden className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-[0.95rem] text-body transition-colors hover:text-fg">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="group hidden items-center gap-6 rounded-2xl border border-white/10 bg-surface-2 px-5 py-3 text-[0.95rem] text-fg transition-colors hover:border-accent/40 hover:bg-navy sm:flex"
          >
            Let&rsquo;s talk
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-2xl border border-white/10 bg-surface-2 px-4 py-3 text-sm text-fg lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="mx-auto mt-2 max-w-[110rem] rounded-[1.6rem] border border-white/[0.07] bg-[#0d0e10]/95 p-3 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col">
            {[...nav, { label: "Contact", href: "#contact" }].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 font-serif text-2xl text-fg hover:bg-surface-2"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
