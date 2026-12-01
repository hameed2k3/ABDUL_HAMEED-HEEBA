"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { introMedia, type IntroViewport } from "@/lib/intro-media";

export type InvitationPhase = "closed" | "opening" | "revealing" | "open";

type Props = {
  viewport: IntroViewport | null;
  fadeSeconds?: number;
  phase: InvitationPhase;
  reducedMotion: boolean;
  onStart: () => void;
  onRevealing: () => void;
  onComplete: () => void;
};

/** Frame-rendered velvet introduction with a matching floral welcome handoff. */
export function EnvelopeIntro({
  viewport,
  fadeSeconds = 0.2,
  phase,
  reducedMotion,
  onStart,
  onRevealing,
  onComplete,
}: Props) {
  const media = introMedia[viewport?.variant ?? "portrait"];
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const running = phase === "opening" || phase === "revealing";

  useEffect(() => {
    const overlay = root.current;
    const movie = video.current;
    if (!running || !overlay || !movie) return;
    let live = true;
    let revealed = false;
    let completed = false;
    let frameId = 0;
    let fallbackId = 0;
    let fade: Animation | undefined;
    const reveal = () => {
      if (!live || revealed) return;
      revealed = true;
      onRevealing();
    };
    const complete = () => {
      if (!live || completed) return;
      completed = true;
      reveal();
      onComplete();
    };
    const fast =
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      failed;
    if (fast) {
      movie.pause();
      setPlaying(false);
      reveal();
      try {
        fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 400,
          fill: "forwards",
        });
        void fade.finished.then(complete, () => {});
      } catch {
        overlay.classList.add("envelope-intro-fallback");
      }
      // Also covers an interrupted/unavailable fade animation.
      fallbackId = window.setTimeout(complete, 450);
    } else {
      const update = () => {
        if (!live) return;
        const duration = Number.isFinite(movie.duration) ? movie.duration : 4.3;
        const remaining = duration - movie.currentTime;
        if (remaining <= 0.8) {
          reveal();
        }
        if (remaining <= fadeSeconds) {
          const progress = Math.min(
            1,
            Math.max(0, 1 - remaining / fadeSeconds),
          );
          // The video's clock drives the crossfade, including after buffering.
          overlay.style.opacity = String(
            1 - progress * progress * (3 - 2 * progress),
          );
        }
        if (movie.ended) {
          complete();
          return;
        }
        frameId = requestAnimationFrame(update);
      };
      movie.addEventListener("ended", complete);
      frameId = requestAnimationFrame(update);
    }
    return () => {
      live = false;
      cancelAnimationFrame(frameId);
      window.clearTimeout(fallbackId);
      fade?.cancel();
      movie.removeEventListener("ended", complete);
    };
  }, [running, reducedMotion, failed, fadeSeconds, onRevealing, onComplete]);

  function open() {
    if (started.current) return;
    started.current = true;
    // Commit the tap-time viewport and source before play(), even if a resize
    // event has arrived before React has painted its responsive update.
    flushSync(onStart);
    if (
      reducedMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      failed
    )
      return;
    const movie = video.current;
    if (!movie) {
      setFailed(true);
      return;
    }
    // Both music and muted inline video begin within the same user gesture.
    void movie.play().catch(() => setFailed(true));
  }

  return (
    <div
      ref={root}
      className="envelope-intro"
      data-envelope-phase={phase}
      data-playing={playing}
      data-media-variant={viewport?.variant}
    >
      <button
        type="button"
        className="envelope-open-button"
        onClick={open}
        disabled={phase !== "closed" || !viewport}
        aria-label="Open Abdul Hameed and Heeba’s wedding invitation"
      >
        <span className="envelope-viewport" aria-hidden="true">
          <img
            className="envelope-poster"
            src={viewport ? media.poster : undefined}
            width={media.width}
            height={media.height}
            alt=""
            fetchPriority="high"
          />
          <video
            ref={video}
            className="envelope-movie"
            src={viewport ? media.src : undefined}
            poster={viewport ? media.poster : undefined}
            width={media.width}
            height={media.height}
            preload="auto"
            muted
            playsInline
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            onPlaying={() => setPlaying(true)}
            onError={() => setFailed(true)}
            onPause={() => {
              if (started.current && video.current && !video.current.ended) {
                setPlaying(false);
                setFailed(true);
              }
            }}
          />
          <span className="envelope-tap-hint">
            <span className="envelope-chevron" />
            <span>Tap to begin</span>
          </span>
        </span>
      </button>
      <span className="visually-hidden" role="status">
        {running ? "Opening your invitation…" : ""}
      </span>
    </div>
  );
}
