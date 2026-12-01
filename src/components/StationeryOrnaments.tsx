/** Decoration stays outside the content's reading order. */
export function PaperBorder() {
  return <div className="paper-border" aria-hidden="true" />;
}

export function ArabesqueDivider() {
  return <svg className="arabesque-divider" viewBox="0 0 220 26" fill="none" aria-hidden="true">
    <path d="M0 13h73m74 0h73M77 13c13 0 20-10 33-10s20 10 33 10c-13 0-20 10-33 10s-20-10-33-10Z" stroke="currentColor" strokeWidth=".8" />
    <path d="m110 5 3.3 4.7 5.7.7-3.8 4.3.9 5.6-6.1-2-6.1 2 .9-5.6-3.8-4.3 5.7-.7Z" fill="currentColor" opacity=".75" />
  </svg>;
}

export function GeometricArch() {
  return <svg className="geometric-arch" viewBox="0 0 400 600" preserveAspectRatio="none" fill="none" aria-hidden="true">
    <path d="M12 588V180C12 103 124 100 200 12c76 88 188 91 188 168v408H12Z" stroke="currentColor" strokeWidth=".7" vectorEffect="non-scaling-stroke" />
    <path d="M20 580V181c0-71 111-76 180-157 69 81 180 86 180 157v399H20Z" stroke="currentColor" strokeWidth=".35" vectorEffect="non-scaling-stroke" />
    <path d="m200 4 5 8-5 8-5-8 5-8ZM5 588l7-7 7 7-7 7-7-7Zm376 0 7-7 7 7-7 7-7-7Z" fill="currentColor" />
  </svg>;
}
