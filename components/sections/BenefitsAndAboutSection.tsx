import Link from 'next/link';
import { WHY_AFROTESTERS_BENEFITS } from '@/lib/content';

export function BenefitsAndAboutSection() {
  return (
    <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#0E8A4E]">
            Why Developers Choose Afrotesters
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
            Built to Help You Test Properly and Prepare With Confidence
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#44506B]">
            Proper testing and honest user feedback help developers uncover real issues before release and move steadily toward successful Google Play publication—while Google independently reviews and approves every application.
          </p>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-[#E2E8F0] pt-10 md:grid-cols-3">
          {WHY_AFROTESTERS_BENEFITS.map((benefit, index) => (
            <div key={benefit.title} className="space-y-2">
              <p className="font-mono text-xs font-semibold text-[#C81E6A] tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display text-lg font-bold text-[#14213D]">
                {benefit.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#44506B]">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Concise About Afrotesters Block */}
        <div className="mt-14 rounded-3xl border border-[#CBEBD8] bg-[#EEF9F3] p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <p className="text-sm font-bold text-[#0E8A4E]">
                About Afrotesters
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#14213D] md:text-3xl">
                Making App Testing More Organized, Human and Productive.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#44506B]">
                Afrotesters was created to solve a practical problem for Android and mobile developers: organizing dependable, real-person app testing without spending weeks chasing contacts individually. We connect developers with real testers, coordinate communication, and organize structured feedback.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#44506B]">
                Afrotesters is an independent mobile application testing service and is not affiliated with Google, Android, or Google Play.
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <Link
                href="/about"
                className="inline-flex w-full whitespace-nowrap shrink-0 items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-3 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white md:w-auto"
              >
                Read About Afrotesters
              </Link>
              <Link
                href="/contact"
                className="text-center text-sm font-semibold text-[#0E8A4E] underline-offset-4 hover:underline"
              >
                View Contact Channels
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
