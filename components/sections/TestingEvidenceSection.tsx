import { CheckCircle2, ClipboardList, MessageSquareText } from 'lucide-react';

const DELIVERABLES = [
  'Tester participation updates throughout the testing cycle',
  'Structured feedback collected from active participants',
  'Usability observations highlighting friction points or confusing screens',
  'Bug reports with device context and reproduction notes where applicable',
  'Clear communication inside your dedicated project WhatsApp group',
  'Appropriate evidence of genuine participation across the engagement',
];

export function TestingEvidenceSection() {
  return (
    <section className="border-b border-[#DCE7F3] bg-[#F0F6FC] py-12 sm:py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-bold text-[#0E8A4E]">
              Testing Evidence &amp; Feedback
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#14213D] md:text-4xl">
              Don&apos;t Just Take Our Word for It. See the Testing Progress.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#44506B]">
              Developers deserve visibility into what testers are actually experiencing. Throughout an engagement, Afrotesters collects honest observations and shares structured updates so you can fix real issues before launch.
            </p>

            <ul className="mt-6 space-y-3">
              {DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#14213D]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0E8A4E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div
              className="rounded-3xl border border-[#DCE7F3] bg-white p-6 md:p-8"
              aria-label="Illustrative example of an Afrotesters testing progress report and feedback summary"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#C81E6A]">
                    ILLUSTRATIVE SAMPLE ONLY · FORMAT PREVIEW
                  </p>
                  <h3 className="mt-1 font-display text-lg font-extrabold text-[#14213D]">
                    Testing Progress &amp; Feedback Summary
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#44506B]">
                  Example Layout
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#EEF9F3] p-4">
                  <p className="text-xs text-[#44506B]">Coordination Window</p>
                  <p className="mt-1 font-display text-base font-extrabold text-[#14213D] tabular-nums">
                    Day 1 – Day 14
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F0F6FC] p-4">
                  <p className="text-xs text-[#44506B]">Channel</p>
                  <p className="mt-1 font-display text-base font-extrabold text-[#14213D]">
                    Dedicated WhatsApp
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FDF4F7] p-4">
                  <p className="text-xs text-[#44506B]">Summary Output</p>
                  <p className="mt-1 font-display text-base font-extrabold text-[#14213D]">
                    Notes &amp; Bug Logs
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-[#E2E8F0] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0E8A4E]">
                    <ClipboardList className="h-4 w-4" aria-hidden="true" />
                    <span>Sample Participation Update Format</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#44506B]">
                    Summary of active tester opt-ins, Android device variety observed, onboarding completion checks, and reminders sent across the agreed testing days.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#C81E6A]">
                    <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                    <span>Sample Usability &amp; Bug Observation Format</span>
                  </div>
                  <ul className="mt-2 space-y-2 text-sm text-[#44506B]">
                    <li>
                      <strong className="font-semibold text-[#14213D]">
                        [Sample Onboarding Note]
                      </strong>{' '}
                      Clarifies whether first-time users understand account setup steps without extra guidance.
                    </li>
                    <li>
                      <strong className="font-semibold text-[#14213D]">
                        [Sample Bug Context]
                      </strong>{' '}
                      Documents screen name, Android version, expected behavior, and observed behavior so you can reproduce fixes quickly.
                    </li>
                  </ul>
                </div>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#44506B]">
                This preview illustrates the structure of real updates shared with developers. Afrotesters never fabricates participation records or artificial app engagement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
