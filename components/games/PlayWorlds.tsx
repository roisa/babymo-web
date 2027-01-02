import { asset, type Locale } from "@/lib/i18n/config";
import { APP_STORE_URL } from "@/lib/content/store-pages";
import { CRAFT_APP_URL } from "@/components/TwoWays";
import { CRAFT_PAGE } from "@/components/CraftPromo";
import { TrailerVideo } from "@/components/about/AboutFun";

/**
 * /permainan "worlds" (owner, 2 Jan 2027: the page should show the Baby Mo app,
 * BabyMo Craft and the latest Mo Games, with video, so people want to know more).
 * Videos: the app trailer (tap for sound), the Craft slide cut from the trailer
 * (/assets/craft/<l>-slide-v1.mp4) and 5 s gameplay loops of the newest Mo Games
 * (/games/video/mogames/<game>-v1.mp4, recorded from babymo.id/mogames). Muted loops
 * play only while on screen (the page's VIDEO_JS, data-autoplay). Never state a price.
 */

const STORE = APP_STORE_URL || "https://apps.apple.com/app/baby-mo-islamic-kids-games/id6831891898";
const APPLE =
  "M16.37 12.3c-.02-2.22 1.82-3.29 1.9-3.34-1.04-1.52-2.65-1.72-3.22-1.75-1.36-.14-2.67.81-3.36.81-.7 0-1.76-.79-2.9-.77-1.49.02-2.87.87-3.64 2.2-1.56 2.7-.4 6.68 1.11 8.87.74 1.07 1.62 2.27 2.77 2.23 1.12-.05 1.54-.72 2.89-.72 1.34 0 1.73.72 2.9.7 1.2-.02 1.96-1.08 2.69-2.16.85-1.24 1.2-2.45 1.21-2.51-.03-.01-2.33-.89-2.35-3.56ZM14.17 5.78c.61-.75 1.03-1.78.92-2.81-.88.04-1.96.6-2.59 1.33-.57.65-1.07 1.71-.94 2.72.99.08 2-.5 2.61-1.24Z";

function StoreBadge({ href, l, name }: { href: string; l: Locale; name: string }) {
  return (
    <a href={href} aria-label={`${l === "id" ? "Unduh di" : "Download on the"} App Store: ${name}`} className="tap inline-flex min-h-[48px] items-center gap-2 rounded-[14px] bg-black px-4 text-white hover:bg-[#1c1c1e]">
      <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden="true" fill="currentColor"><path d={APPLE} /></svg>
      <span className="text-left">
        <small className="block text-[10px] font-semibold leading-none opacity-85">{l === "id" ? "Unduh di" : "Download on the"}</small>
        <span className="block text-[15.5px] font-bold leading-[1.15]">App Store</span>
      </span>
    </a>
  );
}

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-x-5 gap-y-2 text-[15px] text-ink sm:grid-cols-2">
      {items.map((x) => (
        <li key={x} className="flex gap-2"><span aria-hidden className="font-bold text-brave">✓</span><span>{x}</span></li>
      ))}
    </ul>
  );
}

/** Featured Mo Games (owner, 2 Jan 2027: "not just new but also the featured games, like the
 *  sunnah archery game"). Lines follow each game's own start screen. */
const FEAT_MO: { dir: string; name: string; age: string; id: string; en: string }[] = [
  { dir: "MoArchery", name: "Mo Archery", age: "3+", id: "Memanah, olahraga yang dianjurkan Rasulullah \uFDFA. Tarik busur, pecahkan rintangan: 100 level di 10 dunia, plus Celengan Sedekah.", en: "Archery, a sport the Prophet \uFDFA encouraged. Pull back the bow and break the barriers: 100 levels in 10 worlds, plus a Sadaqah Jar." },
  { dir: "MoJourney", name: "Journey to Jannah", age: "3+", id: "Lari dan lompat bersama Baby Mo & Baby Ais dalam perjalanan ke masjid.", en: "Run and jump with Baby Mo & Baby Ais on the walk to the masjid." },
  { dir: "BabyMoMusic", name: "Baby Mo Music", age: "1+", id: "Piano, drum, rebana, angklung, dan lainnya. Dimulai dengan Bismillah.", en: "Piano, drums, daff, angklung and more. It starts with Bismillah." },
  { dir: "MoFishing", name: "Mo Fishing", age: "5+", id: "Lempar kail, sentak, dan gulung ikannya, dari kolam sampai lautan.", en: "Throw the hook, strike and reel in the fish, from the pond to the ocean." },
  { dir: "MoColorAndDraw", name: "Mo Color & Draw", age: "3+", id: "Warnai Mo & teman-teman, masjid, hewan dalam Al-Qur\u2019an, atau ketuk Magic!", en: "Colour Mo & friends, the masjid, animals in the Qur\u2019an, or tap Magic!" },
  { dir: "SnakesAndLadders", name: "Snakes and Ladders", age: "3+", id: "Lempar dadu, naiki tangga, hati-hati ular. Seru dimainkan sekeluarga.", en: "Roll the dice, climb the ladders, mind the snakes. Fun for the whole family." },
];

/** The newest Mo Games (folders in roisa/mogames, added 16–17 Dec 2026). Lines from the Mo Games home page. */
const NEW_MO: { dir: string; name: string; id: string; en: string }[] = [
  { dir: "MoKiteFight", name: "Mo Kite Fight", id: "Adu layangan: putuskan benang lawan", en: "Layangan: cut the other kites' strings" },
  { dir: "MoBilliards", name: "Mo Billiards", id: "Tarik, lepas, dan masukkan bola ke lubang", en: "Pull back, let go and pocket the balls" },
  { dir: "MoPaintRace", name: "Mo Paint Race", id: "Warnai lantai paling banyak dalam 60 detik", en: "Paint the most floor in 60 seconds" },
  { dir: "MoBeeGarden", name: "Mo Bee Garden", id: "Kumpulkan nektar dan bawa ke sarangmu", en: "Collect nectar and bring it to your hive" },
  { dir: "MoMarble", name: "Mo Marble", id: "Kelereng: sentil kelereng keluar lingkaran", en: "Kelereng: flick marbles out of the ring" },
  { dir: "MoTag", name: "Mo Tag", id: "Kejar-kejaran: jangan sampai jadi yang jaga", en: "Kejar-kejaran: don't be \u201cit\u201d" },
  { dir: "MoHungryFish", name: "Mo Hungry Fish", id: "Makan ikan kecil, tumbuh besar, hindari ikan besar", en: "Eat smaller fish, grow, avoid the big ones" },
  { dir: "MoBumperCars", name: "Mo Bumper Cars", id: "Senggol lawan sampai jatuh dari panggung", en: "Bump the others off the platform" },
];

const T = {
  id: {
    pick: "Pilih dunia bermainnya",
    tiles: [
      ["#app", "/assets/baby-mo-app-icon-v1.png", "Aplikasi Baby Mo", "Doa, sholat, cerita & 19 game · offline"],
      ["#craft", "/assets/craft/icon-v1.png", "BabyMo Craft", "Petualangan pulau: hijaiyah & Iqro"],
      ["#mogames", "/mogames/brand/icon-512.png", "Mo Games", "25 game seru: memanah, musik & yang baru"],
      ["#web", "", "Game di browser", "Gratis, langsung main"],
    ],
    appEy: "iPhone · iPad · Apple Watch",
    appH: "Aplikasi Baby Mo: satu teman untuk seharian",
    appS: "Dari doa bangun tidur sampai rutinitas tidur, semua yang ada di halaman ini ikut di saku, dan tetap jalan tanpa internet.",
    appList: ["19 game & aktivitas", "Doa harian, dibacakan", "Latihan wudhu & sholat", "Buku cerita bergambar", "Dreamtime: rutinitas tidur", "Bisa offline · tanpa iklan"],
    appMore: "Lihat semua fitur",
    vLabel: "Cuplikan aplikasi Baby Mo",
    sOn: "Nyalakan suara", sOff: "Matikan suara",
    crEy: "Untuk si kecil yang sudah lebih besar",
    crH: "BabyMo Craft: petualangan pulau sambil belajar",
    crS: "Si kecil menjelajah pulau bersama Baby Mo, mencari 28 huruf hijaiyah, belajar Iqro sampai surat pendek, sholat berjamaah di masjid desa, dan balapan gokart sambil berhitung.",
    crList: ["28 huruf hijaiyah", "Iqro & surat pendek", "Wudhu & sholat", "Bahasa Inggris & berhitung"],
    crMore: "Lihat BabyMo Craft",
    moEy: "Koleksi game Baby Mo",
    moH: "Mo Games: main dengan cara islami",
    moS: "25 game seru bersama Baby Mo dan Baby Ais, langsung di browser. Setiap game dimulai dengan Bismillah, dan saat waktu sholat tiba, game berhenti sejenak mengajak sholat dulu.",
    moChips: ["Berhenti saat waktu sholat", "Tanpa iklan", "Tanpa data", "Bisa offline"],
    moFeat: "Pilihan",
    moFeatH: "Game pilihan",
    moNewH: "Baru di Mo Games",
    moAge: "Usia",
    moNew: "Baru",
    moPlay: "Main Mo Games",
    webH: "Game Baby Mo di browser",
    webS: "Gratis, tanpa instal: doa, huruf hijaiyah, wudhu dan akhlak baik lewat main.",
  },
  en: {
    pick: "Pick a world to play in",
    tiles: [
      ["#app", "/assets/baby-mo-app-icon-v1.png", "Baby Mo app", "Du'as, prayer, stories & 19 games · offline"],
      ["#craft", "/assets/craft/icon-v1.png", "BabyMo Craft", "An island adventure: letters & Iqro"],
      ["#mogames", "/mogames/brand/icon-512.png", "Mo Games", "25 fun games: archery, music & new ones"],
      ["#web", "", "Browser games", "Free, play straight away"],
    ],
    appEy: "iPhone · iPad · Apple Watch",
    appH: "The Baby Mo app: one friend for the whole day",
    appS: "From the waking-up du'a to the bedtime routine, everything on this page fits in your pocket, and it keeps working without internet.",
    appList: ["19 games & activities", "Daily du'as, read aloud", "Wudu & prayer practice", "Picture books", "Dreamtime bedtime routine", "Works offline · no ads"],
    appMore: "See every feature",
    vLabel: "A look inside the Baby Mo app",
    sOn: "Sound on", sOff: "Sound off",
    crEy: "For a slightly older child",
    crH: "BabyMo Craft: an island adventure that teaches",
    crS: "Children explore a cozy island with Baby Mo, find all 28 hijaiyah letters, read Iqro up to the short surahs, pray with the village at the masjid and race go-karts while counting.",
    crList: ["28 hijaiyah letters", "Iqro & short surahs", "Wudu & prayer", "English & maths"],
    crMore: "See BabyMo Craft",
    moEy: "The Baby Mo game collection",
    moH: "Mo Games: play the Islamic way",
    moS: "25 fun games with Baby Mo and Baby Ais, right in the browser. Every game starts with Bismillah, and when it is time to pray, the game pauses and invites everyone to pray first.",
    moChips: ["Pauses at prayer time", "No ads", "No data collected", "Works offline"],
    moFeat: "Featured",
    moFeatH: "Featured games",
    moNewH: "New in Mo Games",
    moAge: "Ages",
    moNew: "New",
    moPlay: "Play Mo Games",
    webH: "Baby Mo games in the browser",
    webS: "Free, nothing to install: du'as, hijaiyah letters, wudu and good character through play.",
  },
};

export function WorldTiles({ l }: { l: Locale }) {
  const t = T[l];
  return (
    <nav aria-label={t.pick} className="mb-14">
      <p className="text-[13px] font-extrabold uppercase tracking-wide text-whisper">{t.pick}</p>
      <ul className="-mx-5 mt-3 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {t.tiles.map(([href, icon, name, line]) => (
          <li key={href} className="w-[62%] shrink-0 snap-start sm:w-auto">
            <a href={href} className="tap lift flex h-full items-center gap-3 rounded-[22px] bg-paper p-3.5 shadow-[0_0_0_1px_var(--color-hairline),0_12px_26px_-18px_rgba(30,60,110,.5)]">
              {icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(icon)} alt="" width={52} height={52} loading="lazy" className="h-[52px] w-[52px] shrink-0 rounded-[14px] shadow-md" />
              ) : (
                <span aria-hidden className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-brave text-[26px] shadow-md">🎮</span>
              )}
              <span className="min-w-0">
                <span className="block text-[15.5px] font-bold leading-tight text-ink">{name}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-whisper">{line}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function AppWorld({ l }: { l: Locale }) {
  const t = T[l];
  return (
    <section id="app" className="mb-16 scroll-mt-24 overflow-hidden rounded-[32px] bg-[linear-gradient(150deg,#E6F6EC_0%,#EAF3FF_60%,#FFF4DA_100%)] p-6 dark:bg-[linear-gradient(150deg,#15291D_0%,#152437_60%,#2A2414_100%)] sm:p-10" aria-labelledby="app-h">
      <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <div className="mx-auto w-[220px] sm:w-[250px] md:order-none">
          <TrailerVideo
            src={asset(`/assets/tentang/trailer-${l}-540-v3.mp4`)}
            poster={asset(`/assets/tentang/trailer-${l}-poster-v3.jpg`)}
            label={t.vLabel}
            soundOn={t.sOn}
            soundOff={t.sOff}
          />
        </div>
        <div>
          <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-wide text-brave">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/assets/baby-mo-app-icon-v1.png")} alt="" width={26} height={26} className="h-[26px] w-[26px] rounded-[7px]" />
            {t.appEy}
          </p>
          <h2 id="app-h" className="font-display mt-2 text-[27px] leading-tight text-ink sm:text-[36px]">{t.appH}</h2>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-ink-soft">{t.appS}</p>
          <Checks items={t.appList} />
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <StoreBadge href={STORE} l={l} name="Baby Mo" />
            <a href={asset("/app/")} className="tap py-3 text-[14.5px] font-bold text-brave hover:underline">{t.appMore} →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CraftWorld({ l }: { l: Locale }) {
  const t = T[l];
  const page = asset(CRAFT_PAGE);
  return (
    <section id="craft" className="mb-16 scroll-mt-24 overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#DDF1FF_0%,#E9F8EC_60%,#FFF6DC_100%)] p-6 dark:bg-[linear-gradient(160deg,#142A3A_0%,#16281D_60%,#2A2414_100%)] sm:p-10" aria-labelledby="craft-w-h">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-wide text-[#2D8CFF]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/assets/craft/icon-v1.png")} alt="" width={26} height={26} className="h-[26px] w-[26px] rounded-[7px]" />
            {t.crEy}
          </p>
          <h2 id="craft-w-h" className="font-display mt-2 text-[27px] leading-tight text-ink sm:text-[36px]">{t.crH}</h2>
          <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-ink-soft">{t.crS}</p>
          <Checks items={t.crList} />
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href={page} className="tap inline-flex min-h-[48px] items-center rounded-full bg-brave px-5 text-[15px] font-bold text-paper hover:bg-brave-deep">{t.crMore} →</a>
            <StoreBadge href={CRAFT_APP_URL} l={l} name="BabyMo Craft" />
          </div>
        </div>
        <a href={page} className="tap mx-auto block w-[220px] overflow-hidden rounded-[26px] border-[6px] border-[#0d0f12] bg-[#0d0f12] shadow-[0_30px_50px_-28px_rgba(10,30,60,.6)] sm:w-[250px] md:-order-none">
          <video
            className="block aspect-[9/16] h-auto w-full rounded-[20px] object-cover"
            src={asset(`/assets/craft/${l}-slide-v1.mp4`)}
            poster={asset(`/assets/craft/${l}-slide-v1.webp`)}
            muted
            loop
            playsInline
            preload="none"
            aria-label="BabyMo Craft"
            data-autoplay=""
          />
        </a>
      </div>
    </section>
  );
}

export function MoGamesWorld({ l }: { l: Locale }) {
  const t = T[l];
  return (
    <section id="mogames" className="mb-16 scroll-mt-24 overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#E85A00,#CC6400_55%,#138A28)] p-6 text-white sm:p-10" aria-labelledby="mogames-h">
      <div className="flex items-center gap-4 [text-shadow:0_1px_2px_rgba(0,0,0,.22)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/mogames/brand/icon-512.png")} alt="" width={84} height={84} className="h-[72px] w-[72px] shrink-0 rounded-[22px] shadow-[0_14px_28px_-12px_rgba(0,0,0,.45)] sm:h-[84px] sm:w-[84px]" />
        <div>
          <p className="text-[12.5px] font-extrabold uppercase tracking-wide text-white/90">{t.moEy}</p>
          <h2 id="mogames-h" className="font-display text-[30px] leading-tight sm:text-[38px]">{t.moH}</h2>
        </div>
      </div>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-white/95 [text-shadow:0_1px_2px_rgba(0,0,0,.22)]">{t.moS}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {t.moChips.map((c) => (
          <li key={c} className="rounded-full bg-white/20 px-3 py-1 text-[13px] font-bold">✓ {c}</li>
        ))}
      </ul>

      <h3 className="font-display mt-8 text-[22px] leading-tight [text-shadow:0_1px_2px_rgba(0,0,0,.22)] sm:text-[26px]">⭐ {t.moFeatH}</h3>
      <ul className="-mx-6 mt-4 flex snap-x gap-3.5 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
        {FEAT_MO.map((g) => {
          const slug = g.dir.toLowerCase();
          return (
            <li key={g.dir} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <a href={asset(`/mogames/${g.dir}/`)} className="tap lift group block h-full overflow-hidden rounded-[22px] bg-paper text-ink shadow-[0_16px_30px_-18px_rgba(0,0,0,.5)]">
                <span className="relative block">
                  <video
                    className="block aspect-[720/332] h-auto w-full bg-[#1d3b52] object-cover"
                    src={asset(`/games/video/mogames/${slug}-v1.mp4`)}
                    poster={asset(`/games/video/mogames/${slug}-v1.webp`)}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={g.name}
                    data-autoplay=""
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-0.5 text-[12px] font-extrabold text-[#C2410C] shadow">⭐ {t.moFeat}</span>
                </span>
                <span className="block p-4">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[17px] font-bold leading-tight">{g.name}</span>
                    <span className="shrink-0 rounded-full bg-[var(--color-sun-soft)] px-2 py-0.5 text-[12px] font-bold text-[var(--color-sun-deep)]">{t.moAge} {g.age}</span>
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-snug text-ink-soft">{g[l]}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <h3 className="font-display mt-8 text-[22px] leading-tight [text-shadow:0_1px_2px_rgba(0,0,0,.22)] sm:text-[26px]">✨ {t.moNewH}</h3>
      <ul className="-mx-6 mt-4 flex snap-x gap-3.5 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
        {NEW_MO.map((g) => {
          const slug = g.dir.toLowerCase();
          return (
            <li key={g.dir} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <a href={asset(`/mogames/${g.dir}/`)} className="tap lift group block h-full overflow-hidden rounded-[22px] bg-paper text-ink shadow-[0_16px_30px_-18px_rgba(0,0,0,.5)]">
                <span className="relative block">
                  <video
                    className="block aspect-[720/332] h-auto w-full bg-[#1d3b52] object-cover"
                    src={asset(`/games/video/mogames/${slug}-v1.mp4`)}
                    poster={asset(`/games/video/mogames/${slug}-v1.webp`)}
                    muted
                    loop
                    playsInline
                    preload="none"
                    aria-label={g.name}
                    data-autoplay=""
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#FFD23F] px-2.5 py-0.5 text-[12px] font-extrabold text-[#5A3200] shadow">{t.moNew}</span>
                </span>
                <span className="block p-3.5">
                  <span className="block text-[16px] font-bold leading-tight">{g.name}</span>
                  <span className="mt-1 block text-[13.5px] leading-snug text-ink-soft">{g[l]} · {l === "id" ? "Usia 5+" : "Ages 5+"}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <a href={asset("/mogames/")} className="tap mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 text-[15.5px] font-bold text-[#E05A00] shadow-[0_10px_24px_-12px_rgba(0,0,0,.45)]">
        ▶ {t.moPlay}
      </a>
    </section>
  );
}

export function WebHead({ l }: { l: Locale }) {
  const t = T[l];
  return (
    <div id="web" className="mb-6 scroll-mt-24">
      <h2 className="font-display text-[28px] leading-tight text-ink sm:text-[34px]">{t.webH}</h2>
      <p className="mt-1 max-w-2xl text-[15.5px] leading-relaxed text-whisper">{t.webS}</p>
    </div>
  );
}
