import Link from "next/link";
import { notFound } from "next/navigation";
import { type Locale, asset, isLocale, locales, pathFor } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import HeroApps from "@/components/HeroApps";
import { breadcrumbSchema, graph } from "@/lib/seo/schemas";
import { getAllCatatan } from "@/lib/content/catatan";
import { getAllDoa } from "@/lib/content/doa";
import { getAllGames } from "@/lib/content/games";
import { getAllProphets } from "@/lib/content/prophets";

/**
 * About page (owner, 1 Jan 2027: "boring — make it kids friendly, parents get it
 * at a glance, mobile first"). Order: hello from the family → what's inside
 * (live counts) → meet the family → a day with Mo → why parents trust it →
 * our story → the apps → say hello. Art = render-1 cutouts in /assets/tentang
 * (family line-up: twins same height, Kak Adam a little taller, Abi/Umi adult).
 */

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path: "/tentang",
    title: dict.pages.about.title,
    description: dict.pages.about.description,
  });
}

const PLAY_URL = "https://play.babymo.id/";

type Tone = "brave" | "sky" | "sun" | "berry" | "grape" | "peach";
const TONE: Record<Tone, { card: string; num: string; chip: string }> = {
  brave: { card: "bg-brave-soft", num: "text-brave-deep", chip: "bg-brave text-paper" },
  sky: { card: "bg-sky-soft", num: "text-[var(--color-sky-deep)]", chip: "bg-sky text-paper" },
  sun: { card: "bg-sun-soft", num: "text-[var(--color-sun-deep)]", chip: "bg-sun text-ink dark:text-paper" },
  berry: { card: "bg-berry-soft", num: "text-[var(--color-berry-deep)]", chip: "bg-berry text-paper" },
  grape: { card: "bg-grape-soft", num: "text-[var(--color-grape-deep)]", chip: "bg-grape text-paper" },
  peach: { card: "bg-peach-soft", num: "text-[#B4561C] dark:text-peach", chip: "bg-peach text-paper" },
};

const COPY = {
  id: {
    hello: "Kenalan yuk!",
    bubble: "Assalamu'alaikum! Aku Baby Mo 👋",
    h1a: "Hai, ini Baby Mo",
    h1b: "dan keluarganya!",
    sub: "Teman kecil untuk anak 2–8 tahun: berdoa, belajar sholat & wudhu, bermain, lalu cerita sebelum tidur. Aman, tanpa iklan, dan setiap doa bersumber jelas.",
    ctaMain: "Lihat isinya",
    ctaPlay: "Main di browser",
    statsH: "Apa saja di Baby Mo?",
    stats: { cerita: "cerita bergambar", doa: "doa harian", game: "permainan", nabi: "kisah nabi" },
    famH: "Kenalan dengan keluarga Mo",
    famSub: "Si kecil akan bertemu mereka di setiap cerita dan permainan.",
    swipe: "Geser →",
    fam: [
      { k: "mo", name: "Baby Mo", role: "Si kembar yang ceria", fact: "Penuh rasa ingin tahu dan suka bilang Bismillah sebelum apa pun.", tone: "brave" },
      { k: "ais", name: "Baby Ais", role: "Kembaran Mo", fact: "Suka berbagi, menggambar, dan bertanya banyak hal.", tone: "berry" },
      { k: "adam", name: "Kak Adam", role: "Kakak yang sabar", fact: "Jago tenis dan senang mengajari adik-adiknya.", tone: "sky" },
      { k: "umi", name: "Umi", role: "Ibu yang hangat", fact: "Mengajak berdoa pagi dan membacakan cerita sebelum tidur.", tone: "peach" },
      { k: "abi", name: "Abi", role: "Ayah yang seru", fact: "Teman sholat ke masjid dan main di halaman.", tone: "grape" },
    ] as { k: string; name: string; role: string; fact: string; tone: Tone }[],
    dayH: "Satu hari bersama Mo",
    daySub: "Kebiasaan baik, sedikit demi sedikit, setiap hari.",
    day: [
      { icon: "🌅", time: "Pagi", title: "Berdoa & berwudhu", body: "Doa bangun tidur, doa makan, dan belajar wudhu langkah demi langkah.", href: "/doa", cta: "Buka doa harian", tone: "sun" },
      { icon: "☀️", time: "Siang", title: "Bermain sambil belajar", body: "Huruf hijaiyah, latihan sholat, dan permainan yang lembut untuk si kecil.", href: "/permainan", cta: "Lihat permainan", tone: "sky" },
      { icon: "🌙", time: "Malam", title: "Cerita sebelum tidur", body: "Buku bergambar tentang sabar, berbagi, jujur, dan syukur, lalu doa tidur.", href: "/cerita", cta: "Pilih cerita", tone: "grape" },
    ] as { icon: string; time: string; title: string; body: string; href: string; cta: string; tone: Tone }[],
    trustH: "Kenapa Ayah & Bunda tenang",
    trust: [
      { icon: "📖", title: "Bersumber jelas", body: "Setiap doa & hadith ada sumber dan derajatnya. Naskah ditinjau asatidz mitra." },
      { icon: "🛡️", title: "Aman untuk anak", body: "Tanpa iklan di halaman anak, tanpa data anak, tanpa tautan berisiko." },
      { icon: "🌿", title: "Tenang, tidak berisik", body: "Warna lembut, tanpa kedip-kedip, cerita pendek untuk dibaca bersama." },
      { icon: "🗣️", title: "Dua bahasa", body: "Indonesia & Inggris. Ganti kapan saja." },
    ],
    srcQ: "Sumber & metodologi",
    srcA: "Doa diambil dari Al-Qur'an dan kumpulan hadith shahih (Bukhari, Muslim, Abu Dawud, Tirmidzi). Kami memakai terjemahan yang diakui luas dan terus memperbaiki konten dari masukan pembaca dan reviewer.",
    storyH: "Dari keluarga, untuk keluarga",
    story: "Orang tua muslim sering kesulitan menemukan konten yang ramah anak, bersumber jelas, dan tetap menyenangkan. Baby Mo lahir untuk menjawab itu: doa, hadith, panduan parenting, dan permainan untuk anak usia 2–8 tahun, disusun dengan teliti dan didesain tenang.",
    team: "Kenalan dengan tim",
    appsH: "Bawa Baby Mo ke iPhone & iPad",
    appsSub: "Semua permainan, cerita dibacakan, dan bisa dipakai tanpa internet.",
    byeH: "Ada pertanyaan, koreksi, atau usulan?",
    byeSub: "Kami senang mendengar dari Ayah & Bunda.",
    contact: "Hubungi kami",
    faq: "Pertanyaan umum",
  },
  en: {
    hello: "Say hello!",
    bubble: "Assalamu'alaikum! I'm Baby Mo 👋",
    h1a: "Hi, this is Baby Mo",
    h1b: "and family!",
    sub: "A little friend for ages 2–8: du'as, salah & wudu, gentle games and a story before bed. Safe, ad-free, and every du'a clearly sourced.",
    ctaMain: "See what's inside",
    ctaPlay: "Play in the browser",
    statsH: "What's inside Baby Mo?",
    stats: { cerita: "picture books", doa: "daily du'as", game: "games", nabi: "prophet stories" },
    famH: "Meet Mo's family",
    famSub: "Your child will meet them in every story and game.",
    swipe: "Swipe →",
    fam: [
      { k: "mo", name: "Baby Mo", role: "The cheerful twin", fact: "Curious about everything and says Bismillah before anything.", tone: "brave" },
      { k: "ais", name: "Baby Ais", role: "Mo's twin sister", fact: "Loves sharing, drawing and asking lots of questions.", tone: "berry" },
      { k: "adam", name: "Kak Adam", role: "The patient big brother", fact: "Great at tennis and loves teaching the twins.", tone: "sky" },
      { k: "umi", name: "Umi", role: "Warm-hearted mum", fact: "Starts the day with du'a and reads the bedtime story.", tone: "peach" },
      { k: "abi", name: "Abi", role: "Fun-loving dad", fact: "Walks to the mosque with the kids and plays in the yard.", tone: "grape" },
    ] as { k: string; name: string; role: string; fact: string; tone: Tone }[],
    dayH: "A day with Mo",
    daySub: "Good habits, a little at a time, every day.",
    day: [
      { icon: "🌅", time: "Morning", title: "Du'a & wudu", body: "Waking-up and mealtime du'as, and wudu step by step.", href: "/doa", cta: "Open daily du'as", tone: "sun" },
      { icon: "☀️", time: "Daytime", title: "Learn through play", body: "Arabic letters, salah practice and gentle games for little ones.", href: "/permainan", cta: "See the games", tone: "sky" },
      { icon: "🌙", time: "Night", title: "Bedtime stories", body: "Picture books about patience, sharing, honesty and gratitude, then the sleep du'a.", href: "/cerita", cta: "Pick a story", tone: "grape" },
    ] as { icon: string; time: string; title: string; body: string; href: string; cta: string; tone: Tone }[],
    trustH: "Why parents feel at ease",
    trust: [
      { icon: "📖", title: "Clearly sourced", body: "Every du'a & hadith shows its source and grade. Reviewed by partner asatidz." },
      { icon: "🛡️", title: "Safe for children", body: "No ads on kids' pages, no child data, no risky links." },
      { icon: "🌿", title: "Calm, not noisy", body: "Soft colours, no flashing, short stories to read together." },
      { icon: "🗣️", title: "Two languages", body: "Indonesian & English. Switch any time." },
    ],
    srcQ: "Sources & methodology",
    srcA: "Du'as come from the Qur'an and established hadith collections (Bukhari, Muslim, Abu Dawud, Tirmidhi). We use widely accepted translations and keep refining content from reader and reviewer feedback.",
    storyH: "From a family, for families",
    story: "Muslim parents often struggle to find content that is child-friendly, well-sourced and still joyful. Baby Mo was made for that: du'as, hadith, parenting guidance and games for children aged 2–8, carefully curated and calmly designed.",
    team: "Meet the team",
    appsH: "Take Baby Mo to iPhone & iPad",
    appsSub: "Every game, stories read aloud, and it works without internet.",
    byeH: "Questions, corrections or ideas?",
    byeSub: "We'd love to hear from you.",
    contact: "Contact us",
    faq: "Common questions",
  },
} as const;

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);
  const c = COPY[l];

  // Live counts, so the numbers never go stale.
  const stats: { n: number; label: string; href: string; icon: string; tone: Tone }[] = [
    { n: getAllCatatan().filter((n) => n.kind === "story").length, label: c.stats.cerita, href: "/cerita", icon: "📚", tone: "grape" },
    { n: getAllDoa().length, label: c.stats.doa, href: "/doa", icon: "🤲", tone: "brave" },
    { n: getAllGames().length, label: c.stats.game, href: "/permainan", icon: "🎮", tone: "sky" },
    { n: getAllProphets().length, label: c.stats.nabi, href: "/kisah", icon: "🌟", tone: "sun" },
  ];

  const h2 = "font-display text-[27px] font-medium leading-tight text-ink sm:text-[36px]";

  return (
    <>
      <Header locale={l} currentPath="/tentang" />
      <main id="main" className="overflow-x-clip pb-28 md:pb-16">
        {/* ── HELLO ── */}
        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#E3F3FB_0%,#F1EAFF_55%,var(--color-paper)_100%)] dark:bg-[linear-gradient(180deg,#15303B_0%,#231D38_55%,var(--color-paper)_100%)]">
          <span aria-hidden className="pointer-events-none absolute -left-10 top-16 h-40 w-40 rounded-full bg-sun-soft/80 blur-2xl dark:bg-sun-soft/40" />
          <span aria-hidden className="pointer-events-none absolute -right-8 top-40 h-44 w-44 rounded-full bg-berry-soft/80 blur-2xl dark:bg-berry-soft/40" />
          <div className="relative mx-auto max-w-5xl px-5 pt-6 sm:px-8 sm:pt-10">
            <nav aria-label="Breadcrumb" className="text-xs text-whisper">
              <Link href={pathFor(l)} className="hover:text-ink">
                {dict.nav.home}
              </Link>{" "}
              / <span className="text-ink">{dict.pages.about.title}</span>
            </nav>

            <div className="mt-6 text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-paper/80 px-3.5 py-1 text-[13px] font-bold text-brave-deep shadow-sm backdrop-blur dark:bg-paper-2/70">
                <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-brave text-brave" />
                {c.hello}
              </span>
              <h1 className="font-display mx-auto mt-4 max-w-2xl text-[36px] font-medium leading-[1.08] text-ink sm:text-[54px]">
                {c.h1a} <span className="text-grad-hero">{c.h1b}</span>
              </h1>
            </div>

            {/* The family waves hello; Mo's speech bubble points at him */}
            <div className="relative mx-auto mt-6 max-w-3xl">
              <p className="relative z-10 mx-auto w-fit rounded-2xl bg-paper px-4 py-2 text-[14px] font-bold text-ink shadow-[0_8px_20px_-10px_rgba(20,40,80,.45)] dark:bg-paper-2 sm:text-[16px]">
                {c.bubble}
                <span aria-hidden className="absolute -bottom-1.5 left-[46%] h-3.5 w-3.5 rotate-45 bg-paper dark:bg-paper-2" />
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/assets/tentang/family-v1.webp")}
                alt={l === "id" ? "Abi, Kak Adam, Baby Mo, Baby Ais dan Umi melambaikan tangan" : "Abi, Kak Adam, Baby Mo, Baby Ais and Umi waving hello"}
                width={1100}
                height={622}
                fetchPriority="high"
                className="relative -mt-1 h-auto w-full"
              />
            </div>

            <p className="mx-auto mt-5 max-w-xl text-center text-[16.5px] leading-relaxed text-ink-soft">{c.sub}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pb-10 sm:pb-14">
              <a
                href="#isi"
                className="tap inline-flex items-center gap-2 rounded-full bg-brave px-6 py-3.5 text-[15px] font-bold text-paper shadow-[0_10px_24px_-8px_rgba(30,140,83,0.5)] hover:bg-brave-deep"
              >
                {c.ctaMain} ↓
              </a>
              <a
                href={PLAY_URL}
                className="tap inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/85 px-6 py-3.5 text-[15px] font-bold text-ink backdrop-blur hover:border-brave/40 dark:bg-paper-2/80"
              >
                🎮 {c.ctaPlay}
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* ── WHAT'S INSIDE (live counts) ── */}
          <section id="isi" className="scroll-mt-20 pt-4" aria-labelledby="isi-h">
            <h2 id="isi-h" className="sr-only">{c.statsH}</h2>
            <Reveal stagger>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s) => (
                  <Link
                    key={s.href}
                    href={pathFor(l, s.href)}
                    className={`lift tap group rounded-[22px] ${TONE[s.tone].card} p-4 sm:p-5`}
                  >
                    <span aria-hidden className="text-[26px]">{s.icon}</span>
                    <p className={`font-display mt-1 text-[34px] font-semibold leading-none ${TONE[s.tone].num}`}>{s.n}</p>
                    <p className="mt-1 text-[14px] font-semibold text-ink-soft">
                      {s.label} <span aria-hidden className="opacity-0 transition group-hover:opacity-100">→</span>
                    </p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </section>

          {/* ── MEET THE FAMILY ── */}
          <section className="pt-16 sm:pt-20" aria-labelledby="fam-h">
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 id="fam-h" className={h2}>{c.famH}</h2>
                  <p className="mt-1.5 text-[15px] text-whisper">{c.famSub}</p>
                </div>
                <span aria-hidden className="shrink-0 text-[13px] font-semibold text-whisper sm:hidden">{c.swipe}</span>
              </div>
            </Reveal>
            <div className="-mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {c.fam.map((f) => (
                <article
                  key={f.k}
                  className={`relative w-[62%] shrink-0 snap-center overflow-hidden rounded-[24px] ${TONE[f.tone].card} p-4 pt-3 sm:w-auto`}
                >
                  <span aria-hidden className="absolute inset-x-6 top-[38%] h-24 rounded-full bg-paper/60 blur-xl dark:bg-paper/10" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(`/assets/tentang/${f.k}-v1.webp`)}
                    alt=""
                    width={200}
                    height={360}
                    loading="lazy"
                    className="relative mx-auto h-[170px] w-auto drop-shadow-[0_8px_10px_rgba(20,40,30,.18)]"
                  />
                  <span className={`relative mt-3 inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-bold bg-paper/85 dark:bg-paper-2/70 ${TONE[f.tone].num}`}>{f.role}</span>
                  <h3 className="font-display relative mt-1.5 text-[21px] font-medium text-ink">{f.name}</h3>
                  <p className="relative mt-1 text-[13.5px] leading-snug text-ink-soft">{f.fact}</p>
                </article>
              ))}
            </div>
          </section>

          {/* ── A DAY WITH MO ── */}
          <section className="pt-14 sm:pt-20" aria-labelledby="day-h">
            <Reveal>
              <h2 id="day-h" className={h2}>{c.dayH}</h2>
              <p className="mt-1.5 text-[15px] text-whisper">{c.daySub}</p>
            </Reveal>
            <Reveal stagger>
              <ol className="relative mt-6 grid gap-3 md:grid-cols-3">
                {c.day.map((d) => (
                  <li key={d.href}>
                    <Link
                      href={pathFor(l, d.href)}
                      className={`lift tap group flex h-full gap-4 rounded-[24px] ${TONE[d.tone].card} p-5 md:flex-col md:gap-3`}
                    >
                      <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-paper/80 text-[30px] shadow-sm dark:bg-paper-2/70">
                        {d.icon}
                      </span>
                      <span className="block">
                        <span className={`text-[12.5px] font-bold uppercase tracking-wide ${TONE[d.tone].num}`}>{d.time}</span>
                        <span className="font-display mt-0.5 block text-[20px] font-medium leading-snug text-ink">{d.title}</span>
                        <span className="mt-1 block text-[14px] leading-relaxed text-ink-soft">{d.body}</span>
                        <span className={`mt-2 inline-block text-[14px] font-bold ${TONE[d.tone].num}`}>
                          {d.cta} <span aria-hidden className="inline-block transition group-hover:translate-x-1">→</span>
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          {/* ── WHY PARENTS TRUST IT ── */}
          <section className="pt-14 sm:pt-20" aria-labelledby="trust-h">
            <Reveal>
              <h2 id="trust-h" className={h2}>{c.trustH}</h2>
            </Reveal>
            <Reveal stagger>
              <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {c.trust.map((t) => (
                  <div key={t.title} className="rounded-[22px] border border-hairline bg-paper p-4 dark:bg-paper-2/60 sm:p-5">
                    <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brave-soft text-[22px]">{t.icon}</span>
                    <div>
                      <h3 className="mt-3 text-[15.5px] font-bold leading-snug text-ink">{t.title}</h3>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-whisper">{t.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <details className="group mt-3 rounded-[22px] border border-hairline bg-clay-soft/60 p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15.5px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                📜 {c.srcQ}
                <span aria-hidden className="text-whisper transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-[14.5px] leading-relaxed text-whisper">{c.srcA}</p>
            </details>
          </section>

          {/* ── OUR STORY ── */}
          <section className="pt-14 sm:pt-20" aria-labelledby="story-h">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#FBF2D4,#FCEDE1)] p-6 dark:bg-[linear-gradient(135deg,#332B12,#3A271B)] sm:p-9 sm:pr-52">
                <h2 id="story-h" className="font-display text-[24px] font-medium leading-tight text-ink sm:text-[30px]">{c.storyH}</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">{c.story}</p>
                <div className="flex items-end justify-between gap-3">
                <Link href={pathFor(l, "/tim")} className="tap mb-2 mt-4 inline-flex items-center gap-1 text-[14.5px] font-bold text-brave-deep hover:underline">
                  {c.team} →
                </Link>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("/assets/tentang/mothanks-v1.webp")}
                  alt=""
                  width={190}
                  height={360}
                  loading="lazy"
                  className="-mb-6 -mr-1 h-[120px] w-auto sm:absolute sm:bottom-0 sm:right-10 sm:m-0 sm:h-[220px]"
                />
                </div>
              </div>
            </Reveal>
          </section>

          {/* ── THE APPS ── */}
          <section className="pt-14 sm:pt-20" aria-labelledby="apps-h">
            <Reveal>
              <div className="rounded-[28px] bg-[linear-gradient(135deg,#E8F4FF,#F1EAFF_55%,#E9FAF0)] p-5 dark:bg-[linear-gradient(135deg,#16263A,#231D38_55%,#152A20)] sm:p-9">
                <h2 id="apps-h" className="font-display text-[24px] font-medium leading-tight text-ink sm:text-[30px]">{c.appsH}</h2>
                <p className="mt-1.5 text-[15px] text-ink-soft">{c.appsSub}</p>
                <HeroApps lang={l} />
              </div>
            </Reveal>
          </section>

          {/* ── SAY HELLO ── */}
          <section className="pt-14 text-center sm:pt-20" aria-labelledby="bye-h">
            <Reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/assets/tentang/moyey-v1.webp")}
                alt=""
                width={240}
                height={360}
                loading="lazy"
                className="mx-auto h-[130px] w-auto"
              />
              <h2 id="bye-h" className="font-display mt-3 text-[24px] font-medium text-ink sm:text-[30px]">{c.byeH}</h2>
              <p className="mt-1.5 text-[15px] text-whisper">{c.byeSub}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href={pathFor(l, "/kontak")}
                  className="tap inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-paper transition hover:bg-sage-deep"
                >
                  💌 {c.contact}
                </Link>
                <Link
                  href={pathFor(l, "/faq")}
                  className="tap inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-6 py-3 text-[15px] font-bold text-ink hover:border-brave/40 dark:bg-paper-2"
                >
                  {c.faq}
                </Link>
              </div>
            </Reveal>
          </section>
        </div>
      </main>
      <Footer locale={l} currentPath="/tentang" />
      <MobileNav locale={l} />
      <JsonLd
        data={graph(
          breadcrumbSchema(l, [
            { name: dict.nav.home, path: "/" },
            { name: dict.pages.about.title, path: "/tentang" },
          ])
        )}
      />
    </>
  );
}
