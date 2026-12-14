import { ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';
import { IllustrationFrame } from '@/components/ui/Illustrations';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { TESTER_STEPS } from '@/lib/content';
import { getTesterEmailHref, getTesterGroupUrl } from '@/lib/siteConfig';

export function TesterRecruitmentSection() {
  const testerGroup = getTesterGroupUrl();
  const testerEmail = getTesterEmailHref('Tester Application - Afrotesters');

  return (
    <section
      id="become-a-tester"
      className="border-b border-[#F2D3E1] bg-[#FDF4F7] py-12 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#C81E6A]">
              For Mobile App Testers
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
              Your Next App Testing Opportunity Starts Here.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#44506B]">
              Join the Afrotesters community and participate in real application testing. Help developers improve their mobile apps through genuine participation, honest feedback, and practical usability observations.
            </p>

            <ol className="mt-7 space-y-4">
              {TESTER_STEPS.map((step) => (
                <li key={step.stepNumber} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C81E6A] font-mono text-xs font-bold text-white tabular-nums">
                    {step.stepNumber}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#14213D]">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#44506B]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedLink
                href={testerGroup.href}
                isExternal={testerGroup.isExternal}
                eventName="tester_group_cta_clicked"
                eventLabel="homepage_join_tester_community"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#C81E6A] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#A61757] sm:w-auto"
              >
                <span>Join the Tester Community</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>

              {testerEmail.isConfigured ? (
                <TrackedLink
                  href={testerEmail.href}
                  isExternal
                  eventName="contact_email_clicked"
                  eventLabel="homepage_tester_email"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Recruitment</span>
                </TrackedLink>
              ) : (
                <Link
                  href="/become-a-tester"
                  className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white sm:w-auto"
                >
                  Learn About Testing
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <IllustrationFrame
              src="/images/african-testers-collaborating.jpg"
              alt="African mobile app testers collaborating around smartphones and taking usability notes"
              width={1200}
              height={900}
              maxWidthClass="max-w-[380px] sm:max-w-[440px] lg:max-w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
