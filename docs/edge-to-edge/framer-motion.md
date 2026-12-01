# Framer Motion page transitions

Implemented locally on `feat/edge-to-edge-invitation`, 1 December 2026. Production remains unchanged pending user phone review and approval.

`framer-motion` is pinned to 14.14.0 in the application lockfile. `InvitationMotion.tsx` supplies a shared LazyMotion/domAnimation scope and MotionConfig. All five scenes remain mounted in document flow. Their full-width materials move with section scroll progress; content rises into place over 600ms and travels gently at the viewport edges. Content stays at least 86% opaque before its first entrance, then stays fully readable. The middle reading area has no scroll-linked movement. The scratch insert and interactive map panel use entrance motion only, keeping their surfaces stable while guests interact.

The welcome names enter at 80/180ms offsets. The date insert settles from 97% scale, programme rows stagger by 80ms, the gold timeline draws once over 900ms, and venue/closing content follows the same easing. The previous CSS entrance observer, welcome keyframes, CSS timeline animation, and custom flower scroll listener have been replaced with Framer Motion. Shared Remotion artwork and the approved 4.3-second intro media are unchanged.

Native proximity snapping is enabled only after opening. A ResizeObserver marks only sections that fit the visible viewport as snap targets. Taller sections scroll freely. No wheel or touch gestures are intercepted. All hooks and observers clean up on unmount. The root snap attribute is restored on cleanup.

Reduced-motion settings disable content travel, scale, decorative parallax and snapping. All details and the complete timeline are shown settled. Scratch state and venue selection persist through reverse scrolling and viewport resizing.

## Local verification

- 390 × 844: welcome, date and schedule measured 844px and were snap targets. Venue and blessing sections measured 892px/1129px and stayed free-scrolling.
- 320 × 568: all five sections exceeded the viewport, so no section was a snap target. Client and scroll widths both measured 305px with the desktop browser's scrollbar gutter; no horizontal overflow.
- 1440 × 900: full-width materials and centered content retained; client and scroll widths both measured 1425px.
- Framer Motion styles observed before/after entrance: offscreen content started at 24px / 86% opacity and settled to no transform / full opacity. Programme rows and timeline reached their settled states. Scroll-linked material transforms changed independently across scenes as the page moved.
- Keyboard opening, Scroll to our date, date reveal, reverse scrolling and Nikah/Walima map switching worked. Revealed date and selected venue persisted through resizing.
- Temporary local fixture forced the reduced-motion media-query result. All content was fully opaque with no translate/transform, all snap targets were disabled, flower offsets were 0px, and the intro used its short fade. Framer Motion emitted its expected development-only reduced-motion notice. The fixture was removed afterward.
- Normal-motion browser review reported no errors or warnings.

These are Chromium viewport checks. Physical iPhone Safari/Android Chrome touch and browser-toolbar review remains with the user before release.

## References

- [Motion scroll animation](https://motion.dev/docs/react-scroll-animations)
- [LazyMotion](https://motion.dev/docs/react-lazy-motion)
- [Reduced-motion accessibility](https://motion.dev/docs/react-accessibility)

Both type checks, all nine existing tests, the production build and Git whitespace validation passed. The final build was served on 0.0.0.0:3000 and verified at the LAN address: intro duration 4.3 seconds, completed opening, five mounted scenes, active scroll coordination and a working date link, with no browser errors or warnings.
