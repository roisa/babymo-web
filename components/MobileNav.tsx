"use client";

import { AppIcon, type AppIconName } from "./AppIcon";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { type Locale, pathFor } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

type Props = { locale: Locale };

export function MobileNav({ locale }: Props) {
  const dict = getDictionary(locale);
  const pathname = usePathname() || "";
  const navRef = useRef<HTMLElement>(null);

  // iOS Safari pins `position: fixed; bottom: 0` to the *layout* viewport, so
  // as the address/tool bar collapses and expands during scroll the nav
  // appears to drift and leave a gap. Glue it to the *visual* viewport instead
  // by translating it up by however much the visual viewport is shorter than
  // the layout viewport (also keeps it above the on-screen keyboard). Pure
  // progressive enhancement: without VisualViewport support the static
  // translateZ(0) layer below is used unchanged.
  useEffect(() => {
    const vv = window.visualViewport;
    const nav = navRef.current;
    if (!vv || !nav) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const layoutH = document.documentElement.clientHeight;
      const dy = Math.min(0, vv.offsetTop + vv.height - layoutH);
      nav.style.transform = `translate3d(0, ${dy}px, 0)`;
    };
    const onChange = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    vv.addEventListener("resize", onChange);
    vv.addEventListener("scroll", onChange);
    return () => {
      vv.removeEventListener("resize", onChange);
      vv.removeEventListener("scroll", onChange);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  // Strip the basePath + /locale prefix to get the app-relative path.
  // e.g. "/babymo-web/id/doa/sebelum-tidur" → "/doa/sebelum-tidur"
  const rel = pathname.replace(/^.*?\/(id|en)(?=\/|$)/, "") || "/";

  // Five outcome tabs. `match` lets a tab stay highlighted when the user is on
  // one of its deep sub-pages (e.g. /hadith lights up Learn).
  const items: { href: string; label: string; icon: (p: IconProps) => React.JSX.Element; sec?: string; match: string[] }[] = [
    { href: "/", label: dict.nav.home, icon: HomeIcon, match: ["/"] },
    { href: "/momen", label: locale === "id" ? "Momen" : "Moments", icon: PlayIcon, sec: "momen", match: ["/momen", "/watch"] },
    { href: "/cerita", label: dict.nav.catatan, icon: StoryIcon, sec: "cerita", match: ["/cerita"] },
    {
      href: "/permainan",
      label: dict.nav.play ?? "Play",
      icon: GameIcon,
      sec: "main",
      match: ["/play", "/permainan", "/apps", "/kuis"],
    },
    {
      href: "/learn",
      label: dict.nav.learn ?? "Learn",
      icon: LearnIcon,
      sec: "belajar",
      match: [
        "/learn",
        "/doa",
        "/dzikir",
        "/sholat",
        "/puasa",
        "/hadith",
        "/kisah",
        "/surat",
        "/asmaul-husna",
        "/kalender",
        "/parenting",
        "/blog",
      ],
    },
  ];

  function isActive(match: string[]) {
    return match.some((href) =>
      href === "/" ? rel === "/" || rel === "" : rel === href || rel.startsWith(`${href}/`)
    );
  }

  return (
    <nav
      ref={navRef}
      aria-label="Mobile"
      className="glass-tabbar fixed inset-x-3 bottom-3 z-40 rounded-[30px] will-change-transform md:hidden"
      style={{
        marginBottom: "env(safe-area-inset-bottom)",
        // Promote to its own layer + solid (no backdrop-blur): stops the
        // fixed bar from detaching/floating during momentum scroll in
        // iOS in-app webviews (Gojek/IG/etc.). The effect above keeps this
        // transform in sync with the visual viewport in iOS Safari.
        transform: "translateZ(0)",
      }}
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around px-1.5 py-1.5">
        {items.map((it) => {
          const Icon = it.icon;
          const active = isActive(it.match);
          return (
            <li key={it.href} className="flex-1">
              <Link
                href={pathFor(locale, it.href)}
                // No viewport prefetch: the bar is on every page and /cerita's
                // payload alone is ~220 KB gzipped (iPhone audit, 1 Jan 2027).
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={`${it.sec ? `sec-${it.sec}` : ""} tabbar-item relative flex flex-col items-center gap-0.5 rounded-[24px] py-1.5 text-[11px] font-bold transition ${active ? "is-active" : ""} ${
                  active ? (it.sec ? "text-[var(--sec-deep)]" : "text-brave-deep") : "text-whisper active:text-ink"
                }`}
              >
                {active ? (
                  <AppIcon name={(it.sec ?? "home") as AppIconName} size={26} />
                ) : (
                  <span className="grid h-[26px] place-items-center">
                    <Icon filled={false} />
                  </span>
                )}
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

type IconProps = { filled?: boolean };

function PlayIcon({ filled }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="2.5" y="5" width="19" height="14" rx="3.5" />
      <path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" />
    </svg>
  );
}

function HomeIcon({ filled }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 11.5 12 4l9 7.5" /><path d="M5 10v10h14V10" />
    </svg>
  );
}
function LearnIcon({ filled }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 4 2.5 9 12 14l9.5-5L12 4Z" /><path d="M6 11v5.5c0 .8 2.7 2.5 6 2.5s6-1.7 6-2.5V11" /><path d="M21.5 9v5" />
    </svg>
  );
}
function StoryIcon({ filled }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 6c-1.5-1.3-3.6-2-6-2v13c2.4 0 4.5.7 6 2 1.5-1.3 3.6-2 6-2V4c-2.4 0-4.5.7-6 2Z" /><path d="M12 6v13" />
    </svg>
  );
}
function GameIcon({ filled }: IconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 12h4M8 10v4" /><circle cx="15.5" cy="11" r="0.6" fill="currentColor" stroke="none" /><circle cx="18" cy="13" r="0.6" fill="currentColor" stroke="none" />
      <path d="M17.5 6H6.5a4.5 4.5 0 0 0-4.4 3.6l-1 5A3 3 0 0 0 4 18c1 0 1.8-.5 2.4-1.3L7.5 15h9l1.1 1.7c.6.8 1.4 1.3 2.4 1.3a3 3 0 0 0 2.9-3.4l-1-5A4.5 4.5 0 0 0 17.5 6Z" />
    </svg>
  );
}
