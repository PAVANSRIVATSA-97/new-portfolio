"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "motion/react";

type MotionPref = { motionOn: boolean; toggle: () => void };

const MotionContext = createContext<MotionPref>({ motionOn: true, toggle: () => {} });

export function useMotionPref() {
  return useContext(MotionContext);
}

// Tiny store over localStorage so the choice survives reloads.
const KEY = "motion";
const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const getSnapshot = () => localStorage.getItem(KEY) !== "off";
const getServerSnapshot = () => true;

// Site-wide "motion on/off" switch. Also respects the OS reduced-motion setting.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const motionOn = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? "on" : "off";
  }, [motionOn]);

  const toggle = () => {
    localStorage.setItem(KEY, motionOn ? "off" : "on");
    listeners.forEach((fn) => fn());
  };

  return (
    <MotionContext.Provider value={{ motionOn, toggle }}>
      <MotionConfig reducedMotion={motionOn ? "user" : "always"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}
