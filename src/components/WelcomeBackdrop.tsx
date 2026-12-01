/** Shared by the live welcome and the film; artwork contains no lettering. */
export function WelcomeBackdrop({
  asset = (name: string) => `/assets/images/${name}`,
  wide = false,
}: {
  asset?: (name: string) => string;
  wide?: boolean;
}) {
  const flowers = `url("${asset("floral-corner-v1.webp")}")`;
  return (
    <div
      aria-hidden="true"
      className="welcome-backdrop"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        backgroundColor: "#f7eedc",
        backgroundImage: `linear-gradient(#fff7e333,#fff7e333),url("${asset("ivory-cotton-paper-v1.webp")}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          color: "#b5975f",
          opacity: 0.65,
        }}
        fill="none"
      >
        <path
          d="M35 970V220C35 132 284 134 500 28c216 106 465 104 465 192v750Z"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M43 962V222C43 137 289 140 500 38c211 102 457 99 457 184v740Z"
          stroke="currentColor"
          strokeWidth=".5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div
        className="welcome-flower welcome-flower-first"
        style={{
          position: "absolute",
          top: "-2%",
          left: "-4%",
          width: wide ? "28%" : "46%",
          aspectRatio: "1",
          backgroundImage: flowers,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="welcome-flower welcome-flower-last"
        style={{
          position: "absolute",
          bottom: "-2%",
          right: "-4%",
          width: wide ? "28%" : "46%",
          aspectRatio: "1",
          backgroundImage: flowers,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          rotate: "180deg",
        }}
      />
    </div>
  );
}
