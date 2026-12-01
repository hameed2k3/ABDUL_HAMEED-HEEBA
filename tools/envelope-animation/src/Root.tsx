import { Composition } from "remotion";
import { EnvelopeOpening } from "./EnvelopeOpening";
import { FollowTheGold } from "./FollowTheGold";
import { EdgeToEdgeIntro } from "./EdgeToEdgeIntro";

export function Root() {
  return (
    <>
      <Composition
        id="RichIntroTall"
        component={EdgeToEdgeIntro}
        width={1080}
        height={2340}
        fps={60}
        durationInFrames={258}
      />
      <Composition
        id="RichIntroPortrait"
        component={EdgeToEdgeIntro}
        width={1080}
        height={1920}
        fps={60}
        durationInFrames={258}
      />
      <Composition
        id="RichIntroWide"
        component={EdgeToEdgeIntro}
        width={1920}
        height={1080}
        fps={60}
        durationInFrames={258}
      />
      <Composition
        id="AHEnvelopeOpening"
        component={EnvelopeOpening}
        width={1080}
        height={1920}
        fps={60}
        durationInFrames={258}
      />
      <Composition
        id="FollowTheGold"
        component={FollowTheGold}
        width={1080}
        height={1920}
        fps={60}
        durationInFrames={258}
      />
      <Composition
        id="FollowTheGoldVelvet"
        component={FollowTheGold}
        width={1080}
        height={1920}
        fps={60}
        durationInFrames={258}
        defaultProps={{ velvetOpening: true }}
      />
      <Composition
        id="FollowTheGoldFirstFrame"
        component={FollowTheGold}
        width={1080}
        height={1920}
        fps={60}
        durationInFrames={1}
        defaultProps={{ firstFrameStudy: true }}
      />
    </>
  );
}
