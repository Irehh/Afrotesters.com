import { ArrowRight, Check, Users } from 'lucide-react';
import { IllustrationFrame } from '@/components/ui/Illustrations';
import { TrackedLink } from '@/components/ui/TrackedLink';
import { EXPERIENCE_HIGHLIGHTS, THREE_PILLARS } from '@/lib/content';
import { getDeveloperWhatsAppUrl } from '@/lib/siteConfig';

export function HeroSection() {
  const developerWhatsApp = getDeveloperWhatsAppUrl();

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12 md:pb-20 md:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#0E8A4E]">
              Relax. Focus on Building.
            </p>

            <h1 className="mt-3 font-display text-[1.875rem] font-extrabold leading-[1.14] tracking-tight text-[#14213D] sm:text-4xl lg:text-[2.85rem]">
              You&apos;ve Built the App. Let Us Handle the Testing Coordination.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#44506B]">
              You already have enough to think about as a developer. Share your application, your testing requirements, and your plan. We&apos;ll help coordinate the testers, organize communication, and keep you informed as testing progresses.
            </p>

            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
              {EXPERIENCE_HIGHLIGHTS.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[#14213D]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <p className="mt-5 max-w-2xl text-xs leading-relaxed text-[#44506B]">
              To keep testing accurate and helpful, developers remain responsible for providing their app build, test track link, access credentials where needed, and clear testing instructions.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedLink
                href={developerWhatsApp.href}
                isExternal={developerWhatsApp.isExternal}
                eventName="developer_whatsapp_cta_clicked"
                eventLabel="hero_coordinate_my_app_testing"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[#0E8A4E] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E8A4E] sm:w-auto"
              >
                <span>Coordinate My App Testing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>

              <TrackedLink
                href="/become-a-tester"
                eventName="tester_group_cta_clicked"
                eventLabel="hero_become_a_tester"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] sm:w-auto"
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Become a Tester</span>
              </TrackedLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <IllustrationFrame
              src="/images/african-developer-testing-app.jpg"
              alt="African mobile app developer reviewing an Android application build at a modern desk"
              width={1200}
              height={900}
              maxWidthClass="max-w-[380px] sm:max-w-[440px] lg:max-w-full"
              priority
            />
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-3 sm:gap-6">
          {THREE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl border border-[#DCE7F3] bg-[#F0F6FC] p-6"
            >
              <p className="font-mono text-xs font-semibold text-[#C81E6A] tabular-nums">
                {pillar.number}
              </p>
              <h2 className="mt-1.5 font-display text-lg font-bold text-[#14213D]">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
