"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  useInView,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import * as m from "framer-motion/m";

const timing = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };
const MotionSettings = createContext({ active: false, reducedMotion: false });
const SceneProgress = createContext<MotionValue<number> | null>(null);

export function InvitationMotion({
  active,
  scrollEnabled,
  reducedMotion,
  children,
}: {
  active: boolean;
  scrollEnabled: boolean;
  reducedMotion: boolean;
  children: ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute("data-invitation-scroll");
    if (scrollEnabled && !reducedMotion)
      root.setAttribute("data-invitation-scroll", "enabled");
    else root.removeAttribute("data-invitation-scroll");
    return () => {
      if (previous === null) root.removeAttribute("data-invitation-scroll");
      else root.setAttribute("data-invitation-scroll", previous);
    };
  }, [scrollEnabled, reducedMotion]);
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
        <MotionSettings.Provider value={{ active, reducedMotion }}>
          {children}
        </MotionSettings.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

/** Sections stay mounted and keep their full layout height throughout scrolling. */
export function MotionScene({
  id,
  className,
  labelledBy,
  kind,
  children,
}: {
  id?: string;
  className: string;
  labelledBy: string;
  kind: "welcome" | "date" | "schedule" | "venues" | "blessings";
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { active, reducedMotion } = useContext(MotionSettings);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
    trackContentSize: true,
  });
  const clothY = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, 18]);
  const flowerY = useTransform(scrollYProgress, [0, 0.5, 1], [-12, 0, 12]);
  const flowerOffset = useMotionTemplate`${flowerY}px`;
  const [fits, setFits] = useState(false);
  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const measure = () =>
      setFits(
        section.getBoundingClientRect().height <=
          Math.round(window.visualViewport?.height ?? window.innerHeight) + 1,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <SceneProgress.Provider value={scrollYProgress}>
      <m.section
        ref={ref}
        id={id}
        aria-labelledby={labelledBy}
        className={`${className} motion-scene`}
        data-scene={kind}
        data-snap={fits && !reducedMotion ? "true" : "false"}
        style={
          {
            "--floral-drift": active && !reducedMotion ? flowerOffset : "0px",
          } as MotionStyle
        }
      >
        {kind !== "welcome" && (
          <m.div
            className="motion-material"
            aria-hidden="true"
            style={{ y: active && !reducedMotion ? clothY : 0 }}
          />
        )}
        {children}
      </m.section>
    </SceneProgress.Provider>
  );
}

/** One entrance per visit; scroll-linked travel pauses over the reading area. */
export function SceneContent({
  children,
  className,
  id,
  scrollLinked = true,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  scrollLinked?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const progress = useContext(SceneProgress);
  if (!progress) throw new Error("SceneContent needs a MotionScene");
  const { active, reducedMotion } = useContext(MotionSettings);
  const seen = useInView(ref, {
    once: true,
    amount: "some",
    margin: "0px 0px -24px 0px",
  });
  const [focused, setFocused] = useState(false);
  const travel = useTransform(progress, [0, 0.22, 0.78, 1], [24, 0, 0, -18]);
  const translate = useMotionTemplate`0px ${travel}px`;
  const settled = reducedMotion || focused || (active && seen);
  return (
    <m.div
      ref={ref}
      id={id}
      className={className}
      data-motion-content=""
      data-entered={settled}
      initial={false}
      animate={{ y: settled ? 0 : 24, opacity: settled ? 1 : 0.86 }}
      transition={{
        ...timing,
        delay: settled ? delay : 0,
        duration: reducedMotion ? 0 : timing.duration,
      }}
      style={{
        translate:
          active && !reducedMotion && scrollLinked ? translate : "none",
      }}
      onFocusCapture={() => setFocused(true)}
    >
      {children}
    </m.div>
  );
}

export function MotionName({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  const { active, reducedMotion } = useContext(MotionSettings);
  return (
    <m.span
      className="floral-person"
      initial={false}
      animate={{
        y: active && !reducedMotion ? 0 : reducedMotion ? 0 : 12,
        opacity: active || reducedMotion ? 1 : 0.9,
      }}
      transition={{
        ...timing,
        duration: reducedMotion ? 0 : 0.55,
        delay: reducedMotion ? 0 : delay,
      }}
    >
      {children}
    </m.span>
  );
}

export function MotionDateInsert({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null),
    seen = useInView(ref, { once: true, amount: 0.15 });
  const { active, reducedMotion } = useContext(MotionSettings);
  const settled = reducedMotion || (active && seen);
  return (
    <m.div
      ref={ref}
      className="date-insert"
      initial={false}
      animate={{ y: settled ? 0 : 16, scale: settled ? 1 : 0.97 }}
      transition={{ ...timing, duration: reducedMotion ? 0 : 0.65 }}
    >
      {children}
    </m.div>
  );
}

export function ProgrammeEntry({
  children,
  index,
}: {
  children: ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null),
    seen = useInView(ref, { once: true, amount: 0.15 });
  const { active, reducedMotion } = useContext(MotionSettings);
  const settled = reducedMotion || (active && seen);
  return (
    <m.li
      ref={ref}
      initial={false}
      animate={{ y: settled ? 0 : 18, opacity: settled ? 1 : 0.86 }}
      transition={{
        ...timing,
        delay: reducedMotion ? 0 : index * 0.08,
        duration: reducedMotion ? 0 : 0.55,
      }}
    >
      {children}
    </m.li>
  );
}

export function ProgrammeLine() {
  const ref = useRef<HTMLSpanElement>(null),
    seen = useInView(ref, { once: true, amount: "some" });
  const { active, reducedMotion } = useContext(MotionSettings);
  return (
    <m.span
      ref={ref}
      className="programme-thread"
      aria-hidden="true"
      initial={false}
      animate={{ scaleY: reducedMotion || (active && seen) ? 1 : 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.9, ease: timing.ease }}
    />
  );
}
