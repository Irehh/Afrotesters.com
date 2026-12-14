'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface IllustrationFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  maxWidthClass?: string;
}

export function IllustrationFrame({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
  maxWidthClass = 'max-w-[440px] lg:max-w-[460px]',
}: IllustrationFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`mx-auto flex aspect-[4/3] w-full ${maxWidthClass} flex-col items-center justify-center rounded-3xl border border-[#DCE7F3] bg-[#F0F6FC] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Smartphone className="mb-3 h-9 w-9 text-[#0E8A4E]" aria-hidden="true" />
        <p className="max-w-xs text-sm font-medium text-[#14213D]">{alt}</p>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto w-full ${maxWidthClass} overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#EEF9F3] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="aspect-[4/3] h-auto w-full object-cover"
      />
    </div>
  );
}

export function BlueprintCoverMockup() {
  return (
    <div
      className="relative mx-auto w-full max-w-[290px] select-none"
      aria-label="Visual mockup of the Google Play Closed Testing Post-Testing Questions Blueprint PDF cover"
    >
      <div className="rounded-3xl border border-[#24365C] bg-[#14213D] p-7 text-white shadow-sm">
        <div className="flex items-center justify-between border-b border-white/15 pb-4">
          <span className="font-mono text-xs tracking-wide text-[#7CE5AE]">
            AFROTESTERS GUIDE
          </span>
          <span className="font-mono text-xs text-[#F9A8D4]">PDF</span>
        </div>

        <div className="py-7">
          <p className="text-xs font-semibold text-[#7CE5AE]">
            Included Free With 14-Day Closed Testing
          </p>
          <h4 className="mt-3 font-display text-2xl font-extrabold leading-snug text-white">
            Closed Testing Questions Blueprint
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Structured preparation questions and guidance to organize your notes before applying for Google Play production access.
          </p>
        </div>

        <div className="border-t border-white/15 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Post-Day 14 Preparation</span>
            <span className="font-mono">Resource</span>
          </div>
        </div>
      </div>
    </div>
  );
}
