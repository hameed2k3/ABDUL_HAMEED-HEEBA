import {
  AbsoluteFill,
  Img,
  Interactive,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { WelcomeBackdrop } from "../../../src/components/WelcomeBackdrop";
const limits = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.42, 0, 0.24, 1);
const asset = (name: string) => staticFile(`assets/images/${name}`);

/** The camera owns the motion; artwork layers stay registered to one surface. */
function CameraScene() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const wide = width > height;
  const W = wide ? 780 : 390;
  const H = (height / width) * W;
  const glide = interpolate(frame, [0.35 * fps, 1.9 * fps], [0, 1], {
    ...limits,
    easing: ease,
  });
  const rise = interpolate(frame, [1.9 * fps, 3.62 * fps], [0, 1], {
    ...limits,
    easing: ease,
  });
  const x = (W / 2 - W * 0.56 * glide) * (1 - rise) - (W / 2) * rise;
  const y = (H / 2 + H * 0.36 * glide) * (1 - rise) + (H / 2) * rise;
  const zoom = Math.exp(Math.log(1 + 0.55 * glide) * (1 - rise));
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: W,
        height: H,
        zoom: width / W,
      }}
    >
      <Interactive.Div
        name="Camera travel"
        style={{
          position: "absolute",
          left: W / 2,
          top: H / 2,
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          transform: `perspective(1400px) rotateX(${26 * glide * (1 - rise)}deg) rotateZ(${-3 * glide * (1 - rise)}deg) scale(${zoom}) translate3d(${-x}px,${-y}px,0)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -4 * W,
            top: -3 * H,
            width: 9 * W,
            height: 7 * H,
            backgroundColor: "#390b17",
            backgroundImage: `url("${asset("velvet-surface-v1.webp")}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            transform: "translateZ(-3px)",
          }}
        />
        <Img
          src={asset("velvet-surface-v1.webp")}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: W,
            height: H,
            objectFit: "cover",
            // Fade into a single continuous cloth surface as the camera leaves
            // the opening crop. Repeating a portrait tile exposes hard seams.
            maskImage:
              "linear-gradient(90deg,transparent,black 10%,black 90%,transparent),linear-gradient(transparent,black 10%,black 90%,transparent)",
            maskComposite: "intersect",
            transform: "translateZ(-1px)",
          }}
        />
        <Interactive.Div
          name="A and H wax seal"
          style={{
            position: "absolute",
            left: W / 2,
            top: H / 2,
            width: wide ? W * 0.18 : W * 0.45,
            aspectRatio: "1.5",
            translate: "-50% -50%",
            transform: "translateZ(2px)",
          }}
        >
          <Img
            src={asset("seal-matte-v1.webp")}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Interactive.Div>
        <Interactive.Div
          name="Ivory invitation surface"
          style={{
            position: "absolute",
            left: -W,
            top: 0,
            width: W,
            height: H,
            transformStyle: "preserve-3d",
            boxShadow: "2px 6px 12px #14020b60",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "#c8ac77",
              transform: "translateZ(-1px)",
            }}
          />
          <WelcomeBackdrop asset={asset} wide={wide} />
          <Interactive.Div
            name="Gold edge glint"
            style={{
              position: "absolute",
              right: W * 0.035,
              top: H * 0.25,
              width: 1,
              height: H * 0.7,
              background: "linear-gradient(transparent,#f6df99,transparent)",
              opacity: interpolate(
                frame,
                [0.5 * fps, 1.9 * fps, 2.7 * fps],
                [0, 0.7, 0],
                limits,
              ),
              transform: "translateZ(.5px)",
            }}
          />
        </Interactive.Div>
      </Interactive.Div>
    </div>
  );
}
export function EdgeToEdgeIntro() {
  // Remotion Img waits for every shared CSS background before recording a frame.
  return (
    <AbsoluteFill style={{ background: "#390b17", overflow: "hidden" }}>
      <div
        style={{
          visibility: "hidden",
          position: "absolute",
          width: 1,
          height: 1,
        }}
      >
        <Img src={asset("floral-corner-v1.webp")} />
        <Img src={asset("ivory-cotton-paper-v1.webp")} />
      </div>
      <CameraScene />
    </AbsoluteFill>
  );
}
