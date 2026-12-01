# ABDUL_HAMEED-HEEBA

[![CI](https://github.com/hameed2k3/ABDUL_HAMEED-HEEBA/actions/workflows/ci.yml/badge.svg)](https://github.com/hameed2k3/ABDUL_HAMEED-HEEBA/actions/workflows/ci.yml)

Abdul Hameed & Heeba’s personalized wedding invitation.

**Live invitation:** [abdul-hameed-heeba.vercel.app](https://abdul-hameed-heeba.vercel.app)

Connected to Vercel with `main` as the production branch. Pushes to `main` deploy automatically.

Next.js 16.4.6, React 19 and TypeScript invitation redesigned as coordinated Nikah stationery: ivory cotton paper, Islamic geometric borders, burgundy wax and antique gold. Arabic is live RTL text in locally hosted Amiri. The archived Sacred Garden assets are no longer part of the page.

## Run locally

Requires Node.js 24.x (pinned in `.nvmrc` and `package.json`).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The same invitation is available at `/thesacredgarden`.

For a production server reachable from another device on the same network:

```sh
npm run build
npm start -- --hostname 0.0.0.0
```

Use the computer's Wi-Fi IPv4 address and port 3000.

## Personalized details

Edit `src/config/invitation.ts` for names, qualifications, date, events, venue names and map links. The countdown uses the Nikah instant with the explicit India Standard Time offset.

- Abdul Hameed, B.Tech and Heeba, M.Com.
- Sunday, 3 January 2027.
- Reception: 9:00 AM, Groom’s House, Adirampattinam.
- Nikah: 10:00 AM, Beach Street Masjid, Adirampattinam.
- Walima: 1:00 PM, Beach Street Madrasah, Adirampattinam.
- All three venue links are the exact Google Maps links supplied by the user; separate coordinates drive the framed embedded maps.

Three events appear in chronological order, with responsive schedule rows. Each event owns its venueKey; venue cards and map tabs derive from this mapping so labels, directions links and pins stay paired.

Dress code, gift information and RSVP were omitted at the user's request. The RSVP form is not mounted; `/api/rsvp` returns 404 while disabled. Its validation/delivery code remains dormant for a possible later request; setting a delivery environment variable alone does not expose a form.

## Stationery design and motion

Five responsive sections: formal Nikah invitation, scratch-to-reveal date and countdown, celebration schedule, selectable venues and map, then marriage du’a and family wishes. The hero's Scroll down link goes directly to the date section. Scratch, Enter, Space and the Reveal date button are supported; scrolling preserves the revealed state.

The accessible Tap to begin button starts a 4.3-second, 258-frame camera film. The edge-to-edge revision selects tall (1080 × 2340), portrait (1080 × 1920), or wide (1920 × 1080) media before playback. The smaller blended A & H seal rests on burgundy velvet; the camera glides toward the gold edge and rose, then rises into the floral welcome. The final 0.2 seconds fade into live website lettering. Matching backgrounds are shared between the Remotion composition and the responsive welcome. Media selection and scene height freeze during playback. Run `node tools/envelope-animation/render-rich.mjs` to render and verify all three films and their decoded first-frame posters locally. Rendering is excluded from Next.js and Vercel builds.

The preview is silent. Configure invitationAudio.src in src/config/invitation.ts only after the Baith recording is chosen; the existing tap gesture then starts it. No audio element is mounted while src is null. No media controls are displayed.

Reduced motion and playback failures use a short fade. An independent completion timeout releases the invitation if playback stalls. Tests and local browser evidence are recorded in docs/nikah-stationery-redesign.md.

The user authorized production release of the edge-to-edge redesign, Framer Motion transitions and Arabic Hijri date on 1 December 2026, following the local preview. Release through the GitHub pull request and passing CI. See the [design board and local checks](docs/edge-to-edge/review.md), [motion verification](docs/edge-to-edge/framer-motion.md) and [Arabic date basis](docs/edge-to-edge/arabic-date.md). Physical iPhone/Android devices were not attached during automated work.

## GitHub and Vercel production

Repository: [hameed2k3/ABDUL_HAMEED-HEEBA](https://github.com/hameed2k3/ABDUL_HAMEED-HEEBA). The application is at the repository root; use **Root Directory `.`**, not an `outputs/` subdirectory.

`vercel.json` selects Next.js, installs the locked dependencies with `npm ci`, and builds with `npm run build`. Node.js is pinned to 24.x. Keep the default Next.js output directory. Every push and pull request to `main` runs the GitHub Actions application type check, nine unit tests and production build on Linux, plus a separate type check for the isolated Remotion project. Remotion rendering is a local authoring step and is excluded from the Vercel build.

To connect the existing repository in the Vercel dashboard:

1. Import `hameed2k3/ABDUL_HAMEED-HEEBA` as a Next.js project named `abdul-hameed-heeba`.
2. Keep Root Directory `.` and the build settings from `vercel.json`.
3. Use `main` as the production branch. Once connected, pushes to `main` create production deployments; pull requests create previews.
4. No environment variables are required for this version. Vercel's production-domain variable supplies metadata URLs automatically. For a custom domain, optionally set `NEXT_PUBLIC_SITE_URL` to its complete HTTPS origin and redeploy.

The Vercel CLI can also deploy the project after account sign-in:

```sh
npx --yes vercel@66.6.0 login
npx --yes vercel@66.6.0 deploy --prod --project abdul-hameed-heeba --create-if-missing --yes
npx --yes vercel@66.6.0 link --project abdul-hameed-heeba --yes
npx --yes vercel@66.6.0 git connect https://github.com/hameed2k3/ABDUL_HAMEED-HEEBA.git --yes
```

The invitation needs no database or paid asset service. Hosting remains subject to the chosen Vercel plan's terms and limits. No local environment secrets, build output or dependencies are committed. Read the live deployment status in `docs/github-vercel-status.json`.
