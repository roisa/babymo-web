"use client";

import { useEffect, useRef } from "react";

/**
 * Footer column that folds on phones (owner, 1 Jan 2027: the footer was ~1.5
 * screens of links on iPhone). Server-rendered open, so desktop and no-JS
 * visitors see every link; on narrow screens it closes after hydration.
 * The summary is only a toggle on phones.
 */
export function FooterGroup({ heading, children }: { heading: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && window.matchMedia("(max-width: 639px)").matches) el.open = false;
  }, []);
  return (
    <details
      ref={ref}
      open
      className="group border-b border-mist sm:border-0"
      onToggle={(e) => {
        // Desktop: keep it open (the heading is just a label there).
        const d = e.currentTarget;
        if (!d.open && window.matchMedia("(min-width: 640px)").matches) d.open = true;
      }}
    >
      <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between text-[13px] font-semibold normal-case-label text-ink sm:pointer-events-none sm:mb-3 sm:min-h-0 sm:text-xs [&::-webkit-details-marker]:hidden">
        {heading}
        <span aria-hidden className="text-[18px] leading-none text-whisper transition group-open:rotate-45 sm:hidden">＋</span>
      </summary>
      <ul className="grid grid-cols-2 gap-x-4 pb-3 text-[14.5px] sm:block sm:space-y-2 sm:pb-0 sm:text-sm [&_a]:block [&_a]:py-2 sm:[&_a]:inline sm:[&_a]:py-0">{children}</ul>
    </details>
  );
}
