import { invitation, stationery } from "@/config/invitation";
import { WelcomeBackdrop } from "./WelcomeBackdrop";
import { MotionScene, SceneContent, MotionName } from "./InvitationMotion";
import "./floral-welcome.css";

export function FloralWelcome({ wide = false }: { wide?: boolean }) {
  return (
    <MotionScene
      kind="welcome"
      className="floral-welcome"
      labelledBy="invitation-title"
    >
      <WelcomeBackdrop wide={wide} />
      <SceneContent className="floral-welcome-words">
        <div className="floral-invocation">
          <p lang="ar" dir="rtl">
            {stationery.bismillah}
          </p>
          <p className="floral-meaning">
            In the name of Allah, the Most Compassionate,
            <br />
            the Most Merciful.
          </p>
        </div>
        <p className="floral-family-invite">
          Together with our families,
          <br />
          we invite you to the Nikah of
        </p>
        <h1 className="floral-couple" id="invitation-title">
          <MotionName delay={0.08}>
            <span className="floral-name">{invitation.couple.first}</span>
            <small>{invitation.qualifications.first}</small>
          </MotionName>
          <span className="floral-ampersand">— &amp; —</span>
          <MotionName delay={0.18}>
            <span className="floral-name">{invitation.couple.second}</span>
            <small>{invitation.qualifications.second}</small>
          </MotionName>
        </h1>
        <p className="floral-town">{invitation.hometown}</p>
        <a className="floral-scroll" href="#wedding-date">
          Scroll to our date<span aria-hidden="true">↓</span>
        </a>
      </SceneContent>
    </MotionScene>
  );
}
