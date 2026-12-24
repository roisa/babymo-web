import AppStoreBadge from "@/components/AppStoreBadge";
import { APP_STORE_URL } from "@/lib/content/store-pages";
import { asset } from "@/lib/i18n/config";

/**
 * "Two ways to play" (owner, 24 Dec 2026): Baby Mo Web (try in the browser, no
 * install) next to Baby Mo iOS (the full experience), plus BabyMo Craft.
 * Sells peace of mind and a ready-to-use Islamic activity library, not a game count.
 * Never write a price here (Apple shows it per country on the App Store page).
 */
export const CRAFT_APP_URL = "https://apps.apple.com/app/babymo-craft/id6833815711";
const PLAY_URL = "https://play.babymo.id/";
const CRAFT_PAGE = "/island-craft/mocraft/";

const T = {
  id: {
    eyebrow: "Untuk keluarga Anda",
    h: "Tenang untuk orang tua, perpustakaan aktivitas islami yang siap dipakai.",
    sub: "Doa, sholat, wudhu, huruf hijaiyah, dan cerita bergambar — aman, tanpa iklan, dan siap kapan pun si kecil ingin bermain. Pilih cara yang pas untuk keluarga Anda.",
    webT: "Baby Mo Web",
    webS: "Coba game islami langsung di browser. Tanpa perlu instal.",
    webCta: "Main game gratis",
    iosT: "Baby Mo iOS — Pengalaman Lengkap",
    iosS: "Semua yang dibutuhkan si kecil, dalam satu aplikasi:",
    ios: ["Semua 19 game & aktivitas", "Bisa dimainkan offline", "Aplikasi asli untuk iPhone & iPad", "Kontrol orang tua", "Tanpa iklan", "Sekali bayar, tanpa langganan"],
    iosCta: "Lihat Baby Mo di App Store",
    craftT: "Juga dari Baby Mo: BabyMo Craft",
    craftS: "Petualangan di pulau sambil belajar huruf hijaiyah, Iqro, sholat, dan bahasa Inggris.",
    craftWeb: "Tentang BabyMo Craft",
    craftStore: "BabyMo Craft di App Store",
  },
  en: {
    eyebrow: "For your family",
    h: "Peace of mind for parents, a ready-to-use Islamic activity library for your child.",
    sub: "Du'as, prayer, wudu, the Arabic letters and picture books — safe, ad-free and ready whenever your little one wants to play. Choose the way that fits your family.",
    webT: "Baby Mo Web",
    webS: "Try Islamic games directly in the browser. No installation required.",
    webCta: "Play free games",
    iosT: "Baby Mo iOS — Full Experience",
    iosS: "Everything your little one needs, in one app:",
    ios: ["All 19 games & activities", "Offline access", "Native iPhone & iPad experience", "Parental controls", "No advertisements", "One-time payment, no subscription"],
    iosCta: "View Baby Mo on the App Store",
    craftT: "Also from Baby Mo: BabyMo Craft",
    craftS: "An island adventure where children learn the hijaiyah letters, Iqro, prayer and English.",
    craftWeb: "About BabyMo Craft",
    craftStore: "BabyMo Craft on the App Store",
  },
};

export function TwoWays({ lang, id, bare }: { lang: "id" | "en"; id?: string; bare?: boolean }) {
  const t = T[lang];
  const card = "rounded-[26px] border border-hairline bg-paper/90 p-6 shadow-[0_18px_40px_-26px_rgba(20,40,80,.45)] backdrop-blur dark:bg-paper-2/80 sm:p-7";
  return (
    <section id={id} className={bare ? "mb-16" : "mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16"} aria-labelledby="two-ways-h">
      <div className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#E8F4FF,#F1EAFF_55%,#E9FAF0)] p-5 dark:bg-[linear-gradient(135deg,#16263A,#231D38_55%,#152A20)] sm:p-9">
        <p className="text-[13px] font-extrabold uppercase tracking-wide text-[#2D8CFF]">{t.eyebrow}</p>
        <h2 id="two-ways-h" className="font-display mt-1 max-w-3xl text-[26px] leading-tight text-ink sm:text-[34px]">{t.h}</h2>
        <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-soft">{t.sub}</p>

        <div className="mt-7 grid gap-4 md:grid-cols-[1fr_1.35fr]">
          <div className={card + " flex flex-col"}>
            <p className="text-[12.5px] font-extrabold uppercase tracking-wide text-brave">Browser</p>
            <h3 className="font-display mt-1 text-[22px] leading-tight text-ink">{t.webT}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.webS}</p>
            <div className="mt-auto pt-5">
              <a href={PLAY_URL} className="tap inline-flex min-h-[48px] items-center gap-2 rounded-full bg-brave px-5 py-3 text-[15px] font-bold text-paper shadow-[0_10px_24px_-8px_rgba(30,140,83,0.42)] hover:bg-brave-deep">
                {t.webCta} →
              </a>
            </div>
          </div>

          <div className={card + " flex flex-col ring-2 ring-[#2D8CFF]/30"}>
            <p className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#2D8CFF]">iPhone · iPad</p>
            <h3 className="font-display mt-1 text-[22px] leading-tight text-ink">{t.iosT}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{t.iosS}</p>
            <ul className="mt-3 grid gap-x-5 gap-y-2 text-[15px] text-ink sm:grid-cols-2">
              {t.ios.map((x) => (
                <li key={x} className="flex gap-2"><span aria-hidden className="font-bold text-brave">✓</span><span>{x}</span></li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-5">
              <AppStoreBadge lang={lang} className="tap" />
              {APP_STORE_URL && (
                <a href={APP_STORE_URL} className="tap text-[14.5px] font-bold text-[#2D8CFF] underline-offset-4 hover:underline">{t.iosCta} →</a>
              )}
            </div>
          </div>
        </div>

        <div className={card + " mt-4 flex flex-col gap-4 sm:flex-row sm:items-center"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/island-craft/img/icon-180.png")} alt="" width={64} height={64} loading="lazy" className="h-16 w-16 shrink-0 rounded-[16px] shadow-md" />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-[19px] leading-tight text-ink">{t.craftT}</h3>
            <p className="mt-1 text-[14.5px] leading-relaxed text-ink-soft">{t.craftS}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={asset(CRAFT_PAGE)} className="tap text-[14.5px] font-bold text-brave underline-offset-4 hover:underline">{t.craftWeb} →</a>
            <a href={CRAFT_APP_URL} className="tap inline-flex min-h-[44px] items-center rounded-full bg-black px-4 py-2 text-[14px] font-bold text-white">{t.craftStore}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
