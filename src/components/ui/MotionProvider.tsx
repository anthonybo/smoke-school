"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";

const KEY = "smoke-school:motion-paused";
const EVENT = "smoke-school:motion";

/** Fallback when storage is blocked: the switch still works for this visit, it just isn't remembered. */
let memory = false;

function read(): boolean {
  try {
    const stored = localStorage.getItem(KEY);
    return stored === null ? memory : stored === "1";
  } catch {
    return memory;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

interface MotionPause {
  paused: boolean;
  setPaused: (paused: boolean) => void;
}

const MotionPauseContext = createContext<MotionPause>({ paused: false, setPaused: () => {} });

/**
 * All motion is CSS (motion-safe: variants and a prefers-reduced-motion block), and the "Pause smoke" switch
 * stops the looping smoke (WCAG 2.2.2: anything moving for more than 5 s can be paused). The choice is
 * remembered, and mirrored on <html data-motion="paused"> so plain CSS animations obey it too.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Server render assumes playing; the stored choice applies right after hydration.
  const paused = useSyncExternalStore(subscribe, read, () => false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "playing";
  }, [paused]);

  const setPaused = useCallback((next: boolean) => {
    memory = next;
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      // Not remembered between visits; `memory` keeps it for this one.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return (
    <MotionPauseContext value={{ paused, setPaused }}>
      {children}
    </MotionPauseContext>
  );
}

export function useMotionPause(): MotionPause {
  return useContext(MotionPauseContext);
}
