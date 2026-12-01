# Follow the gold

The standalone review film is 1080 × 1920, 60 fps, 258 frames (4.3 seconds), silent H.264/yuv420p/BT.709 at CRF 20 with faststart. Render it from this directory with:

```powershell
npm run typecheck
npm run render:gold
```

Use `npm run render:gold -- --stills-only` for the five checkpoints. The renderer validates metadata and compares the poster's decoded RGB with the encoded first frame before staging both files on the phone review page.

Source composition is `src/FollowTheGold.tsx`. Its camera controls are targetX, targetY, zoom, tilt and roll. Glide runs from 0.35 to 1.9 seconds. The rise runs from 1.9 to 3.62 seconds. Welcome lettering enters from 3.42 to 4.02 seconds.

The camera starts at (455, 503), follows the border to (335, 626), then settles at the centre of the 390 × 693.333 design space. It begins at 2.55× magnification with a 44-degree paper angle and finishes at 1× directly overhead. CSS perspective and depth-separated paper, wax and shallow petal layers provide the parallax. The rose silhouette uses pixels from the reviewed floral artwork. The complete existing A & H seal remains one image.

Artwork is bundled locally under `src/gold-art`, copied from the reviewed design plates. Arabic, names, qualifications and town use the invitation configuration. Fonts are loaded before render using locally hosted Amiri, Ovo and Imperial Script. The film ends with typeset welcome text for standalone review.

Deliverables are placed in the sibling `outputs/follow-the-gold-review` directory, including five PNG checkpoints and render.json. The validated MP4 and WebP poster are copied to `outputs/nikah-design-study/review`, served at port 3010. The Next.js opener integration follows video review.

Official project-local skill is `.agents/skills/remotion-best-practices/SKILL.md`, version 4.0.547 from remotion-dev/skills. The existing Remotion packages remain pinned to 4.0.547.

## Velvet revision

Render the approved velvet opening with `npm run render:gold -- --velvet`. Its registered composition is FollowTheGoldVelvet. It produces follow-the-gold-v2.mp4 and its matching WebP cover under outputs/follow-the-gold-review/velvet-v2, then stages them on the phone review page.

The first frame uses the approved first-frame-velvet-blended-seal-v5.png artwork, bundled under src/gold-art/velvet-approved-v5.png. The softened seal and its fabric contact are part of that approved photographic plate. The camera starts overhead at 1× so the seal retains its approved screen size. It glides from (195, 346.667) toward (-25, 611.667), following the nearby edge of an invitation placed to the left of the velvet. The maximum 1.65× magnification occurs over the rose and paper, then the camera settles over the full invitation at (-195, 346.667). The final typography uses the same invitation data and local fonts.
