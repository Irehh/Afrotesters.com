import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Bug, Check, ClipboardCheck, MessageCircle, ShieldCheck, Smartphone, Users, Zap } from "lucide-react"
import { developerWhatsAppUrl, paths, siteConfig } from "@/lib/site-config"
import { HeroIllustration } from "@/components/hero-illustration"
import { FAQSection } from "@/components/faq-section"

const steps = [
  { title: "Tell us about your app", body: "Share your app, Play testing requirements or custom testing goals.", icon: Smartphone },
  { title: "Let’s plan the details", body: "Agree on scope, timeline, pricing and what useful participation looks like.", icon: ClipboardCheck },
  { title: "We get things organized", body: "We share the needed setup details and help coordinate your tester group.", icon: Users },
  { title: "Testing gets underway", body: "We organize communication and keep participation moving throughout the engagement.", icon: MessageCircle },
  { title: "Receive updates and feedback", body: "Review progress, tester observations and participation evidence as available.", icon: Check },
  { title: "Move forward with confidence", body: "Use what you learn to refine your app and plan your next development milestone.", icon: ArrowRight },
]

export function HomePageSections() {
  const whatsapp = developerWhatsAppUrl()
  const contactHref = whatsapp || paths.contact
  return <>
    <section className="hero-section">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> APP TESTING, MADE HUMAN</span>
          <h1>Your app deserves more than <em>just testers.</em></h1>
          <p className="hero-lede">Coordinated app testing. Real tester participation. Meaningful feedback.</p>
          <p className="hero-description">You&apos;ve built something worth testing. We help bring real people into the process, coordinate communication and organize feedback—so you can stay focused on building.</p>
          <div className="hero-actions"><Link className="button button-coral" href={contactHref}>Coordinate my app testing <ArrowUpRight size={17} /></Link><Link className="button button-outline" href={paths.testers}>Become a tester <ArrowRight size={16} /></Link></div>
          <p className="hero-footnote">A real, coordinated testing experience—not a list of email addresses.</p>
        </div>
        <HeroIllustration />
      </div>
      <a className="scroll-cue" href="#how-it-works"><span>See how it works</span><ArrowDown size={15} /></a>
    </section>

    <section className="pillars-section section" aria-labelledby="pillars-heading">
      <div className="wrap">
        <div className="section-heading centered"><span className="eyebrow">A BETTER WAY TO TEST</span><h2 id="pillars-heading">Good testing takes more than a download.</h2><p>We bring structure to the human side of testing, from first invitation to final feedback.</p></div>
        <div className="pillar-grid">
          <article className="pillar-card pillar-mint"><span className="pillar-icon"><Users size={22} /></span><h3>Coordinated app testing</h3><p>We help organize tester participation and keep communication from becoming another full-time job.</p><Link href={paths.process}>See the process <ArrowRight size={15} /></Link></article>
          <article className="pillar-card pillar-peach"><span className="pillar-icon"><Smartphone size={22} /></span><h3>Real tester participation</h3><p>People follow your testing instructions and engage with your app as part of a clear testing plan.</p><Link href={paths.closedTesting}>Explore closed testing <ArrowRight size={15} /></Link></article>
          <article className="pillar-card pillar-yellow"><span className="pillar-icon"><MessageCircle size={22} /></span><h3>Meaningful feedback</h3><p>Collect honest observations, usability feedback and bug reports where they apply to your goals.</p><Link href={paths.customTesting}>Explore custom testing <ArrowRight size={15} /></Link></article>
        </div>
      </div>
    </section>

    <section className="relief-section section">
      <div className="wrap relief-grid">
        <div className="relief-visual" aria-hidden="true">
          <div className="relief-sheet"><div className="sheet-top"><span>TESTING UPDATE</span><span className="sheet-check"><Check size={14} /></span></div><h3>Your testing,<br />in good hands.</h3><div className="sheet-line wide"/><div className="sheet-line short"/><div className="sheet-people"><span>A</span><span>K</span><span>M</span><small>Participation coordinated</small></div><div className="sheet-feedback"><MessageCircle size={17} /><span><b>Feedback gathered</b><small>Ready for your review</small></span><Check size={16} /></div></div>
          <span className="relief-spark spark-one">✳</span><span className="relief-spark spark-two">✳</span>
        </div>
        <div className="relief-copy"><span className="eyebrow">YOU BUILD. WE COORDINATE.</span><h2>Relax. Focus on building.</h2><p className="relief-lede">You&apos;ve built the app. Let us handle the testing coordination.</p><p>Share your application, testing requirements and plan. We&apos;ll help coordinate testers, organize communication and keep you informed as testing progresses.</p><ul className="check-list"><li><Check size={17} /> No need to chase every tester across social media</li><li><Check size={17} /> No need to coordinate each participant alone</li><li><Check size={17} /> Keep testing messages and updates organized</li><li><Check size={17} /> Collect useful feedback and progress observations</li></ul><p className="small-note">You remain responsible for providing your app build, test-track link, any required access, and clear testing instructions.</p><Link className="text-link" href={contactHref}>Coordinate my app testing <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>

    <section className="process-section section" id="how-it-works">
      <div className="wrap">
        <div className="section-heading process-heading"><span className="eyebrow">A CLEAR PATH, TOGETHER</span><h2>From “I need testers” to “I know what’s next.”</h2><p>We keep the experience straightforward, with communication at every step.</p></div>
        <div className="journey-grid">{steps.map((step, index) => { const Icon = step.icon; return <article className="journey-step" key={step.title}><div className="journey-marker"><span className="journey-number">{index + 1}</span><span className="journey-icon"><Icon size={19} /></span></div><h3>{step.title}</h3><p>{step.body}</p></article> })}</div>
        <div className="process-cta"><span>Ready when you are.</span><Link className="button button-navy" href={contactHref}>Let&apos;s talk about your app <ArrowUpRight size={16} /></Link></div>
      </div>
    </section>

    <section className="offer-section section">
      <div className="wrap">
        <div className="section-heading centered"><span className="eyebrow">FIND YOUR FIT</span><h2>Testing support that meets your app where it is.</h2><p>Start with a focused Play testing engagement or tell us what your project needs.</p></div>
        <div className="offer-grid">
          <article className="offer-card offer-featured"><div className="offer-top"><span className="offer-label">GOOGLE PLAY</span><span className="offer-icon"><Smartphone size={19} /></span></div><h3>14-day closed testing</h3><p className="offer-intro">Organized participation for eligible new personal developer accounts preparing for production access.</p><ul className="offer-list"><li><Check size={16} /> 12 tester invitations and setup details</li><li><Check size={16} /> 14 consecutive days of coordination</li><li><Check size={16} /> Dedicated WhatsApp communication</li><li><Check size={16} /> Participation updates and feedback</li></ul><p className="offer-disclaimer">Google’s 12 testers for 14 days requirement applies to eligible new personal accounts. Google independently decides production access.</p><Link className="button button-coral" href={contactHref}>Ask about closed testing <ArrowUpRight size={16} /></Link></article>
          <article className="offer-card offer-custom"><div className="offer-top"><span className="offer-label">MADE FOR YOUR GOALS</span><span className="offer-icon"><Bug size={19} /></span></div><h3>Custom app testing</h3><p className="offer-intro">A tailored testing plan when you need a different audience, timeframe or kind of feedback.</p><ul className="offer-list"><li><Check size={16} /> Flexible tester quantities and duration</li><li><Check size={16} /> Functional and usability observations</li><li><Check size={16} /> Bug reports where applicable</li><li><Check size={16} /> Coordinated participation updates</li></ul><p className="offer-disclaimer">Scope and pricing depend on your requirements. Tell us what you want to learn from testing.</p><Link className="button button-navy" href={whatsapp || paths.customTesting}>Discuss your testing needs <ArrowUpRight size={16} /></Link></article>
        </div>
        <div className="bonus-banner"><div className="bonus-stamp"><ShieldCheck size={24} /></div><div><span className="eyebrow">A LITTLE EXTRA FOR THE NEXT STEP</span><h3>Your testing doesn&apos;t end at day 14.</h3><p>Eligible customers who successfully complete closed testing receive a free questions blueprint to help prepare for the production-access application.</p></div><div className="blueprint-cover"><span>AFROTESTERS</span><div className="cover-mark"><Check size={20} /></div><b>Closed testing<br />questions blueprint</b><small>PREPARATION GUIDE</small></div></div>
      </div>
    </section>

    <section className="proof-section section">
      <div className="wrap proof-grid"><div><span className="eyebrow">CLEAR VISIBILITY, NOT GUESSWORK</span><h2>See the testing progress. Hear what testers noticed.</h2><p>Testing updates can bring participation status, feedback and usability observations together, so you can make informed decisions about what to improve.</p><ul className="check-list"><li><Check size={17} /> Participation updates throughout the engagement</li><li><Check size={17} /> Honest observations and usability feedback</li><li><Check size={17} /> Bug reports where testers identify them</li><li><Check size={17} /> Appropriate evidence of participation</li></ul></div><div className="report-card"><div className="report-heading"><span className="report-icon"><ClipboardCheck size={17} /></span><span><b>Testing progress</b><small>Illustrative example — not a client report</small></span><span className="report-status">IN PROGRESS</span></div><div className="report-row"><span>Participation check-in</span><b><span className="status-dot"/> Update available</b></div><div className="report-row"><span>Feedback summary</span><b><span className="status-dot status-mint"/> Being organized</b></div><div className="report-feedback"><span className="feedback-label">SAMPLE OBSERVATION</span><p>“The first-time sign-up felt clear. I wasn’t sure what to expect after tapping Continue.”</p><small>Illustrative tester feedback</small></div></div></div>
    </section>

    <section className="tester-section section"><div className="wrap tester-banner"><div className="tester-art" aria-hidden="true"><span className="tester-bubble bubble-a">A</span><span className="tester-bubble bubble-b">K</span><span className="tester-bubble bubble-c">M</span><div className="tester-phone"><Smartphone size={34}/><span><Check size={14}/></span></div></div><div className="tester-copy"><span className="eyebrow">FOR THE CURIOUS AND THE HELPFUL</span><h2>Your next app testing opportunity starts here.</h2><p>Join the Afrotesters community and participate in real app testing. Help developers improve their apps with genuine participation and honest feedback.</p><ol><li>Express interest and join the tester community</li><li>Hear about opportunities and project instructions</li><li>Participate and share your honest observations</li></ol>{siteConfig.testerGroupUrl ? <a className="button button-navy" href={siteConfig.testerGroupUrl} target="_blank" rel="noreferrer">Join the tester community <ArrowUpRight size={16} /></a> : <Link className="button button-navy" href={paths.testers}>Join the tester community <ArrowRight size={16} /></Link>}</div></div></section>

    <FAQSection />

    <section className="last-cta"><div className="wrap last-cta-inner"><span className="eyebrow">YOUR APP. REAL PEOPLE. A CLEARER NEXT STEP.</span><h2>Build the app. We&apos;ll help bring the testing together.</h2><p>Tell us what you&apos;re working on and what you need from testing.</p><Link className="button button-coral" href={contactHref}>Coordinate my app testing <ArrowUpRight size={17} /></Link><p className="google-note">Afrotesters is independent and is not affiliated with Google, Android or Google Play. Google makes its own production-access decisions.</p></div></section>
  </>
}
