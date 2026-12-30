"use client";

import { useMotionPref } from "./MotionProvider";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { motionOn, toggle } = useMotionPref();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!motionOn}
      className={`eyebrow flex items-center gap-2.5 rounded-lg border border-white/10 bg-surface px-4 py-3 text-[0.65rem] text-body transition-colors hover:text-fg ${className}`}
    >
      <span aria-hidden className="flex gap-[3px]">
        {motionOn ? (
          <>
            <span className="h-3 w-[3px] rounded-sm border border-current" />
            <span className="h-3 w-[3px] rounded-sm border border-current" />
          </>
        ) : (
          <span className="h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-current" />
        )}
      </span>
      Motion {motionOn ? "on" : "off"}
    </button>
  );
}
