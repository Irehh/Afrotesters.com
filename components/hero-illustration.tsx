import { Check, MessageCircle, Smartphone, Users } from "lucide-react"

export function HeroIllustration() {
  return (
    <div className="hero-art" role="img" aria-label="Illustration of app testers sharing feedback while a developer tracks progress">
      <div className="art-sun" />
      <div className="art-note note-top"><span className="note-icon"><Users size={17} /></span><span><b>Testers together</b><small>Coordinated, not scattered</small></span></div>
      <div className="phone-shell">
        <div className="phone-speaker" />
        <div className="phone-screen">
          <div className="screen-top"><span>App testing</span><span className="live-dot">Live</span></div>
          <div className="app-tile"><span className="app-tile-icon"><Smartphone size={20} /></span><b>Your app</b><small>Testing in progress</small></div>
          <div className="progress-title"><span>Participation</span><b>In progress</b></div>
          <div className="progress-track"><i /></div>
          <div className="tester-row"><span className="avatar avatar-one">A</span><span className="avatar avatar-two">K</span><span className="avatar avatar-three">M</span><span className="avatar avatar-four">T</span><small>Real people, real feedback</small></div>
          <div className="feedback-chip"><span><Check size={14} /></span> Feedback collected</div>
        </div>
      </div>
      <div className="art-note note-bottom"><span className="message-icon"><MessageCircle size={17} /></span><span><b>One clear update</b><small>Progress you can follow</small></span></div>
      <div className="art-person person-left"><span className="person-head"/><span className="person-body"/><span className="person-arm"/></div>
      <div className="art-person person-right"><span className="person-head"/><span className="person-body"/><span className="person-arm"/></div>
      <div className="art-floor" />
    </div>
  )
}
