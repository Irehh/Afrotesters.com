import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-[#F8FAFC] py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold text-[#C81E6A]">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#14213D] sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#44506B]">
          The page you are looking for may have moved or does not exist. Return to the Afrotesters homepage or explore our testing services.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[#0E8A4E] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6E3D]"
          >
            Back to Homepage
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#14213D] bg-white px-6 py-2.5 text-sm font-bold text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white"
          >
            Contact Afrotesters
          </Link>
        </div>
      </div>
    </section>
  );
}
