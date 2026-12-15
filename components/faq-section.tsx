const faqs = [
  { q: "What is Afrotesters?", a: "Afrotesters is an independent app-testing coordination service. We help developers organize real tester participation, communication and useful feedback for Google Play closed testing and custom app testing." },
  { q: "What is Google Play closed testing?", a: "Closed testing lets a developer share an unreleased app with a selected group of testers. Developers use the feedback and participation period to evaluate their app before applying for production access." },
  { q: "Why do some developers need 12 testers for 14 days?", a: "Eligible new personal Google Play developer accounts may need at least 12 testers to opt in continuously for 14 days before applying for production access. Requirements can depend on account eligibility and Google Play policy, so check the current Play Console guidance for your account." },
  { q: "What is included in the closed-testing service?", a: "The proposed engagement includes invitations for 12 testers, tester email details as agreed for setup, coordination across 14 consecutive days, a dedicated WhatsApp group, participation updates, feedback collection and appropriate participation evidence. Eligibility and scope are confirmed with you before work begins." },
  { q: "Will I receive feedback from testers?", a: "We help collect testers’ honest observations, usability feedback and bug reports where applicable, then organize updates so you can review them. The amount and type of feedback depends on the app, instructions and engagement." },
  { q: "Does Afrotesters guarantee production access or app publication?", a: "No. Google independently evaluates production-access applications and makes the final decision. Afrotesters does not guarantee approval, a Play Store publication, a particular test result or a specific volume of findings." },
  { q: "What is the free questions blueprint?", a: "Eligible customers who successfully complete a closed-testing engagement receive a free PDF blueprint with preparation guidance for answering questions when applying for production access. It is a preparation resource, not a guarantee of approval." },
  { q: "Can I request custom app testing?", a: "Yes. Tell us your app, tester quantity, timeframe and objectives. We can discuss a tailored scope for functional testing, usability observations or other feedback; pricing and availability depend on your requirements." },
  { q: "How can I become an Afrotesters tester?", a: "Use the tester community link to join our designated WhatsApp group, or contact the recruitment email if one is listed. Opportunities include project-specific instructions, and testers are expected to participate genuinely and share honest feedback." },
]

export function FAQSection() {
  return (
    <section className="section faq-section" id="faqs">
      <div className="wrap faq-layout">
        <div className="faq-intro"><span className="eyebrow">GOOD TO KNOW</span><h2>Questions, meet answers.</h2><p>Clear details help you decide whether coordinated testing fits your app.</p></div>
        <div className="faq-list">
          {faqs.map((item) => <details className="faq-item" key={item.q}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}
        </div>
      </div>
    </section>
  )
}
