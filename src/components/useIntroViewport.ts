"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { selectIntroVariant, type IntroViewport } from "@/lib/intro-media";
function measureViewport(): IntroViewport {
  const width = window.innerWidth;
  const height = Math.round(
    window.visualViewport?.height ?? window.innerHeight,
  );
  return { width, height, variant: selectIntroVariant(width, height) };
}
/** One snapshot owns media selection and the welcome's opening height. */
export function useIntroViewport(frozen: boolean) {
  const [viewport, setViewport] = useState<IntroViewport | null>(null);
  const locked = useRef(false);
  const captureViewport = useCallback(() => {
    const snapshot = measureViewport();
    locked.current = true;
    setViewport(snapshot);
    return snapshot;
  }, []);
  useEffect(() => {
    locked.current = frozen;
    if (frozen) return;
    const measure = () => {
      if (!locked.current) setViewport(measureViewport());
    };
    measure();
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, [frozen]);
  return { viewport, captureViewport };
}
