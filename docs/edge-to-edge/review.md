# Rich edge-to-edge invitation — local review

Prepared 1 December 2026 on `feat/edge-to-edge-invitation`.

The intro and five sections fill the available browser width. Velvet, ivory cotton paper, two independent floral corners and live typography replace the inset portrait plates. Welcome content grows in normal flow; desktop reading areas are capped at 760px. Existing personal details, routes, event mappings and silent audio configuration remain intact.

## Design board

`design-board.webp` shows the intro, welcome, date, programme, venues, blessings and a wide welcome. It was composed before application changes. The editable board source and original PNG are in the sibling workspace folder `outputs/edge-to-edge-review`.

The velvet, floral corner and matte seal layers were prepared with the built-in image generation tool from the previously approved artwork. The requests preserved the burgundy and antique-gold A & H styling, removed the baked seal from the cloth, isolated the seal on transparency, and separated a rose/jasmine/gold-leaf corner from the paper. WebP encoding is the only subsequent raster conversion. The existing ivory paper is reused. Source hashes are recorded in `ASSET-SOURCES.json`.

## Intro authoring

`tools/envelope-animation/src/EdgeToEdgeIntro.tsx` keeps the approved camera glide and rise. Camera transforms are computed from a shared Remotion frame clock; camera motion is programmatic. Seal, paper and edge glint have separate Studio controls. The shared `WelcomeBackdrop` supplies both the final film surface and the live welcome. No names, Arabic or tap lettering are baked into the films.

Run `node tools/envelope-animation/render-rich.mjs --stills-only` for six checkpoints per composition, or omit the option to render and install all three films/posters. Rendering remains isolated from Next.js and Vercel. Each export is H.264/yuv420p, BT.709, CRF20, 60fps, 258 frames, 4.3 seconds, faststart, without audio. The script verifies dimensions, duration, frame count and exact decoded first-frame RGB equality with its lossless WebP poster.

| Variant | Dimensions | Initial viewport choice |
| --- | --- | --- |
| Tall | 1080 × 2340 | Portrait height/width > 1.95 |
| Portrait | 1080 × 1920 | Other portrait screens |
| Wide | 1920 × 1080 | Width ≥ height |

`useIntroViewport` owns one measurement and freezes it from opening through revealing. Media selection stays fixed during playback. The poster and film share a cover transform. Final crossfade uses the video's clock; text enters live. Screens whose live text requires a taller welcome use a 0.65-second dissolve after the camera settles; other screens retain the 0.2-second fade. This avoids snapping between differently cropped floral surfaces on short screens. A stable scrollbar gutter avoids the desktop page-width shift when scrolling unlocks. iPhone viewport-fit and safe-area padding are enabled.

## Browser review

Checked in the desktop app's Chromium browser with explicit responsive viewports. These are viewport checks, not physical iOS/Android results.

| Check | Result |
| --- | --- |
| 320 × 568 | No horizontal overflow or clipped text after correcting the date grid's intrinsic minimum width; content grows vertically |
| 390 × 844 and 390 × 900 | Full-screen intro, live welcome, 160px scratch surface, clear date/countdown |
| 844 × 390 landscape | No horizontal overflow; long sections flow and scroll |
| 768 × 1024 tablet | Five sections meet or exceed screen height; 38px Arabic and 16px explanatory text |
| 1440 × 900 desktop | Full-width materials, 760px welcome reading area, wide movie selected |
| Enter / Space | Both start the invitation |
| Repeated taps | Button disables after the first gesture; opening completes once |
| Resize during playback | Selected tall source and 900px scene stayed frozen when viewport height changed to 780px |
| Scratch | Pointer strokes revealed the date; alternative Reveal date button also worked; state persisted through scrolling/resizing |
| Maps | Reception, Nikah and Walima update label, coordinates, time and exact family-supplied directions link together |
| Arabic | Amiri loaded, right-to-left direction and joined letters verified visually |
| Audio and controls | No audio element while source is null; video controls absent; video removed once opened |
| Rejected playback | Temporary local fixture opened the invitation in 472ms |
| Reduced motion | Temporary fixture forcing the reduced-motion media-query result opened it in 483ms |
| Stalled playback | Temporary fixture withholding playback recovered via the independent timeout in 6518ms |

The temporary recovery fixture was removed from the application after review. Media checkpoints and export metadata are in the sibling `edge-to-edge-review/render` folder.

## Release gate

The initial review stage kept this revision local. On 1 December 2026 the user subsequently instructed “update production”, authorizing release of the reviewed invitation, Framer Motion transitions and Arabic Hijri date through passing GitHub CI. Physical iPhone Safari/Android Chrome devices were not attached; the viewport and interaction checks above are the available verification.

Both application and authoring type checks, all nine existing tests, the production build and Git whitespace validation passed locally. GitHub CI has not been run for this unpublished local branch.

A final production-build smoke check at the LAN address verified 320 × 568 portrait playback, completed handoff, equal client/scroll width and no browser warnings. The tap now captures and commits the current viewport synchronously before video.play(), including an immediate resize-and-tap, so a pending resize update cannot start the previous media format.
