"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/i18n/config";

/**
 * Small interactive bits for the About page (owner, 1 Jan 2027).
 * Motion is transform/opacity only and respects prefers-reduced-motion
 * (keyframes `ab-*` in globals.css). Sound only ever plays after a tap.
 */

type Lang = "id" | "en";

/* One shared player so a new sound stops the previous one. */
let current: HTMLAudioElement | null = null;
function play(src: string, onEnd?: () => void, onTime?: (p: number) => void) {
  if (current) {
    current.pause();
    current.dispatchEvent(new Event("ended"));
  }
  const a = new Audio(src);
  current = a;
  a.addEventListener("ended", () => {
    if (current === a) current = null;
    onEnd?.();
  });
  if (onTime) a.addEventListener("timeupdate", () => a.duration && onTime(a.currentTime / a.duration));
  a.play().catch(() => onEnd?.());
  return a;
}

/* ── Hero: the family waves, Mo hops and says salam when tapped ── */
const MO_LINES: Record<Lang, string[]> = {
  id: ["Assalamu'alaikum, teman-teman!", "Yuk berdoa bareng! 🤲", "Aku suka cerita sebelum tidur 📚", "Ayo main sama aku! 🎮"],
  en: ["Assalamu'alaikum, friends!", "Let's make du'a together! 🤲", "I love bedtime stories 📚", "Come and play with me! 🎮"],
};

export function HelloFamily({ lang, bubble, alt, hint }: { lang: Lang; bubble: string; alt: string; hint: string }) {
  const [line, setLine] = useState(bubble);
  const [hop, setHop] = useState(0);
  const [tapped, setTapped] = useState(false);
  const n = useRef(0);

  const tap = () => {
    setHop((h) => h + 1);
    setTapped(true);
    const first = n.current === 0;
    setLine(MO_LINES[lang][n.current % MO_LINES[lang].length] ?? bubble);
    n.current += 1;
    if (first || n.current % MO_LINES[lang].length === 1) play(asset(`/assets/tentang/mo-salam-${lang}-v1.mp3`));
  };

  return (
    <div className="relative mx-auto mt-6 max-w-3xl">
      <p
        key={line}
        aria-live="polite"
        className="ab-pop relative z-10 mx-auto w-fit rounded-2xl bg-paper px-4 py-2 text-[14px] font-bold text-ink shadow-[0_8px_20px_-10px_rgba(20,40,80,.45)] dark:bg-paper-2 sm:text-[16px]"
      >
        {line}
        <span aria-hidden className="absolute -bottom-1.5 left-[46%] h-3.5 w-3.5 rotate-45 bg-paper dark:bg-paper-2" />
      </p>
      <div className="relative -mt-1">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/assets/tentang/family-nomo-v1.webp")}
          alt={alt}
          width={1100}
          height={622}
          fetchPriority="high"
          className="ab-sway block h-auto w-full"
        />
        <button
          type="button"
          onClick={tap}
          aria-label={hint}
          className="absolute z-[1] cursor-pointer touch-manipulation rounded-[40%] focus-visible:outline-2 focus-visible:outline-brave"
          style={{ left: "39.49%", top: "40.56%", width: "16.42%", height: "56.05%" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={hop}
            src={asset("/assets/tentang/mo-hero-v1.webp")}
            alt=""
            width={271}
            height={523}
            draggable={false}
            className={`block h-full w-full select-none ${hop ? "ab-hop" : "ab-breathe"}`}
          />
          {!tapped && (
            <span
              aria-hidden
              className="ab-nudge pointer-events-none absolute left-1/2 top-[98%] whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[12px] font-bold text-paper shadow"
            >
              {hint}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

/* ── Meet the family: tap a card, they hop and say something ── */
export type FamItem = { k: string; name: string; role: string; fact: string; say: string; card: string; num: string };

export function FamilyRow({ items, tapHint }: { items: FamItem[]; tapHint: string }) {
  const [on, setOn] = useState<{ k: string; n: number } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tap = (k: string) => {
    setOn((o) => ({ k, n: (o?.n ?? 0) + 1 }));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(null), 2600);
  };
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  return (
    <div className="-mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
      {items.map((f) => {
        const active = on?.k === f.k;
        return (
          <button
            type="button"
            key={f.k}
            onClick={() => tap(f.k)}
            aria-label={`${f.name}: ${tapHint}`}
            className={`tap relative w-[62%] shrink-0 snap-center overflow-hidden rounded-[24px] ${f.card} p-4 pt-3 text-left sm:w-auto`}
          >
            <span aria-hidden className="absolute inset-x-6 top-[38%] h-24 rounded-full bg-paper/60 blur-xl dark:bg-paper/10" />
            {active && (
              <span
                key={`say${on.n}`}
                aria-live="polite"
                className="ab-pop absolute inset-x-3 top-3 z-10 rounded-2xl bg-paper px-3 py-1.5 text-center text-[12.5px] font-bold leading-snug text-ink shadow-[0_6px_16px_-8px_rgba(20,40,80,.5)] dark:bg-paper-2"
              >
                {f.say}
              </span>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={active ? `img${on.n}` : "img"}
              src={asset(`/assets/tentang/${f.k}-v1.webp`)}
              alt=""
              width={200}
              height={360}
              loading="lazy"
              draggable={false}
              className={`relative mx-auto h-[170px] w-auto select-none drop-shadow-[0_8px_10px_rgba(20,40,30,.18)] ${active ? "ab-hop" : ""}`}
            />
            <span className={`relative mt-3 inline-block rounded-full bg-paper/85 px-2.5 py-0.5 text-[11.5px] font-bold dark:bg-paper-2/70 ${f.num}`}>{f.role}</span>
            <span className="font-display relative mt-1.5 block text-[21px] font-medium text-ink">{f.name}</span>
            <span className="relative mt-1 block text-[13.5px] leading-snug text-ink-soft">{f.fact}</span>
            <span aria-hidden className="relative mt-2 block text-[12px] font-semibold text-whisper">👆 {tapHint}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Listen: the waking-up du'a, read aloud ── */
export function DoaListen({
  lang, arabic, latin, meaning, source, title, play: playLabel, stop, more, moreHref,
}: {
  lang: Lang; arabic: string; latin: string; meaning: string; source: string; title: string;
  play: string; stop: string; more: string; moreHref: string;
}) {
  const [p, setP] = useState<number | null>(null);
  const aRef = useRef<HTMLAudioElement | null>(null);
  const toggle = () => {
    if (p !== null && aRef.current) {
      aRef.current.pause();
      aRef.current.dispatchEvent(new Event("ended"));
      return;
    }
    setP(0);
    aRef.current = play(asset("/assets/tentang/doa-bangun-v1.mp3"), () => setP(null), setP);
  };
  return (
    <div className="mt-4 overflow-hidden rounded-[24px] border border-hairline bg-paper p-5 dark:bg-paper-2/60 sm:p-6" lang={lang}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-bold uppercase tracking-wide text-[var(--color-sun-deep)]">🎧 {title}</p>
        <span className="rounded-full bg-brave-soft px-2.5 py-0.5 text-[11.5px] font-bold text-brave-deep">{source}</span>
      </div>
      <p dir="rtl" lang="ar" className="font-arabic mt-3 text-center text-[24px] leading-[1.9] text-ink sm:text-[28px]">{arabic}</p>
      <p className="mt-2 text-center text-[13.5px] italic text-whisper">{latin}</p>
      <p className="mt-2 text-center text-[14.5px] leading-relaxed text-ink-soft">“{meaning}”</p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className="tap relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brave px-5 py-3 text-[15px] font-bold text-paper shadow-[0_10px_24px_-10px_rgba(30,140,83,0.55)]"
        >
          <span aria-hidden className="absolute inset-y-0 left-0 bg-paper/20 transition-[width] duration-200" style={{ width: `${(p ?? 0) * 100}%` }} />
          <span aria-hidden className="relative">{p !== null ? "⏸" : "▶"}</span>
          <span className="relative">{p !== null ? stop : playLabel}</span>
        </button>
        <a href={moreHref} className="tap text-[14px] font-bold text-brave-deep hover:underline">{more} →</a>
      </div>
    </div>
  );
}

/* ── Trailer: muted, plays while on screen; sound on with one tap ── */
export function TrailerVideo({ src, poster, label, soundOn, soundOff }: { src: string; poster: string; label: string; soundOn: string; soundOff: string }) {
  const v = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) setNear(true);
        if (reduce) return;
        if (e.intersectionRatio > 0.5) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: [0, 0.5], rootMargin: "200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const el = v.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) {
      if (current) current.pause();
      el.play().catch(() => {});
    }
  };
  return (
    <div className="relative mx-auto w-[min(250px,64vw)] rounded-[34px] bg-ink p-[7px] shadow-[0_24px_50px_-22px_rgba(20,40,80,.6)] dark:bg-[#0b0c0e]">
      <video
        ref={v}
        src={near ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="block aspect-[9/16] w-full rounded-[28px] bg-paper-2 object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        className="tap absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-ink/80 px-3.5 py-2 text-[12.5px] font-bold text-paper backdrop-blur"
      >
        {muted ? `🔇 ${soundOn}` : `🔊 ${soundOff}`}
      </button>
    </div>
  );
}
