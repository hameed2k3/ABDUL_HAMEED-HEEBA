import {invitation, stationery} from "@/config/invitation";
import "./floral-welcome.css";

/** The printed artwork and proportions match the intro's settled frame. */
export function FloralWelcome() {
  return <section className="floral-welcome" aria-labelledby="invitation-title">
    <div className="floral-welcome-frame">
      <img className="floral-welcome-paper" src="/assets/images/welcome-floral-v1.webp" alt="" width={1080} height={1920} fetchPriority="high" />
      <div className="floral-invocation">
        <p lang="ar" dir="rtl">{stationery.bismillah}</p>
        <p className="floral-meaning">In the name of Allah, the Most Compassionate,<br />the Most Merciful.</p>
      </div>
      <p className="floral-family-invite">Together with our families,<br />we invite you to the Nikah of</p>
      <h1 className="floral-couple" id="invitation-title">
        <span className="floral-name">{invitation.couple.first}</span>
        <small>{invitation.qualifications.first}</small>
        <span className="floral-ampersand">— &amp; —</span>
        <span className="floral-name">{invitation.couple.second}</span>
        <small>{invitation.qualifications.second}</small>
      </h1>
      <p className="floral-town">{invitation.hometown}</p>
      <a className="floral-scroll" href="#wedding-date">Scroll to our date<span aria-hidden="true">↓</span></a>
    </div>
  </section>;
}
