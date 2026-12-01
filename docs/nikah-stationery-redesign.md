# Nikah stationery redesign — local review

Status: the user approved website integration and production release on 1 December 2026. The release replaces the opener with the approved velvet v2 film and a live floral welcome matching its settled frame.

## Materials and layout

Ivory cotton paper is shared by all five responsive page sections and the envelope layers. A native SVG border combines eight-point geometry with small burgundy botanical sprigs on the intro, welcome and closing. Content-heavy sections use the matching geometric frame without florals to keep headings and countdown digits unobstructed. English uses Ovo, names use the existing Imperial Script, and Arabic uses locally hosted Amiri Regular. Each Arabic block has lang=ar and dir=rtl; no letter spacing is applied.

The welcome section contains a formal family invitation, names, qualifications and geometric arch. Scroll down links to the date section. A 160px mobile / 180px desktop scratch canvas uses the complete existing A & H artwork, with a visible Reveal date alternative and Enter/Space support. The date remains revealed while scrolling. The countdown targets the Nikah time in India Standard Time. Reception, Nikah and Walima retain their original details and exact supplied directions links.

## Intro

Native layers are authored in isolated Remotion 4.0.547. The approved front-facing rising flap is retained. From 2.1 seconds, a smooth camera push moves into the illuminated liner; the seal and every paper layer follow this same camera. The existing website crossfade starts during the final 0.8 seconds. Output is 1080×1920, 60fps, 258 frames, exactly 4.3 seconds; H.264/yuv420p/BT.709, CRF20, faststart, no audio track. The lossless WebP cover is extracted from the encoded first RGB frame.

Current assets: public/assets/media/envelope-opening-remotion-v7.mp4 and public/assets/images/envelope-poster-remotion-v7.webp. Existing v5 production assets remain available for rollback. The complete seal PNG has not been modified.

## Arabic references

Bismillah: https://quran.com/1/1

Marriage supplication: https://sunnah.com/abudawud:2130 (Arabic wording verified against the source; concise English meaning shown with a source link).

Amiri: https://github.com/aliftype/amiri — font and SIL OFL 1.1 license included under public/assets/fonts.

## Artwork provenance

New texture generated using the built-in image-generation tool. Original: docs/artwork/ivory-cotton-paper-v1.png. Delivery: public/assets/images/ivory-cotton-paper-v1.webp (WebP encoding only). Geometry and floral linework are native SVG, not generated text.

Prompt: Create a production texture asset, not a mockup: a flat perfectly front-on sheet of realistic warm ivory cotton rag wedding stationery paper filling the entire portrait 9:16 image edge to edge. Macro fine cotton fibers, subtly irregular grain, very soft diffuse warm neutral daylight with essentially uniform exposure. Quiet elegant off-white (#f5eddd), absolutely no writing, no text, no typography, no seal, no border, no geometry, no flowers, no objects, no fold lines, no gradients or dark vignette, no perspective. The grain should be tactile but low contrast so overlaid burgundy Arabic and English text remain perfectly legible. Intended to use this same seamless-looking paper surface for a coordinated Nikah invitation and separate moving envelope layers; keep surface consistent throughout. High resolution.

## Verification

Both TypeScript checks passed, all nine existing tests passed, and the production build passed. The temporary QA fixture was removed before the final build. Local Chromium review covered 390×844, 320×568, 844×390 and 1440×900, with no horizontal overflow. Pointer scratching, Enter/Space and the Reveal date alternative worked; revealed state persisted when scrolling and resizing. All three map pins and supplied directions links were checked. Arabic joining and RTL layout were visually reviewed at narrow and desktop widths. Preview contains no audio element and no native video controls.

Encoded media verification: exactly 4.3 seconds / 258 frames at 60fps; 1080×1920 H.264, yuv420p, BT.709, no audio; moov precedes mdat. Decoded RGB cover matches the first video frame byte for byte. The complete seal hash is unchanged. See nikah-intro-verification.json.

Opening began its final reveal at about 3.53s and completed at about 4.33s in local Chromium (host observations include UI-call overhead). Repeated taps are disabled. Rejected playback recovered in about 0.50s, reduced motion in about 0.46s, interrupted playback completed safely, and a stalled video released the actual invitation via the independent timeout at about 6.61s.

Browser screenshots and detailed observations are saved in the sibling workspace outputs/nikah-stationery-review directory. Real iPhone Safari and Android Chrome review remains a device check for the user; responsive Chromium is not a substitute for those devices. GitHub CI is deferred because this iteration must remain local.
