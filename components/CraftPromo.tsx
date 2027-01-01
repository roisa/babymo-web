import { asset } from "@/lib/i18n/config";
import { CRAFT_APP_URL } from "@/components/TwoWays";

/**
 * BabyMo Craft promo band (owner, 1 Jan 2027: "add the mocraft marketing page
 * link, and make the web promote the app"). Used on the home page (after
 * "A day with Baby Mo") and on /learn. Copy follows the Craft marketing page
 * (/island-craft/mocraft/). Never state a price here; Apple shows it per country.
 * Screenshots are local copies in /assets/craft (the Craft site is only copied
 * into /island-craft/ at deploy).
 */

export const CRAFT_PAGE = "/island-craft/mocraft/";

const T = {
  id: {
    chip: "Juga dari Baby Mo",
    h: "BabyMo Craft: petualangan pulau sambil belajar",
    softChip: "Untuk si kecil yang sudah lebih besar",
    softH: "Siap bertualang? Ajak ke pulau BabyMo Craft",
    sub: "Si kecil menjelajah pulau bersama Baby Mo, menemukan 28 huruf hijaiyah, belajar Iqro sampai surat pendek, sholat berjamaah di masjid desa, dan mengenal bahasa Inggris serta berhitung di sepanjang jalan.",
    pills: ["28 huruf hijaiyah", "Iqro & surat pendek", "Wudhu & sholat", "Bahasa Inggris & berhitung"],
    shots: [["letters", "Huruf hijaiyah"], ["iqro", "Iqro & surat pendek"], ["prayer", "Cara sholat"]],
    safe: "Tanpa iklan · Tanpa pengumpulan data · 4+ · iPhone & iPad",
    more: "Lihat BabyMo Craft",
    small: "Unduh di",
    alt: "Baby Mo menyapa di pulau BabyMo Craft",
  },
  en: {
    chip: "Also from Baby Mo",
    h: "BabyMo Craft: an island adventure that teaches",
    softChip: "For a slightly older child",
    softH: "Ready for an adventure? Take them to the BabyMo Craft island",
    sub: "Children explore a cozy island with Baby Mo, find all 28 hijaiyah letters, read up to short surahs, pray with the village at the masjid, and pick up English and maths along the way.",
    pills: ["28 hijaiyah letters", "Iqro & short surahs", "Wudu & prayer", "English & maths"],
    shots: [["letters", "Hijaiyah letters"], ["iqro", "Iqro & short surahs"], ["prayer", "How to pray"]],
    safe: "No ads · No data collected · 4+ · iPhone & iPad",
    more: "See BabyMo Craft",
    small: "Download on the",
    alt: "Baby Mo says salam on the BabyMo Craft island",
  },
};

const APPLE =
  "M16.37 12.3c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.52-2.65-1.72-3.22-1.75-1.36-.14-2.67.81-3.36.81-.7 0-1.76-.79-2.9-.77-1.49.02-2.87.87-3.64 2.2-1.56 2.7-.4 6.68 1.11 8.87.74 1.07 1.62 2.27 2.77 2.23 1.12-.05 1.54-.72 2.89-.72 1.34 0 1.73.72 2.9.7 1.2-.02 1.96-1.08 2.69-2.16.85-1.24 1.2-2.45 1.21-2.51-.03-.01-2.33-.89-2.35-3.56ZM14.17 5.78c.61-.75 1.03-1.78.92-2.81-.88.04-1.96.6-2.59 1.33-.57.65-1.07 1.71-.94 2.72.99.08 2-.5 2.61-1.24Z";

/** soft (home page): family wording and no App Store badge, the hero cards already carry the download ask. */
export function CraftPromo({ lang, className = "", soft = false }: { lang: "id" | "en"; className?: string; soft?: boolean }) {
  const t = T[lang];
  const page = asset(CRAFT_PAGE);
  return (
    <section className={className} aria-labelledby="craft-h">
      <div className="overflow-hidden rounded-[30px] border border-hairline bg-[linear-gradient(160deg,#DDF1FF_0%,#E9F8EC_60%,#FFF6DC_100%)] shadow-[0_22px_50px_-30px_rgba(20,60,90,.5)] dark:bg-[linear-gradient(160deg,#142A3A_0%,#16281D_60%,#2A2414_100%)]">
        <div className="grid items-center md:grid-cols-[1.1fr_1fr]">
          {/* The island (tap = the Craft page) */}
          <a href={page} className="tap group relative block md:order-2 md:m-6 md:overflow-hidden md:rounded-[22px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(`/assets/craft/${lang}-island-v1.webp`)}
              alt={t.alt}
              width={1100}
              height={506}
              loading="lazy"
              className="block h-auto w-full transition duration-500 group-hover:scale-[1.02]"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-paper/95 py-1 pl-1 pr-3 text-[13px] font-bold text-ink shadow dark:bg-paper-2/95">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/assets/craft/icon-v1.png")} alt="" width={28} height={28} className="h-7 w-7 rounded-[8px]" />
              BabyMo Craft
            </span>
          </a>

          <div className="p-5 sm:p-8 md:order-1 md:pr-2">
            <p className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#2D8CFF]">{soft ? t.softChip : t.chip}</p>
            <h2 id="craft-h" className="font-display mt-1.5 text-[25px] font-medium leading-tight text-ink sm:text-[32px]">{soft ? t.softH : t.h}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{t.sub}</p>
            <ul className="mt-4 hidden flex-wrap gap-2 sm:flex">
              {t.pills.map((p) => (
                <li key={p} className="rounded-full bg-paper/85 px-3 py-1 text-[13px] font-semibold text-ink-soft dark:bg-paper-2/80">{p}</li>
              ))}
            </ul>

            <div className="-mx-5 mt-5 flex snap-x gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
              {t.shots.map(([f, cap]) => (
                <a key={f} href={page} className="tap w-[42%] shrink-0 snap-start sm:w-[31%]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(`/assets/craft/${lang}-${f}-v1.webp`)}
                    alt={cap}
                    width={480}
                    height={360}
                    loading="lazy"
                    className="block h-auto w-full rounded-[14px] border border-hairline"
                  />
                  <span className="mt-1.5 block text-center text-[12.5px] font-semibold text-ink-soft">{cap}</span>
                </a>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={page}
                className="tap inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brave px-5 text-[15px] font-bold text-paper shadow-[0_10px_24px_-10px_rgba(30,140,83,0.55)] hover:bg-brave-deep"
              >
                {t.more} →
              </a>
              {!soft && (
              <a
                href={CRAFT_APP_URL}
                aria-label={`${t.small} App Store: BabyMo Craft`}
                className="tap inline-flex min-h-[48px] items-center gap-2 rounded-[14px] bg-black px-4 text-white hover:bg-[#1c1c1e]"
              >
                <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" fill="currentColor"><path d={APPLE} /></svg>
                <span className="text-left">
                  <small className="block text-[10px] font-semibold leading-none opacity-85">{t.small}</small>
                  <span className="block text-[15.5px] font-bold leading-[1.15]">App Store</span>
                </span>
              </a>
              )}
            </div>
            <p className="mt-3 text-[12.5px] font-semibold text-whisper">{t.safe}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const MINI = {
  id: {
    surah: "Belajar surat pendek sambil berpetualang",
    letters: "Belajar huruf hijaiyah sambil berpetualang",
    sub: "Di BabyMo Craft, si kecil mencari 28 huruf hijaiyah di pulau, belajar Iqro sampai surat pendek (Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas, Al-‘Asr, Al-Kautsar), dan setiap huruf, kata, dan ayat dibacakan.",
  },
  en: {
    surah: "Learn the short surahs on an island adventure",
    letters: "Learn the hijaiyah letters on an island adventure",
    sub: "In BabyMo Craft, children find all 28 hijaiyah letters on the island and read Iqro up to the short surahs (Al-Fatihah, Al-Ikhlas, Al-Falaq, An-Nas, Al-‘Asr, Al-Kautsar), with every letter, word and ayah read aloud.",
  },
};

/** Smaller Craft box for the hijaiyah / short-surah articles and the surah pages. */
export function CraftMini({ lang, topic = "letters", className = "" }: { lang: "id" | "en"; topic?: "letters" | "surah"; className?: string }) {
  const t = T[lang];
  const m = MINI[lang];
  const page = asset(CRAFT_PAGE);
  return (
    <aside className={`overflow-hidden rounded-[24px] border border-hairline bg-[linear-gradient(160deg,#DDF1FF_0%,#E9F8EC_65%,#FFF6DC_100%)] dark:bg-[linear-gradient(160deg,#142A3A_0%,#16281D_65%,#2A2414_100%)] ${className}`}>
      <a href={page} className="tap block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(`/assets/craft/${lang}-${topic === "surah" ? "iqro" : "letters"}-v1.webp`)}
          alt={m[topic]}
          width={480}
          height={360}
          loading="lazy"
          className="block aspect-[16/7] h-auto w-full object-cover object-center"
        />
      </a>
      <div className="p-5 sm:p-6">
        <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-wide text-[#2D8CFF]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/assets/craft/icon-v1.png")} alt="" width={24} height={24} className="h-6 w-6 rounded-[7px]" />
          BabyMo Craft · {t.chip}
        </p>
        <p className="font-display mt-2 text-[21px] font-medium leading-snug text-ink">{m[topic]}</p>
        <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{m.sub}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a href={page} className="tap inline-flex min-h-[44px] items-center rounded-full bg-brave px-4 text-[14.5px] font-bold text-paper hover:bg-brave-deep">
            {t.more} →
          </a>
          <a href={CRAFT_APP_URL} aria-label={`${t.small} App Store: BabyMo Craft`} className="tap inline-flex min-h-[44px] items-center gap-2 rounded-[12px] bg-black px-3.5 text-white hover:bg-[#1c1c1e]">
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" fill="currentColor"><path d={APPLE} /></svg>
            <span className="text-left">
              <small className="block text-[9.5px] font-semibold leading-none opacity-85">{t.small}</small>
              <span className="block text-[14.5px] font-bold leading-[1.15]">App Store</span>
            </span>
          </a>
        </div>
        <p className="mt-3 text-[12.5px] font-semibold text-whisper">{t.safe}</p>
      </div>
    </aside>
  );
}
