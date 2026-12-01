"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { eventVenues, invitation, invitationAudio, stationery } from "@/config/invitation";
import { Countdown } from "./Countdown";
import { EnvelopeIntro, type InvitationPhase } from "./EnvelopeIntro";
import { ScratchDateReveal } from "./ScratchDateReveal";
import { ReferenceVenueMap, VenueDirectory } from "./ReferenceDetails";
import { ArabesqueDivider, PaperBorder } from "./StationeryOrnaments";

import { FloralWelcome } from "./FloralWelcome";

export function Invitation() {
  const [phase, setPhase] = useState<InvitationPhase>("closed");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const main = useRef<HTMLElement>(null);
  const entered = useRef(false);
  const entranceStarted = phase === "revealing" || phase === "open";
  const openingActive = phase === "opening" || phase === "revealing";
  const beginReveal = useCallback(() => setPhase((current) => current === "opening" ? "revealing" : current), []);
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
    return () => { document.body.style.overflow = previous; };
  }, [phase]);

  const isOpen = phase === "open";
  useEffect(() => {
    if (isOpen) return;
    const previous = history.scrollRestoration;
    history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => { history.scrollRestoration = previous; };
  }, [isOpen]);

  useEffect(() => {
    if (!entranceStarted) return;
    const elements = main.current?.querySelectorAll<HTMLElement>(".section-entrance");
    if (!elements) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.06, rootMargin: "0px 0px 32px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [entranceStarted]);

  useEffect(() => {
    if (!openingActive) return;
    const fallback = window.setTimeout(finishOpening, 6_500);
    return () => window.clearTimeout(fallback);
  }, [openingActive, finishOpening]);

  function startInvitation() {
    if (entered.current) return;
    entered.current = true;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (audio.current) {
      audio.current.volume = invitationAudio.volume;
      void audio.current.play().catch(() => {});
    }
    setPhase("opening");
  }

  function chooseVenue(index: number) {
    setSelectedVenue(index);
    document.getElementById("venue-map")?.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
  }

  return (
    <div className="invitation-root" data-phase={phase} data-reduced-motion={reducedMotion}>
      {invitationAudio.src && <audio ref={audio} src={invitationAudio.src} loop preload="none" />}
      <main ref={main} id="invitation" className="invitation-content" tabIndex={-1} inert={!isOpen} aria-label={`${invitation.couple.first} and ${invitation.couple.second} wedding invitation`}>
        <FloralWelcome />

        <section id="wedding-date" className="paper-section date-section" aria-labelledby="date-title">
          <PaperBorder />
          <div className="section-inner section-entrance">
            <p className="eyebrow">A day to remember</p>
            <h2 id="date-title">Reveal our wedding date</h2>
            <ArabesqueDivider />
            <p className="section-introduction">A little moment of joy,<br />sealed for you.</p>
            <ScratchDateReveal />
            <div className="countdown-wrap"><h3>Until our Nikah</h3><Countdown /></div>
          </div>
        </section>

        <section className="paper-section schedule-section" aria-labelledby="schedule-title">
          <PaperBorder />
          <div className="section-inner section-entrance">
            <p className="eyebrow">Celebrate with us</p>
            <h2 id="schedule-title">The wedding day</h2>
            <ArabesqueDivider />
            <p className="section-introduction">{invitation.weekday}, {invitation.fullDate}</p>
            <ol className="celebration-schedule">
              {eventVenues.map((event, index) => <li key={event.label}>
                <span className="schedule-number" aria-hidden="true">0{index + 1}</span>
                <div className="schedule-details"><h3>{event.label}</h3><p>{event.name}</p></div>
                <p className="schedule-time">{event.time}</p>
              </li>)}
            </ol>
            <p className="small-note">We look forward to sharing this blessed day with you.</p>
          </div>
        </section>

        <section className="paper-section venues-section" aria-labelledby="venues-title">
          <PaperBorder />
          <div className="section-inner section-entrance">
            <p className="eyebrow">Join us in {invitation.hometown}</p>
            <h2 id="venues-title">Venues &amp; directions</h2>
            <ArabesqueDivider />
            <p className="section-introduction">Select a celebration to find your way.</p>
            <VenueDirectory selected={selectedVenue} onSelect={chooseVenue} />
            <div id="venue-map" className="venue-map-anchor"><ReferenceVenueMap selected={selectedVenue} onSelect={setSelectedVenue} /></div>
          </div>
        </section>

        <section className="paper-section blessings-section" aria-labelledby="blessings-title">
          <PaperBorder />
          <div className="section-inner section-entrance">
            <p className="eyebrow">With your prayers &amp; blessings</p>
            <h2 id="blessings-title">A beautiful beginning</h2>
            <ArabesqueDivider />
            <blockquote className="marriage-dua">
              <p className="arabic" lang="ar" dir="rtl">{stationery.marriageDua}</p>
              <p className="dua-meaning">May Allah bless you and unite you both in goodness.</p>
              <cite><a href="https://sunnah.com/abudawud:2130" target="_blank" rel="noopener noreferrer">Sunan Abi Dawud 2130 <span aria-hidden="true">↗</span></a></cite>
            </blockquote>
            <ArabesqueDivider />
            <p className="family-invitation">{invitation.welcome}</p>
            <p className="closing-wishes">With best wishes</p>
            <p className="family-message">{invitation.familyMessage}</p>
            <p>{invitation.hometown}</p>
            <p className="closing-names">{invitation.couple.first} <span>&amp;</span> {invitation.couple.second}</p>
          </div>
        </section>
      </main>
      {phase !== "open" && <EnvelopeIntro phase={phase} reducedMotion={reducedMotion} onStart={startInvitation} onRevealing={beginReveal} onComplete={finishOpening} />}
      <noscript><div className="noscript-message">Please enable JavaScript to open this invitation.</div></noscript>
    </div>
  );
}
