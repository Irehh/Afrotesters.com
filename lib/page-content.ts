import { paths } from "@/lib/site-config"

export type PageContent = { title: string; description: string; eyebrow: string; intro: string; sections: { heading: string; body: string; bullets?: string[] }[]; cta: string; ctaHref: string }

export const contentPages: Record<string, PageContent> = {
  "google-play-closed-testing": {
    title: "Google Play Closed Testing Coordination | Afrotesters",
    description: "Get coordinated tester participation, communication and feedback for Google Play closed testing. Learn what the 14-day service includes and who the requirement applies to.",
    eyebrow: "GOOGLE PLAY CLOSED TESTING",
    intro: "A more organized way to bring people into your app’s closed test.",
    sections: [
      { heading: "What is Google Play closed testing?", body: "Google Play closed testing lets developers share an unreleased Android app with a selected group of testers. The developer gathers participation and feedback before applying for production access." },
      { heading: "Who may need 12 testers for 14 days?", body: "Eligible new personal Google Play developer accounts may need at least 12 testers to opt in continuously for 14 days before applying for production access. This requirement does not apply universally to every account. Verify your eligibility and current requirements in Play Console." },
      { heading: "What our coordination includes", body: "We help organize tester participation and communication across the testing period, then collect updates and observations so you can follow the engagement.", bullets: ["12 tester invitations for the stated eligible-account package", "14 consecutive days of coordination", "A dedicated WhatsApp communication group", "Participation updates and feedback collection", "Appropriate evidence of participation", "A free questions blueprint for eligible customers who successfully complete the engagement"] },
      { heading: "What you need to provide", body: "Developers remain responsible for their app build and test-track link, required access, and clear instructions describing what testers should explore. We confirm the scope and logistics with you before the engagement starts." },
      { heading: "Google makes the production-access decision", body: "Afrotesters does not guarantee production access, approval or app publication. Google independently reviews each application. The free questions blueprint is a preparation aid, not a guarantee of approval." },
    ], cta: "Discuss closed testing", ctaHref: paths.contact,
  },
  "custom-app-testing": {
    title: "Custom App Testing Services | Afrotesters",
    description: "Plan custom mobile app testing around your tester quantity, timeframe and feedback goals, with organized participation and communication.",
    eyebrow: "CUSTOM APP TESTING",
    intro: "Testing that fits the questions your team needs answered.",
    sections: [
      { heading: "When a custom testing plan makes sense", body: "If you need feedback beyond a standard closed-testing engagement, we can discuss a testing plan based on the stage of your app and what you want to learn." },
      { heading: "Choose a useful focus", body: "Custom engagements can be shaped around your audience and research questions. Possible focus areas include:", bullets: ["Functional journeys and expected behavior", "Usability and first impressions", "Bug identification where applicable", "Feedback on onboarding and key flows", "Different tester quantities or testing windows"] },
      { heading: "A clear scope before we begin", body: "Share your app build, access requirements, audience, timeframe and objectives. We’ll discuss a suitable scope, communication approach and pricing before confirming an engagement. Pricing depends on the requirements." },
    ], cta: "Discuss your testing needs", ctaHref: paths.contact,
  },
  "become-a-tester": {
    title: "Become an App Tester | Afrotesters",
    description: "Join the Afrotesters tester community, learn about app testing opportunities and help developers improve their apps with genuine participation and honest feedback.",
    eyebrow: "FOR TESTERS",
    intro: "Your next app testing opportunity starts here.",
    sections: [
      { heading: "What does an app tester do?", body: "Testers try an app using project-specific instructions, notice what feels clear or confusing, and share honest feedback. Genuine participation helps developers learn how their app works for real people." },
      { heading: "How to join", body: "Express interest through our tester community channel. When an opportunity is available, you’ll receive information about the app, requirements and instructions before deciding whether to participate.", bullets: ["Join the designated WhatsApp tester community", "Review opportunity details and project-specific requirements", "Follow the testing instructions provided", "Share honest observations and feedback"] },
      { heading: "A note on opportunities", body: "Testing availability and requirements vary by project. Joining the community does not guarantee a particular assignment or compensation. Any terms are shared with you for a specific opportunity before participation." },
    ], cta: "Join the tester community", ctaHref: paths.testers,
  },
  "how-it-works": {
    title: "How Coordinated App Testing Works | Afrotesters",
    description: "See how Afrotesters helps developers plan testing, organize participation, coordinate communication and receive progress updates and feedback.",
    eyebrow: "HOW IT WORKS",
    intro: "A clear path from your first conversation to useful feedback.",
    sections: [
      { heading: "1. Tell us about your app", body: "Contact us with your app, your Google Play testing requirements or custom testing objectives." },
      { heading: "2. Plan the testing", body: "We discuss the scope, package, timing, pricing and expectations before agreeing on the engagement." },
      { heading: "3. Get the setup organized", body: "After agreement, we share the necessary tester details and help organize the setup. You provide the app build, test-track link, access and testing instructions." },
      { heading: "4. Testing begins", body: "We help coordinate participation and communication through a dedicated WhatsApp group where appropriate." },
      { heading: "5. Receive updates and feedback", body: "Follow participation updates and review collected tester feedback, observations and appropriate evidence." },
      { heading: "6. Move forward with confidence", body: "Use what you learn to improve your app and prepare for your next milestone. Eligible closed-testing customers who successfully complete the engagement receive a free questions blueprint. Google independently decides production access." },
    ], cta: "Plan your testing", ctaHref: paths.contact,
  },
  about: {
    title: "About Afrotesters | Organized, Human App Testing",
    description: "Learn how Afrotesters makes app testing more organized by connecting developers with real participants, coordinated communication and structured feedback.",
    eyebrow: "ABOUT AFROTESTERS",
    intro: "Making app testing more organized, human and productive.",
    sections: [
      { heading: "The problem we help with", body: "Finding people to test an app is only one part of the work. Developers also need to organize instructions, track participation, keep communication moving and make sense of feedback." },
      { heading: "A coordinated testing experience", body: "Afrotesters is an independent mobile application testing service. We help developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication and structured feedback." },
      { heading: "What we believe", body: "Useful testing starts with clear expectations and genuine participation. We help make the process easier to follow while developers stay responsible for their app, test access and instructions." , bullets: ["Coordinated participation instead of disorganized recruitment", "Real people following project-specific testing instructions", "Honest feedback and useful observations", "Progress communication throughout the engagement"] },
      { heading: "Independent service", body: "Afrotesters is not affiliated with Google, Android or Google Play. Google independently evaluates production-access applications and makes all approval decisions." },
    ], cta: "Talk with Afrotesters", ctaHref: paths.contact,
  },
  contact: {
    title: "Contact Afrotesters | Coordinate App Testing",
    description: "Talk with Afrotesters about Google Play closed testing, custom mobile app testing or joining the tester community.",
    eyebrow: "LET’S TALK",
    intro: "Tell us what you’re building and what you need from testing.",
    sections: [
      { heading: "For developers", body: "Reach out about Google Play closed testing or a custom testing plan. It helps to include your app, target timeline, testing goal and any relevant access or track details. You can share access information securely after we have agreed the next step." },
      { heading: "For testers", body: "Join the tester community to learn about app testing opportunities, or email the recruitment address if one is configured. Project-specific requirements are shared before participation." },
      { heading: "What happens next", body: "We’ll discuss your requirements, clarify the scope and confirm whether the requested testing arrangement is a fit before beginning. Pricing and availability depend on the engagement." },
    ], cta: "Start a WhatsApp conversation", ctaHref: paths.contact,
  },
  resources: {
    title: "App Testing Resources | Afrotesters",
    description: "Explore practical app testing guidance from Afrotesters, including Google Play closed testing and ways to gather useful feedback.",
    eyebrow: "RESOURCES",
    intro: "Practical guidance for a more thoughtful testing process.",
    sections: [
      { heading: "Google Play closed testing", body: "Understand how a closed test helps developers evaluate an unreleased app, and check Play Console for the requirements that apply to your account." },
      { heading: "Preparing for production access", body: "Keep notes on the feedback you receive, the changes you make and how your app performs during testing. Google makes its own production-access decision; no third-party service can guarantee it." },
      { heading: "Collecting useful app feedback", body: "Give testers clear tasks, explain what kind of feedback is useful, and leave room for them to describe unexpected behavior. Specific, honest observations are more actionable than a general request to ‘test everything’." },
      { heading: "More resources are on the way", body: "We’re preparing practical, original guides on closed testing, tester participation and feedback. We’ll publish them here as they’re ready." },
    ], cta: "Ask us about testing", ctaHref: paths.contact,
  },
}
