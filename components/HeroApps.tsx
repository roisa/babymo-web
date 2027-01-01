import { APP_STORE_URL } from "@/lib/content/store-pages";
import { CRAFT_APP_URL } from "@/components/TwoWays";
import { CRAFT_PAGE } from "@/components/CraftPromo";
import { asset } from "@/lib/i18n/config";

/**
 * Front-page hero: both Baby Mo apps side by side, each with its icon and an
 * App Store button (owner, 1 Jan 2027). Never write a price here.
 */
const T = {
  id: {
    label: "Unduh aplikasinya",
    small: "Unduh di",
    about: "Lihat semua fitur aplikasi",
    craft: "Tentang BabyMo Craft",
    apps: [
      { name: "Baby Mo", tag: "Doa, sholat, wudhu & cerita", dev: "iPhone · iPad · Apple Watch" },
      { name: "BabyMo Craft", tag: "Petualangan pulau sambil belajar hijaiyah", dev: "iPhone · iPad" },
    ],
  },
  en: {
    label: "Get the apps",
    small: "Download on the",
    about: "See everything in the app",
    craft: "About BabyMo Craft",
    apps: [
      { name: "Baby Mo", tag: "Du'as, prayer, wudhu & stories", dev: "iPhone · iPad · Apple Watch" },
      { name: "BabyMo Craft", tag: "An island adventure with the hijaiyah letters", dev: "iPhone · iPad" },
    ],
  },
};

const APPLE =
  "M16.37 12.3c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.52-2.65-1.72-3.22-1.75-1.36-.14-2.67.81-3.36.81-.7 0-1.76-.79-2.9-.77-1.49.02-2.87.87-3.64 2.2-1.56 2.7-.4 6.68 1.11 8.87.74 1.07 1.62 2.27 2.77 2.23 1.12-.05 1.54-.72 2.89-.72 1.34 0 1.73.72 2.9.7 1.2-.02 1.96-1.08 2.69-2.16.85-1.24 1.2-2.45 1.21-2.51-.03-.01-2.33-.89-2.35-3.56ZM14.17 5.78c.61-.75 1.03-1.78.92-2.81-.88.04-1.96.6-2.59 1.33-.57.65-1.07 1.71-.94 2.72.99.08 2-.5 2.61-1.24Z";

export default function HeroApps({ lang }: { lang: "id" | "en" }) {
  const t = T[lang];
  const urls = [APP_STORE_URL, CRAFT_APP_URL];
  const icons = [asset("/assets/baby-mo-app-icon-v1.png"), asset("/assets/craft/icon-v1.png")];
  const tints = ["from-brave-soft/90", "from-sky-soft/90"];
  return (
    <div className="mt-8 max-w-[560px]">
      <p className="mb-3 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.08em] text-whisper">
        <span aria-hidden className="h-px w-6 bg-hairline" />
        {t.label}
      </p>
      <div className="grid grid-cols-2 gap-3">
        {t.apps.map((a, i) =>
          urls[i] ? (
            <a
              key={a.name}
              href={urls[i]!}
              aria-label={`${t.small} App Store: ${a.name}`}
              className={`tap group relative flex flex-col overflow-hidden rounded-[24px] border border-hairline bg-gradient-to-b ${tints[i]} to-paper p-3.5 shadow-[0_14px_34px_-18px_rgba(20,40,30,0.35)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-4`}
            >
              <img
                src={icons[i]}
                alt=""
                width={60}
                height={60}
                className="h-[60px] w-[60px] rounded-[14px] shadow-[0_6px_14px_-6px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:h-[68px] sm:w-[68px] sm:rounded-[16px]"
              />
              <span className="mt-3 block font-display text-[18px] font-semibold leading-tight text-ink sm:text-[20px]">{a.name}</span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-soft">{a.tag}</span>
              <span className="mt-1 block text-[12.5px] font-semibold leading-snug text-whisper">{a.dev}</span>
              <span className="mt-auto flex pt-3.5">
                <span className="inline-flex w-full items-center justify-center gap-2 rounded-[12px] border border-white/25 bg-black px-3 py-2 text-white shadow-[0_10px_22px_-12px_rgba(0,0,0,0.7)] transition-colors group-hover:bg-[#1c1c1e]">
                  <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" fill="currentColor" className="shrink-0">
                    <path d={APPLE} />
                  </svg>
                  <span className="text-left">
                    <small className="block text-[9.5px] font-semibold leading-none opacity-85">{t.small}</small>
                    <span className="block text-[15.5px] font-bold leading-[1.15] tracking-[-0.01em]">App Store</span>
                  </span>
                </span>
              </span>
            </a>
          ) : null,
        )}
      </div>
      <div className="mt-1 flex flex-wrap gap-x-5">
        <a href={asset("/app/")} className="tap inline-block py-3 text-[14px] font-semibold text-whisper hover:text-ink">
          {t.about} →
        </a>
        <a href={asset(CRAFT_PAGE)} className="tap inline-block py-3 text-[14px] font-semibold text-whisper hover:text-ink">
          {t.craft} →
        </a>
      </div>
    </div>
  );
}
