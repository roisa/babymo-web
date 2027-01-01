"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/i18n/config";
import { APP_STORE_URL } from "@/lib/content/store-pages";

/**
 * "Play free online, take it anywhere offline with the app" (owner, 1 Jan 2027).
 * A small box at the end of story, du'a, article and learning pages. The first
 * line is matched to the page (topic). Web games on play.babymo.id are free;
 * never state the app's price here (Apple shows it per country).
 * Shown in full on the first page of a visit only; on later pages it is a
 * single line (owner, 1 Jan 2027: promote without looking like an ad).
 */
const SEEN = "bm_site_plug";

type Topic = "story" | "doa" | "game" | "learn" | "general";

const HEAD = {
  id: {
    story: "Suka ceritanya? Di aplikasi, cerita dibacakan dan gambarnya bisa disentuh.",
    doa: "Doa harian juga ada di aplikasi Baby Mo, dibacakan, dan tetap jalan tanpa internet.",
    game: "Main gratis di sini, atau bawa Baby Mo ke mana saja dengan aplikasinya.",
    learn: "Belajar di sini, lalu lanjutkan di aplikasi, di mana saja, tanpa internet.",
    general: "Baby Mo bisa dimainkan online di sini, dan offline di mana saja dengan aplikasinya.",
  },
  en: {
    story: "Enjoyed the story? In the app, stories are read aloud and the pictures are tappable.",
    doa: "Daily du'as are in the Baby Mo app too, read aloud, and they work without internet.",
    game: "Play free right here, or take Baby Mo anywhere with the app.",
    learn: "Learn here, then keep going in the app, anywhere, without internet.",
    general: "Play Baby Mo online right here, and offline anywhere with the app.",
  },
};

const T = {
  id: {
    eyebrow: "Aplikasi Baby Mo",
    onT: "Online · di browser",
    onS: "Game islami gratis, langsung main tanpa instal.",
    onCta: "Main gratis",
    offT: "Offline · di aplikasi",
    offS: "Di mobil, di pesawat, di rumah nenek: 19 game, doa, sholat, buku cerita & Dreamtime.",
    small: "Unduh di",
    note: "Tanpa iklan · Kontrol orang tua · iPhone, iPad & Apple Watch",
    more: "Lihat semua fitur",
  },
  en: {
    eyebrow: "The Baby Mo app",
    onT: "Online · in your browser",
    onS: "Free Islamic games, play straight away, nothing to install.",
    onCta: "Play free",
    offT: "Offline · in the app",
    offS: "In the car, on a plane, at grandma's: 19 games, du'as, prayer, picture books & Dreamtime.",
    small: "Download on the",
    note: "No ads · Parental controls · iPhone, iPad & Apple Watch",
    more: "See every feature",
  },
};

const APPLE =
  "M16.37 12.3c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.52-2.65-1.72-3.22-1.75-1.36-.14-2.67.81-3.36.81-.7 0-1.76-.79-2.9-.77-1.49.02-2.87.87-3.64 2.2-1.56 2.7-.4 6.68 1.11 8.87.74 1.07 1.62 2.27 2.77 2.23 1.12-.05 1.54-.72 2.89-.72 1.34 0 1.73.72 2.9.7 1.2-.02 1.96-1.08 2.69-2.16.85-1.24 1.2-2.45 1.21-2.51-.03-.01-2.33-.89-2.35-3.56ZM14.17 5.78c.61-.75 1.03-1.78.92-2.81-.88.04-1.96.6-2.59 1.33-.57.65-1.07 1.71-.94 2.72.99.08 2-.5 2.61-1.24Z";

function Globe() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
    </svg>
  );
}
function Plane() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" fill="currentColor">
      <path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5Z" />
    </svg>
  );
}

const STORE = APP_STORE_URL || "https://apps.apple.com/app/baby-mo-islamic-kids-games/id6831891898";

const LINE = {
  id: { story: "Di aplikasi Baby Mo, cerita dibacakan dan gambarnya bisa disentuh", other: "Bisa offline di aplikasi Baby Mo" },
  en: { story: "In the Baby Mo app, stories are read aloud and the pictures are tappable", other: "Works offline in the Baby Mo app" },
};

/** One quiet line with the app icon (story pages, and the app box after the first page of a visit). */
export function AppLine({ lang, story = false, className = "" }: { lang: "id" | "en"; story?: boolean; className?: string }) {
  return (
    <a href={asset("/app/")} className={`tap inline-flex min-h-[44px] items-center gap-2.5 text-[14px] font-semibold text-whisper hover:text-ink ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset("/assets/baby-mo-app-icon-v1.png")} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 shrink-0 rounded-[8px]" />
      <span>{LINE[lang][story ? "story" : "other"]} →</span>
    </a>
  );
}

export function AppPlug({ lang, topic = "general", className = "" }: { lang: "id" | "en"; topic?: Topic; className?: string }) {
  const [short, setShort] = useState(false);
  useEffect(() => {
    try {
      const page = location.pathname;
      const seen = sessionStorage.getItem(SEEN);
      if (seen && seen !== page) setShort(true);
      else sessionStorage.setItem(SEEN, page);
    } catch {}
  }, []);
  if (short) return <div className={className}><AppLine lang={lang} story={topic === "story"} /></div>;
  const t = T[lang];
  const store = STORE;
  return (
    <aside className={`rounded-[26px] border border-hairline bg-[linear-gradient(150deg,#E9F8EE_0%,#EAF3FF_60%,#FFF6DF_100%)] p-5 shadow-[0_18px_40px_-28px_rgba(20,60,40,.5)] dark:bg-[linear-gradient(150deg,#15291D_0%,#152437_60%,#2A2414_100%)] sm:p-7 ${className}`}>
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/assets/baby-mo-app-icon-v1.png")} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-[13px] shadow-md" />
        <div className="min-w-0">
          <p className="text-[12.5px] font-extrabold uppercase tracking-wide text-brave">{t.eyebrow}</p>
          <p className="font-display text-[19px] font-medium leading-snug text-ink sm:text-[21px]">{HEAD[lang][topic]}</p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col rounded-[18px] bg-paper/85 p-4 dark:bg-paper-2/80">
          <p className="flex items-center gap-2 text-[15px] font-bold text-ink"><span className="text-brave"><Globe /></span>{t.onT}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{t.onS}</p>
          <div className="mt-auto pt-3">
            <a href="https://play.babymo.id/" className="tap inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brave px-4 text-[14.5px] font-bold text-paper hover:bg-brave-deep">
              {t.onCta} →
            </a>
          </div>
        </div>
        <div className="flex flex-col rounded-[18px] bg-paper/85 p-4 ring-2 ring-[#2D8CFF]/25 dark:bg-paper-2/80">
          <p className="flex items-center gap-2 text-[15px] font-bold text-ink"><span className="text-[#2D8CFF]"><Plane /></span>{t.offT}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-ink-soft">{t.offS}</p>
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3">
            <a href={store} aria-label={`${t.small} App Store: Baby Mo`} className="tap inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-black px-3.5 text-white hover:bg-[#1c1c1e]">
              <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" fill="currentColor"><path d={APPLE} /></svg>
              <span className="text-left">
                <small className="block text-[9.5px] font-semibold leading-none opacity-85">{t.small}</small>
                <span className="block text-[14.5px] font-bold leading-[1.15]">App Store</span>
              </span>
            </a>
            <a href={asset("/app/")} className="tap py-2 text-[13.5px] font-semibold text-[#2D8CFF] hover:underline">{t.more} →</a>
          </div>
        </div>
      </div>
      <p className="mt-3 text-[12.5px] font-semibold text-whisper">{t.note}</p>
    </aside>
  );
}
