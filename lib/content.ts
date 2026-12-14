import type { FaqItem, ProcessStep, ResourceArticleMeta, ServicePackage } from '@/types';

export const THREE_PILLARS = [
  {
    number: '01',
    title: 'Coordinated App Testing',
    description:
      'We organize and coordinate testing activities so developers do not have to recruit participants, chase daily check-ins, or manage every operational detail themselves.',
  },
  {
    number: '02',
    title: 'Real Tester Participation',
    description:
      'We focus on genuine people participating in application testing on real mobile devices, following project instructions and engaging naturally with your app.',
  },
  {
    number: '03',
    title: 'Meaningful Feedback',
    description:
      'We facilitate the structured collection of testing observations, usability feedback, bug reports, and participation updates throughout your testing phase.',
  },
] as const;

export const DEVELOPER_PACKAGES: ServicePackage[] = [
  {
    id: 'closed-testing',
    title: 'Google Play 14-Day Closed Testing',
    subtitle: 'For Android developers preparing eligible personal Play Console apps',
    audience: 'Android Developers',
    summary:
      'Structured tester coordination for the 14-day closed testing phase required for eligible new personal Google Play developer accounts, backed by dedicated WhatsApp communication and real feedback collection.',
    highlights: [
      '12 real testers coordinated for 14 consecutive days',
      'Tester email addresses provided for your Play Console closed test track',
      'Dedicated WhatsApp group for transparent testing coordination',
      'Regular participation updates and communication throughout the cycle',
      'Structured usability feedback and bug observations collected',
      'Clear evidence of participation summarizing the testing engagement',
      'FREE Post-Testing Questions Blueprint (PDF) on successful completion',
    ],
    ctaLabel: 'Organize 14-Day Closed Testing',
    href: '/google-play-closed-testing',
    disclaimer:
      'Applicable to eligible new personal Google Play developer accounts. Google independently reviews and decides all production-access applications; Afrotesters does not guarantee approval.',
  },
  {
    id: 'custom-testing',
    title: 'Custom App Testing',
    subtitle: 'Flexible scope beyond standard 14-day closed testing',
    audience: 'Product Teams & Solo Builders',
    summary:
      'Tailored mobile application testing engagements designed around your release schedule, feature set, tester count, and usability goals.',
    highlights: [
      'Custom tester quantities matched to your app scope',
      'Flexible testing duration from focused sprints to multi-week cycles',
      'Functional testing across core user flows and edge cases',
      'Usability testing and user experience observations',
      'Actionable bug identification with reproduction context',
      'Coordinated participant communication and progress summaries',
    ],
    ctaLabel: 'Discuss Your Testing Needs',
    href: '/custom-app-testing',
    disclaimer:
      'Pricing and project scope are agreed directly after reviewing your application, testing objectives, and timeline.',
  },
];

export const DEVELOPER_JOURNEY_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Tell Us About Your App',
    description:
      'Contact us through WhatsApp and share your app details, Google Play closed-testing requirements, or custom testing objectives.',
    detail: 'Share app context, platform track, and timeline.',
  },
  {
    stepNumber: 2,
    title: "Let's Plan Your Testing",
    description:
      'We discuss your requirements together and agree on the testing package, pricing, timeline, and participant expectations.',
    detail: 'Clear agreement with zero hidden surprises.',
  },
  {
    stepNumber: 3,
    title: 'We Get Things Organized',
    description:
      'Once agreed, we provide the required tester email addresses and help coordinate the closed or custom test setup.',
    detail: 'You configure access and share testing instructions.',
  },
  {
    stepNumber: 4,
    title: 'Testing Begins',
    description:
      'We organize communication through a dedicated WhatsApp group, coordinate active participation, and keep testing moving smoothly.',
    detail: 'No need to chase individual testers yourself.',
  },
  {
    stepNumber: 5,
    title: 'Receive Updates and Feedback',
    description:
      'Get regular testing progress updates, participation evidence, usability observations, and bug reports from real testers.',
    detail: 'Structured feedback organized for quick review.',
  },
  {
    stepNumber: 6,
    title: 'Move Forward with Confidence',
    description:
      'Complete your testing engagement, review your feedback summary, and prepare for your next milestone. Eligible closed-testing customers receive our free Post-Testing Questions Blueprint.',
    detail: 'Google independently makes the final production-access decision.',
  },
];

export const EXPERIENCE_HIGHLIGHTS = [
  'No need to individually chase testers across social media or forums',
  'No need to coordinate every participant setup detail alone',
  'No need to manage fragmented testing messages across dozens of DMs',
  'Receive organized updates on participation throughout the engagement',
  'Collect actionable feedback and real-world usability observations',
  'Keep visibility into progress while focusing on refining your app',
] as const;

export const WHY_AFROTESTERS_BENEFITS = [
  {
    title: 'Coordinated Testing Over Disorganized Recruitment',
    description:
      'Instead of scrambling to find random contacts one by one, you work with a structured coordination process built around accountability.',
  },
  {
    title: 'Real Tester Participation',
    description:
      'Genuine human testers install your app, follow your onboarding instructions, and interact with real user journeys on Android devices.',
  },
  {
    title: 'Meaningful Feedback',
    description:
      'Beyond checking an enrollment box, testers share usability notes, confusing screens, and bug observations you can actually fix.',
  },
  {
    title: 'Direct WhatsApp Communication',
    description:
      'Every project has straightforward WhatsApp communication so questions, build updates, and clarifications move quickly.',
  },
  {
    title: 'Testing Progress Visibility',
    description:
      'Stay informed with organized participation updates rather than wondering whether testers are actively engaging with your app.',
  },
  {
    title: 'Flexible Service Arrangements',
    description:
      'Choose the standard 14-day Google Play closed-testing coordination or scope a custom testing plan tailored to your product.',
  },
  {
    title: 'Reduced Administrative Burden',
    description:
      'You still provide your build, access, and testing instructions, while Afrotesters handles participant organization and follow-up.',
  },
  {
    title: 'Free Closed-Testing Questions Blueprint',
    description:
      'Eligible closed-testing customers receive a practical PDF guide to help prepare thoughtful answers for post-testing production access questions.',
  },
  {
    title: 'A Clear Path to Your Next Milestone',
    description:
      'Identify issues early and move toward release readiness with confidence—remembering that Google independently evaluates all Play Store submissions.',
  },
] as const;

export const TESTER_STEPS = [
  {
    stepNumber: 1,
    title: 'Express Interest',
    description:
      'Review what it means to participate as a responsible mobile app tester with Afrotesters.',
  },
  {
    stepNumber: 2,
    title: 'Join the WhatsApp Tester Community',
    description:
      'Enter our designated tester community channel where upcoming app testing cycles are announced.',
  },
  {
    stepNumber: 3,
    title: 'Receive Testing Opportunities',
    description:
      'See project briefs, device requirements, testing durations, and participation expectations before opting in.',
  },
  {
    stepNumber: 4,
    title: 'Follow Project Instructions',
    description:
      'Install the app via the official test link, explore key features genuinely, and respect developer confidentiality.',
  },
  {
    stepNumber: 5,
    title: 'Share Honest Feedback',
    description:
      'Provide clear usability observations, report bugs you encounter, and help developers ship better mobile apps.',
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    id: 'what-is-afrotesters',
    category: 'general',
    question: 'What is Afrotesters?',
    answer:
      'Afrotesters is an independent mobile application testing service that helps developers organize Google Play closed testing and custom app testing through real tester participation, coordinated communication, and meaningful feedback.',
  },
  {
    id: 'what-is-coordinated-testing',
    category: 'general',
    question: 'What is coordinated app testing?',
    answer:
      'Coordinated app testing means Afrotesters manages tester organization, dedicated group communication, participation tracking updates, and feedback collection—so you are not left chasing individual testers on your own.',
  },
  {
    id: 'what-is-closed-testing',
    category: 'closed-testing',
    question: 'What is Google Play closed testing?',
    answer:
      'Google Play closed testing is a pre-release testing track inside Google Play Console that lets developers share an Android app with a specific group of invited testers to gather feedback and verify readiness before applying for production access.',
  },
  {
    id: 'why-12-testers-14-days',
    category: 'closed-testing',
    question: 'Why do I need 12 testers for 14 days?',
    answer:
      'Google Play requires developers with eligible new personal developer accounts (created after November 13, 2023) to run a closed test with at least 12 opted-in testers continuously for 14 days before applying for production access. Requirements can vary by account type and Google Play policy updates.',
  },
  {
    id: 'how-provide-testers',
    category: 'closed-testing',
    question: 'How does Afrotesters provide testers?',
    answer:
      'Once we agree on your testing plan, Afrotesters supplies the required tester email addresses for your Google Play Console closed-test list or custom testing setup and coordinates genuine participant onboarding through a dedicated WhatsApp group.',
  },
  {
    id: 'how-coordination-works',
    category: 'general',
    question: 'How does the testing coordination process work?',
    answer:
      'You contact us on WhatsApp with your app details, agree on scope and timeline, add the provided tester emails and share your test link/instructions, and Afrotesters coordinates active participation, communication, and feedback reporting.',
  },
  {
    id: 'receive-feedback',
    category: 'general',
    question: 'Will I receive feedback from testers?',
    answer:
      'Yes. Collecting meaningful feedback is a core pillar of Afrotesters. Depending on your engagement, you receive usability observations, bug reports with reproduction context, and participation updates gathered from testers.',
  },
  {
    id: 'included-in-closed-package',
    category: 'closed-testing',
    question: 'What is included in the closed-testing package?',
    answer:
      'The Google Play 14-Day Closed Testing package includes 12 testers for 14 consecutive days, tester email addresses, full testing coordination, a dedicated WhatsApp group, participation updates, feedback collection, evidence of participation, and the free Post-Testing Questions Blueprint (PDF) upon successful completion.',
  },
  {
    id: 'what-is-blueprint',
    category: 'closed-testing',
    question: 'What is the free closed-testing questions blueprint?',
    answer:
      'It is a practical PDF resource containing preparation questions and structured guidance to help eligible closed-testing customers think through and prepare their answers when applying for Google Play production access after Day 14.',
  },
  {
    id: 'guarantee-approval',
    category: 'closed-testing',
    question: 'Does Afrotesters guarantee Google Play production approval?',
    answer:
      'No. Afrotesters is an independent testing service and is not affiliated with Google, Android, or Google Play. Google independently evaluates every production-access application based on app quality, testing engagement, and policy compliance.',
  },
  {
    id: 'custom-app-testing',
    category: 'custom-testing',
    question: 'Can I request custom app testing?',
    answer:
      'Yes. If your app needs a custom number of testers, flexible testing duration, focused functional checks, or deeper usability observations outside the standard 14-day closed test, we can scope a Custom App Testing arrangement via WhatsApp.',
  },
  {
    id: 'become-a-tester',
    category: 'testers',
    question: 'How can I become an Afrotesters tester?',
    answer:
      'Visit our Become a Tester page and click Join the Tester Community to enter our designated WhatsApp tester group. There you will see available testing opportunities, project instructions, and how to submit honest feedback.',
  },
];

export const RESOURCE_ARTICLES: ResourceArticleMeta[] = [
  {
    slug: 'google-play-closed-testing-guide',
    title: 'Understanding Google Play 14-Day Closed Testing Requirements',
    summary:
      'A practical breakdown of how closed testing works for eligible new personal Google Play accounts, what developers need to prepare, and how genuine tester feedback supports release readiness.',
    category: 'Google Play Closed Testing',
    readingTime: '6 min read',
    status: 'published',
    href: '/resources/google-play-closed-testing-guide',
  },
  {
    slug: 'prepare-for-google-play-production-access',
    title: 'How to Prepare for Google Play Production Access Questions',
    summary:
      'How to document real testing insights, app refinements, and closed-test learnings before submitting your production-access application.',
    category: 'Production Readiness',
    readingTime: 'Upcoming guide',
    status: 'upcoming',
  },
  {
    slug: 'why-genuine-tester-participation-matters',
    title: 'Why Genuine Tester Participation Matters More Than Raw Installs',
    summary:
      'Why active exploration, meaningful feedback, and iterative bug fixes protect app quality far better than passive opt-ins.',
    category: 'Testing Quality',
    readingTime: 'Upcoming guide',
    status: 'upcoming',
  },
  {
    slug: 'collect-useful-feedback-during-app-testing',
    title: 'How to Collect Useful Feedback During Mobile App Testing',
    summary:
      'Practical tips for writing clear test instructions so mobile testers uncover real usability friction and reproducible bugs.',
    category: 'Usability Testing',
    readingTime: 'Upcoming guide',
    status: 'upcoming',
  },
  {
    slug: 'common-mistakes-during-closed-testing',
    title: 'Common Mistakes Android Developers Make During Closed Testing',
    summary:
      'Avoid setup delays, unclear test builds, unaddressed feedback, and last-minute confusion during your 14-day testing window.',
    category: 'Best Practices',
    readingTime: 'Upcoming guide',
    status: 'upcoming',
  },
];
