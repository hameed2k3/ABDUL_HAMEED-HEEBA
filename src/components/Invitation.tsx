"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  eventVenues,
  invitation,
  invitationAudio,
  stationery,
} from "@/config/invitation";
import { Countdown } from "./Countdown";
import { EnvelopeIntro, type InvitationPhase } from "./EnvelopeIntro";
import { ScratchDateReveal } from "./ScratchDateReveal";
import { ReferenceVenueMap } from "./ReferenceDetails";
import { ArabesqueDivider } from "./StationeryOrnaments";
import { useIntroViewport } from "./useIntroViewport";

import { FloralWelcome } from "./FloralWelcome";
import { ArabicWeddingDate } from "./ArabicWeddingDate";
import {
  InvitationMotion,
  MotionScene,
  SceneContent,
  MotionDateInsert,
  ProgrammeEntry,
  ProgrammeLine,
} from "./InvitationMotion";

export function Invitation() {
  const [phase, setPhase] = useState<InvitationPhase>("closed");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(0);
  const [handoffFade, setHandoffFade] = useState(0.2);
  const audio = useRef<HTMLAudioElement>(null);
  const main = useRef<HTMLElement>(null);
  const entered = useRef(false);
  const entranceStarted = phase === "revealing" || phase === "open";
  const openingActive = phase === "opening" || phase === "revealing";
  const { viewport, captureViewport } = useIntroViewport(openingActive);
  const beginReveal = useCallback(
    () =>
      setPhase((current) => (current === "opening" ? "revealing" : current)),
    [],
  );
  const finishOpening = useCallback(() => {
    setPhase("open");
    requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    if (phase !== "open") document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  const isOpen = phase === "open";
  useEffect(() => {
    if (isOpen) return;
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      history.scrollRestoration = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!openingActive) return;
    const fallback = window.setTimeout(finishOpening, 6_500);
    return () => window.clearTimeout(fallback);
  }, [openingActive, finishOpening]);

  function startInvitation() {
    if (entered.current) return;
    entered.current = true;
    const snapshot = captureViewport();
    // A short screen may need a taller live welcome to keep its text readable.
    // Dissolve after the camera settles so its floral crop cannot snap on handoff.
    const welcomeHeight =
      main.current?.firstElementChild?.getBoundingClientRect().height ?? 0;
    setHandoffFade(welcomeHeight > snapshot.height + 2 ? 0.65 : 0.2);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (audio.current) {
      audio.current.volume = invitationAudio.volume;
      void audio.current.play().catch(() => {});
    }
    setPhase("opening");
  }

  return (
    <InvitationMotion
      active={entranceStarted}
      scrollEnabled={isOpen}
      reducedMotion={reducedMotion}
    >
      <div
        className="invitation-root"
        data-phase={phase}
        data-reduced-motion={reducedMotion}
        style={
          viewport && !isOpen
            ? ({ "--scene-height": `${viewport.height}px` } as CSSProperties)
            : undefined
        }
      >
        {invitationAudio.src && (
          <audio ref={audio} src={invitationAudio.src} loop preload="none" />
        )}
        <main
          ref={main}
          id="invitation"
          className="invitation-content"
          tabIndex={-1}
          inert={!isOpen}
          aria-label={`${invitation.couple.first} and ${invitation.couple.second} wedding invitation`}
        >
          <FloralWelcome wide={(viewport?.width ?? 390) >= 800} />

          <MotionScene
            kind="date"
            id="wedding-date"
            className="paper-section date-section"
            labelledBy="date-title"
          >
            <SceneContent className="section-inner" scrollLinked={false}>
              <p className="eyebrow">A day to remember</p>
              <h2 id="date-title">Our wedding date</h2>
              <ArabesqueDivider />
              <MotionDateInsert>
                <ScratchDateReveal />
              </MotionDateInsert>
              <div className="countdown-wrap">
                <h3>Until our Nikah</h3>
                <Countdown />
              </div>
            </SceneContent>
          </MotionScene>

          <MotionScene
            kind="schedule"
            className="paper-section schedule-section"
            labelledBy="schedule-title"
          >
            <div className="programme-binding" aria-hidden="true" />
            <SceneContent className="section-inner">
              <p className="eyebrow">Order of celebration</p>
              <h2 id="schedule-title">The wedding day</h2>
              <ArabesqueDivider />
              <p className="section-introduction">
                {invitation.weekday}, {invitation.fullDate}
                <ArabicWeddingDate />
              </p>
              <div className="programme-list">
                <ProgrammeLine />
                <ol className="celebration-schedule">
                  {eventVenues.map((event, index) => (
                    <ProgrammeEntry key={event.label} index={index}>
                      <p className="schedule-time">
                        {event.time.split(" ")[0]}
                        <span>{event.time.split(" ")[1]}</span>
                      </p>
                      <span className="schedule-stud" aria-hidden="true" />
                      <div className="schedule-details">
                        <h3>{event.label}</h3>
                        <p>{event.name}</p>
                      </div>
                    </ProgrammeEntry>
                  ))}
                </ol>
              </div>
              <p className="small-note">{invitation.hometown}</p>
            </SceneContent>
          </MotionScene>

          <MotionScene
            kind="venues"
            className="paper-section venues-section"
            labelledBy="venues-title"
          >
            <div className="venues-heading">
              <SceneContent>
                <p className="eyebrow">Join us in {invitation.hometown}</p>
                <h2 id="venues-title">Venues &amp; directions</h2>
                <ArabesqueDivider />
              </SceneContent>
            </div>
            <SceneContent
              id="venue-map"
              className="venue-map-anchor"
              scrollLinked={false}
              delay={0.1}
            >
              <ReferenceVenueMap
                selected={selectedVenue}
                onSelect={setSelectedVenue}
              />
            </SceneContent>
          </MotionScene>

          <MotionScene
            kind="blessings"
            className="paper-section blessings-section"
            labelledBy="blessings-title"
          >
            <SceneContent className="section-inner blessings-arch">
              <p className="eyebrow">With your prayers &amp; blessings</p>
              <h2 id="blessings-title">A marriage du’a</h2>
              <ArabesqueDivider />
              <blockquote className="marriage-dua">
                <p className="arabic" lang="ar" dir="rtl">
                  {stationery.marriageDua}
                </p>
                <p className="dua-meaning">
                  May Allah bless you and unite you both in goodness.
                </p>
                <cite>
                  <a
                    href="https://sunnah.com/abudawud:2130"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sunan Abi Dawud 2130 <span aria-hidden="true">↗</span>
                  </a>
                </cite>
              </blockquote>
              <ArabesqueDivider />
              <p className="family-invitation">{invitation.welcome}</p>
              <p className="closing-wishes">With best wishes</p>
              <p className="family-message">{invitation.familyMessage}</p>
              <p>{invitation.hometown}</p>
              <p className="closing-names">
                {invitation.couple.first} <span>&amp;</span>{" "}
                {invitation.couple.second}
              </p>
            </SceneContent>
          </MotionScene>
        </main>
        {phase !== "open" && (
          <EnvelopeIntro
            viewport={viewport}
            fadeSeconds={handoffFade}
            phase={phase}
            reducedMotion={reducedMotion}
            onStart={startInvitation}
            onRevealing={beginReveal}
            onComplete={finishOpening}
          />
        )}
        <noscript>
          <div className="noscript-message">
            Please enable JavaScript to open this invitation.
          </div>
        </noscript>
      </div>
    </InvitationMotion>
  );
}
