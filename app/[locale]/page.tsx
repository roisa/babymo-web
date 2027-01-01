import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  type Locale,
  asset,
  isLocale,
  locales,
  pathFor,
  absoluteUrl,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import HeroApps from "@/components/HeroApps";
import { MobileNav } from "@/components/MobileNav";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { HeroAura } from "@/components/HeroAura";
import { VideoSection } from "@/components/video/VideoSection";
import { SavedHomeSection } from "@/components/SavedShelf";
import { BookmarkButton } from "@/components/BookmarkButton";
import { MascotGreeting } from "@/components/MascotGreeting";
import { HeroMascot } from "@/components/HeroMascot";
import { Star8, StarDivider } from "@/components/Star8";
import { YouTubeBand } from "@/components/YouTubeBand";
import { getDoaOfTheDay } from "@/lib/doa-of-the-day";
import { faqSchema, graph, itemListSchema } from "@/lib/seo/schemas";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content/blog";
import { getAllGames } from "@/lib/content/games";
import { GameIcon } from "@/components/GameIcon";
import { getAllCatatan } from "@/lib/content/catatan";
import {
  getCurrentIslamicEvent,
  eventStatus,
  daysUntil,
  currentHijriMonth,
} from "@/lib/islamic-calendar";
import { labelize } from "@/lib/labelize";
import { CraftPromo } from "@/components/CraftPromo";
import { APP_STORE_URL } from "@/lib/content/store-pages";
import { StoryArt } from "@/components/story-art/StoryArt";
import { illusFor } from "@/lib/cerita/illus";
import { ageOf } from "@/lib/cerita/series";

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
  return buildMetadata({ locale });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDictionary(l);
  const allGames = getAllGames();
  const allPosts = getAllBlogPosts();
  const { doa: doaToday, contextEvent: doaEvent } = getDoaOfTheDay();
  const posts = allPosts.slice(0, 3);
  const allCerita = getAllCatatan();
  // Bedtime row: real picture-book covers (same art as the Stories shelf).
  const coverBooks = allCerita
    .filter((n) => n.kind === "story")
    .map((n) => ({ n, art: illusFor(n.slug)?.[0] }))
    .filter((b): b is { n: (typeof allCerita)[number]; art: NonNullable<typeof b.art> } => !!b.art)
    .slice(0, 4);
  // Auto-pick a seasonal event from the Islamic calendar. Falls back
  // to the hard-coded Hijri new year post if the matching blog slug
  // hasn't been written yet.
  const currentEvent = getCurrentIslamicEvent();
  const eventPost = currentEvent?.blogSlug
    ? getBlogPostBySlug(currentEvent.blogSlug)
    : null;
  const featured = eventPost ?? getBlogPostBySlug("doa-awal-tahun-hijriyah-untuk-anak");
  const eventState = currentEvent ? eventStatus(currentEvent) : null;
  const eventDays = currentEvent ? daysUntil(currentEvent) : 0;
  const hijriMonthLabel = currentHijriMonth(l);

  // Pre-split hero title into spans for the word-rise animation
  const heroWords = (dict.home.heroTitleA + " " + dict.home.heroTitleB)
    .split(/\s+/)
    .filter(Boolean);
  // Second clause of the vision line is tinted green.
  const heroSplit = dict.home.heroTitleA.split(/\s+/).filter(Boolean).length;

  return (
    <>
      <Header locale={l} currentPath="/" />
      <div className="scroll-progress" aria-hidden />

      <main id="main" className="pb-28 md:pb-0">
        {/* ── HERO — the vision, said once ── */}
        <section className="relative overflow-hidden">
          {/* Animated aura behind content */}
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
            <HeroAura />
          </div>

          <div className="mx-auto max-w-6xl px-5 pb-14 pt-2 sm:px-7 sm:pb-20 sm:pt-20">
            <div className="grid items-center gap-1 sm:gap-12 md:grid-cols-[1.05fr_0.95fr]">
              <div>
                <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-brave-soft px-3 py-1 text-[12.5px] font-semibold normal-case-label text-brave-deep [@media(max-height:600px)]:hidden sm:mt-0">
                  <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-brave text-brave" />
                  {dict.home.eyebrow}
                </span>
                <h1 className="font-display hero-words mt-3 text-[33px] font-medium leading-[1.08] text-ink [@media(max-height:600px)]:text-[28px] min-[400px]:text-[35px] sm:mt-5 sm:text-[50px] md:text-[56px]">
                  {heroWords.slice(0, heroSplit).map((w, i) => (
                    <Fragment key={i}>
                      <span>{w}</span>{" "}
                    </Fragment>
                  ))}
                  {/* Second clause = one gradient phrase (inline, so it wraps). */}
                  <span className="hero-grad text-grad-hero">{dict.home.heroTitleB}</span>
                </h1>
                <p className="mt-3 max-w-lg text-[16px] leading-[1.55] text-whisper sm:mt-6 sm:text-[17px] sm:leading-[1.6]">
                  {dict.home.heroSub}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-9">
                  <a
                    href="#sehari"
                    className="magnet tap inline-flex items-center gap-2 rounded-full bg-brave px-5 py-3 text-[14px] font-semibold text-paper shadow-[0_10px_24px_-8px_rgba(30,140,83,0.42)] hover:bg-brave-deep"
                  >
                    {l === "id" ? "Mulai hari ini" : "Start today"} ↓
                  </a>
                  <Link
                    href={pathFor(l, "/tentang")}
                    className="magnet tap inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/80 px-5 py-3 text-[14px] font-semibold text-ink backdrop-blur hover:border-brave/40"
                  >
                    {l === "id" ? "Kenalan dengan Baby Mo" : "Meet Baby Mo"}
                  </Link>
                </div>
                {/* Both apps on the App Store */}
                <HeroApps lang={l} />
              </div>

              <div className="relative isolate order-first w-full sm:order-none sm:mx-auto sm:max-w-md md:max-w-none">
                {/* Baby Mo speech bubble — random rotating greeting */}
                <MascotGreeting locale={l} />
                {/* Sparkles around mascot */}
                <span aria-hidden className="sparkle" style={{ top: "8%", left: "12%", "--sz": "12px", "--dur": "3.4s", "--delay": "0.3s" } as React.CSSProperties}>✦</span>
                <span aria-hidden className="sparkle" style={{ top: "20%", right: "18%", "--sz": "16px", "--dur": "4s", "--delay": "1.2s" } as React.CSSProperties}>✧</span>
                <span aria-hidden className="sparkle" style={{ bottom: "30%", left: "8%", "--sz": "10px", "--dur": "3s", "--delay": "0.8s" } as React.CSSProperties}>·</span>
                <span aria-hidden className="sparkle" style={{ bottom: "12%", right: "10%", "--sz": "14px", "--dur": "3.6s", "--delay": "2.1s" } as React.CSSProperties}>✦</span>
                <span aria-hidden className="sparkle" style={{ top: "48%", right: "5%", "--sz": "9px", "--dur": "3.2s", "--delay": "1.6s" } as React.CSSProperties}>·</span>

                {/* WebP-first hero (LCP). HeroMascot renders the static
                    <picture> and cross-fades the pose set on top, hiding the
                    static layer declaratively so only one Baby Mo ever shows. */}
                {/* Soft 8-point star halo behind Baby Mo */}
                <Star8 className="star-halo pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[86%] -translate-x-1/2 -translate-y-1/2 text-brave-soft" />
                {/* Phones: Mo stands on the right, his bubble on the left (row). */}
                <div className="mb-3 ml-auto mr-1 w-[200px] [@media(max-height:600px)]:mb-1 [@media(max-height:600px)]:w-[150px] sm:mx-0 sm:mb-0 sm:w-full">
                  <HeroMascot alt="Baby Mo" tapHint={l === "id" ? "👆 Ketuk Baby Mo!" : "👆 Tap Baby Mo!"} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Seasonal Islamic-calendar banner (auto-picked) ── */}
        {featured && currentEvent && (
          <Reveal>
            <section className="mx-auto max-w-6xl px-5 pb-2 sm:px-7">
              <div className="overflow-hidden rounded-[28px] border border-hairline bg-paper">
                <Link
                  href={pathFor(l, `/blog/${featured.slug}`)}
                  className="lift tap group relative block"
                >
                  <div className="grid items-center gap-6 p-7 sm:grid-cols-[auto_1fr_auto] sm:p-8">
                    <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-clay-soft text-clay sm:flex">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                        <path d="M12 2a7 7 0 1 0 7 7c0-.3 0-.6-.1-.9A5.5 5.5 0 0 1 12 2Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="flex items-center gap-2 text-[12.5px] font-semibold normal-case-label text-clay">
                        <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-clay text-clay" />
                        {eventState === "active"
                          ? l === "id" ? "Sedang berlangsung" : "Happening now"
                          : l === "id" ? `${eventDays} hari lagi` : `In ${eventDays} days`}
                        {" · "}
                        {currentEvent.hijri}
                      </p>
                      <h2 className="mt-1.5 font-serif text-[20px] font-medium leading-snug text-ink group-hover:text-sage-deep sm:text-[22px]">
                        {featured.title[l]}
                      </h2>
                      <p className="mt-1 text-[14px] leading-relaxed text-whisper">
                        {currentEvent.caption[l]}
                      </p>
                    </div>
                    <span className="hidden whitespace-nowrap text-[13.5px] font-semibold text-sage-deep sm:inline">
                      {l === "id" ? "Baca panduan →" : "Read guide →"}
                    </span>
                  </div>
                </Link>
                <Link
                  href={pathFor(l, "/kalender")}
                  className="tap flex items-center justify-between gap-3 border-t border-hairline bg-paper-2/60 px-7 py-3 text-[12.5px] hover:bg-paper-2 sm:px-8"
                >
                  <span className="flex items-center gap-2 text-whisper">
                    <span aria-hidden>📅</span>
                    <span className="font-medium text-ink">{hijriMonthLabel}</span>
                    <span aria-hidden className="hidden sm:inline">·</span>
                    <span className="hidden sm:inline">
                      {l === "id"
                        ? "Lihat kalender islam lengkap"
                        : "Open the full Islamic calendar"}
                    </span>
                  </span>
                  <span className="font-semibold text-brave-deep">
                    {l === "id" ? "Buka →" : "Open →"}
                  </span>
                </Link>
              </div>
            </section>
          </Reveal>
        )}

        {/* ── SATU HARI BERSAMA BABY MO — the vision, shown not told ── */}
        <section className="day">
          <div className="mx-auto max-w-6xl px-5 pt-14 sm:px-7 sm:pt-20">
            <Reveal>
              <div id="sehari" className="max-w-2xl scroll-mt-[-12px]">
                <h2 className="tracking-display font-display text-grad text-[32px] font-medium leading-tight sm:text-[42px]">
                  {l === "id" ? "Satu hari bersama Baby Mo" : "A day with Baby Mo"}
                </h2>
                <p className="mt-2 text-[15.5px] text-whisper">
                  {l === "id"
                    ? "Pagi berdoa, siang bermain, malam bercerita."
                    : "Pray in the morning, play by day, stories at night."}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Pagi — du'a of the day */}
          <Reveal>
            <div className="moment moment--pagi">
              <span aria-hidden className="sky-sun" />
              <div className="mx-auto max-w-6xl px-5 pb-12 pt-8 sm:px-7 sm:py-16">
                <div className="grid gap-x-5 gap-y-4 md:grid-cols-[0.95fr_1.05fr] md:grid-rows-[1fr_auto]">
                  <div className="md:col-start-1 md:row-start-1 md:self-end">
                    <MomentLabel icon="🌅" text={l === "id" ? "Pagi · Doa hari ini" : "Morning · Today's du'a"} />
                    <h3 className="font-display text-grad mt-3 text-[28px] font-medium leading-tight sm:text-[36px]">
                      {doaToday.title[l]}
                    </h3>
                  </div>
                  <Link
                    href={pathFor(l, `/doa/${doaToday.slug}`)}
                    className="lift tap group flex flex-col justify-center rounded-[28px] border border-hairline bg-paper p-6 sm:p-10 md:col-start-2 md:row-span-2 md:row-start-1"
                  >
                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-[26px] leading-[1.9] text-ink sm:text-[38px]"
                    >
                      {doaToday.arabic}
                    </p>
                    <p className="mt-4 text-[15px] leading-relaxed text-whisper group-hover:text-ink-soft">
                      {doaToday.translation[l]}
                    </p>
                    <p className="mt-3 text-[12.5px] text-whisper">
                      — {doaToday.source.reference}
                    </p>
                  </Link>
                  <div className="md:col-start-1 md:row-start-2 md:self-start">
                    <p className="mt-1 text-[15.5px] leading-relaxed text-whisper">
                      {doaEvent
                        ? l === "id"
                          ? `Bertepatan dengan ${doaEvent.name.id} — baca bersama si kecil hari ini.`
                          : `Coinciding with ${doaEvent.name.en} — read it with your little one today.`
                        : l === "id"
                          ? "Satu doa untuk dibaca bersama si kecil. Berganti setiap hari."
                          : "One du'a to read with your little one. New every day."}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={pathFor(l, `/doa/${doaToday.slug}`)}
                        className="magnet tap inline-flex items-center gap-2 rounded-full bg-brave px-5 py-3 text-[14px] font-semibold text-paper shadow-[0_10px_24px_-8px_rgba(30,140,83,0.42)] hover:bg-brave-deep"
                      >
                        {l === "id" ? "Buka doa" : "Open du'a"}
                      </Link>
                      <BookmarkButton
                        type="doa"
                        slug={doaToday.slug}
                        title={doaToday.title[l]}
                        url={`/doa/${doaToday.slug}`}
                        locale={l}
                      />
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(
                          (l === "id"
                            ? `Doa Hari Ini 🤲\n${doaToday.title.id}\n\n${doaToday.arabic}\n\n"${doaToday.translation.id}"\n\nBaca bareng anak: `
                            : `Du'a of the Day 🤲\n${doaToday.title.en}\n\n${doaToday.arabic}\n\n"${doaToday.translation.en}"\n\nRead it with your child: `) +
                            absoluteUrl(l, `/doa/${doaToday.slug}`),
                        )}`}
                        target="_blank"
                        rel="noopener"
                        aria-label={l === "id" ? "Bagikan ke WhatsApp" : "Share on WhatsApp"}
                        className="tap inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-3 text-[14px] font-semibold text-ink hover:border-sage/50"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-[#25D366]">
                          <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.16L2 22l4.95-1.3A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 0 1 6.86 12.4l-.2.32.6 2.18-2.24-.59-.31.18a8.1 8.1 0 1 1-4.71-14.7Zm-2.78 4.2c-.13 0-.34.05-.52.25-.18.2-.69.67-.69 1.64s.71 1.9.81 2.03c.1.13 1.39 2.21 3.43 3.02 1.7.67 2.05.54 2.42.5.37-.03 1.2-.49 1.37-.96.17-.47.17-.87.12-.96-.05-.08-.18-.13-.37-.23s-1.2-.59-1.38-.66c-.18-.07-.32-.1-.46.1-.13.2-.52.66-.64.8-.12.13-.23.15-.43.05a5.6 5.6 0 0 1-1.65-1.02 6.2 6.2 0 0 1-1.14-1.42c-.12-.2-.01-.31.09-.41.09-.09.2-.23.3-.35.1-.12.13-.2.2-.34.06-.13.03-.25-.02-.35-.05-.1-.45-1.1-.62-1.5-.16-.4-.33-.34-.45-.34Z" />
                        </svg>
                        {l === "id" ? "Bagikan" : "Share"}
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </Reveal>

          {/* Siang — play */}
          <Reveal>
            <div className="moment moment--siang">
              <span aria-hidden className="sky-cloud" style={{ top: "14%", left: "6%" }} />
              <span aria-hidden className="sky-cloud" style={{ top: "8%", right: "12%", transform: "scale(0.7)", animationDirection: "reverse" }} />
              <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16">
                <div className="grid items-center gap-8 sm:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <MomentLabel icon="☀️" text={l === "id" ? "Siang · Bermain sambil belajar" : "Daytime · Learn through play"} />
                    <h3 className="font-display text-grad mt-3 text-[28px] font-medium leading-tight sm:text-[36px]">
                      {l === "id"
                        ? `${allGames.length} permainan gratis`
                        : `${allGames.length} free games`}
                    </h3>
                    <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-whisper">
                      {l === "id"
                        ? "Hijaiyah, doa, dan akhlak baik — lewat main."
                        : "Hijaiyah, du'a, and good manners — through play."}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={pathFor(l, "/permainan")}
                        className="magnet tap inline-flex items-center gap-2 rounded-full bg-brave px-5 py-3 text-[14px] font-semibold text-paper hover:bg-brave-deep"
                      >
                        {l === "id" ? "Main sekarang" : "Play now"}
                      </Link>
                      <Link
                        href={pathFor(l, "/apps/kids-activity")}
                        className="tap inline-flex items-center gap-2 rounded-full border border-hairline bg-paper/80 px-4 py-3 text-[14px] font-semibold text-ink hover:border-brave/40"
                      >
                        <span aria-hidden>🖍️</span>
                        {l === "id" ? "Lembar aktivitas" : "Activity sheets"}
                      </Link>
                    </div>
                    <a
                      href={APP_STORE_URL ?? asset("/app/")}
                      className="tap mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-paper/85 py-1.5 pl-1.5 pr-4 text-[13.5px] font-semibold text-ink-soft shadow-sm hover:text-ink dark:bg-paper-2/80"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset("/assets/baby-mo-app-icon-v1.png")} alt="" width={30} height={30} loading="lazy" className="h-[30px] w-[30px] rounded-[8px]" />
                      {l === "id" ? "Gratis online di sini · offline di mana saja dengan aplikasi" : "Free online here · offline anywhere with the app"} →
                    </a>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {allGames.slice(0, 6).map((g) => (
                      <GameIcon
                        key={g.slug}
                        slug={g.slug}
                        className="lift aspect-square h-auto w-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Malam — bedtime stories */}
          <Reveal>
            <div className="moment moment--malam">
              <span aria-hidden className="sky-moon" />
              {STARS.map(([top, left, d], i) => (
                <span key={i} aria-hidden className="sky-star" style={{ top, left, ["--d" as string]: d }} />
              ))}
              <div className="mx-auto max-w-6xl px-5 py-12 sm:px-7 sm:py-16">
                <div className="flex flex-wrap items-end justify-between gap-6">
                  <div className="max-w-xl">
                    <MomentLabel icon="🌙" text={l === "id" ? "Malam · Cerita sebelum tidur" : "Night · Bedtime stories"} />
                    <h3 className="font-display text-grad mt-3 text-[28px] font-medium leading-tight sm:text-[36px]">
                      {l === "id" ? "Cerita Baby Mo & Baby Ais" : "Baby Mo & Baby Ais stories"}
                    </h3>
                  </div>
                  <Link
                    href={pathFor(l, "/cerita")}
                    prefetch={false}
                    className="tap -my-3 whitespace-nowrap py-3 text-[14px] font-semibold text-sage-deep hover:underline"
                  >
                    {dict.home.viewAll} →
                  </Link>
                </div>
                <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                  {coverBooks.map(({ n, art }, i) => (
                    <Link
                      key={n.slug}
                      href={pathFor(l, `/cerita/${n.slug}`)}
                      className="shelf-book tap group block w-[46%] shrink-0 snap-start sm:w-auto"
                      style={{ ["--tilt" as string]: `${(i % 3) - 1}deg` }}
                    >
                      <div className="book-cover relative">
                        <div className="book-art book-art--illus overflow-hidden">
                          <StoryArt scene={art} title={art.alt[l]} portrait />
                        </div>
                        <span className="book-spine" aria-hidden />
                        <span className="book-chip">👶 {l === "id" ? `${ageOf(n.slug)} th` : `ages ${ageOf(n.slug)}`}</span>
                        <span className="book-title font-display">{n.title[l]}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 px-1 text-[13px] leading-snug text-whisper">{n.hook[l]}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <StarDivider className="pt-14 sm:pt-16" />

        {/* Both apps live in the hero (HeroApps) and web games in Daytime, so the
            old "two ways to play" block is no longer repeated here (iPhone audit,
            1 Jan 2027: it added ~1.8 screens). It stays on /permainan.
            BabyMo Craft gets its own band (owner, 1 Jan 2027). */}
        <div className="mx-auto max-w-6xl px-5 pt-4 sm:px-7">
          <Reveal>
            <CraftPromo lang={l} soft />
          </Reveal>
        </div>

        {/* ── TERSIMPAN UNTUKMU — only renders if user has saves ── */}
        <SavedHomeSection locale={l} />

        {/* ── PROMISE + FOUNDER — an open picture book ── */}
        <section className="mx-auto max-w-6xl px-5 pb-14 pt-24 sm:px-7 sm:pb-20 sm:pt-28">
          <Reveal>
            <div className="book relative">
              {/* Baby Mo peeking over the top of the book */}
              <img
                src={asset("/baby-mo-poses/baby-mo-idea.png")}
                alt=""
                width={160}
                height={160}
                loading="lazy"
                className="peek pointer-events-none absolute -top-[86px] right-8 w-[110px] select-none sm:right-16 sm:w-[132px] sm:-top-[104px]"
                draggable={false}
              />
              <div className="grid md:grid-cols-2">
                {/* Left page — founder */}
                <div className="book-page flex flex-col justify-center gap-5 p-7 sm:p-10">
                  <div className="relative h-[112px] w-[112px]">
                    <Star8 className="absolute inset-0 h-full w-full text-sage-soft" />
                    <img
                      src={asset("/baby-mo-poses/baby-mo-thank-you.png")}
                      alt=""
                      width={120}
                      height={120}
                      loading="lazy"
                      className="relative h-full w-full select-none object-contain p-2"
                      draggable={false}
                    />
                  </div>
                  <p className="font-display text-[24px] font-medium leading-snug text-ink sm:text-[28px]">
                    {l === "id"
                      ? "“Dibuat oleh Abi & Umi untuk Mo dan Ais — dan untuk anakmu juga.”"
                      : "“Made by Abi & Umi for Mo and Ais — and for your child too.”"}
                  </p>
                  <Link
                    href={pathFor(l, "/tentang")}
                    className="tap -my-3 inline-flex self-start py-3 text-[14px] font-semibold text-sage-deep hover:underline"
                  >
                    {l === "id" ? "Cerita di balik Baby Mo" : "The story behind Baby Mo"} →
                  </Link>
                </div>
                {/* Right page — promise stickers */}
                <div className="book-page book-page--right p-7 sm:p-10">
                  <p className="text-[12.5px] font-semibold normal-case-label text-sage-deep">
                    {dict.home.sections.valuesTitle}
                  </p>
                  <ul className="mt-5 grid gap-4">
                    {dict.home.values.map((v, i) => (
                      <li key={v.title} className={`sticker sticker--${i}`}>
                        <span aria-hidden className="sticker-icon">
                          {["📖", "🛡️", "🌙"][i]}
                        </span>
                        <div>
                          <h3 className="font-serif text-[16.5px] font-medium text-ink">
                            {v.title}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] leading-relaxed text-whisper">
                            {v.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── WATCH — Baby Mo on YouTube + latest videos ── */}
        <Reveal>
          <YouTubeBand locale={l} />
        </Reveal>
        <Reveal>
          <VideoSection locale={l} compact />
        </Reveal>

        <StarDivider className="pt-4" />

        {/* ── FOR PARENTS — blog ── */}
        <section className="mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-7 sm:pb-20 sm:pt-14">
          <Reveal>
            <SectionHead
              title={dict.home.sections.blogTitle}
              sub={dict.home.sections.blogSub}
              viewAll={{ href: pathFor(l, "/blog"), label: dict.home.viewAll }}
            />
          </Reveal>
          <Reveal stagger>
            <div className="-mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 md:grid-cols-3 [&::-webkit-scrollbar]:hidden">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={pathFor(l, `/blog/${p.slug}`)}
                  className="lift tap group w-[80%] shrink-0 snap-start rounded-[22px] border border-hairline bg-paper p-5 sm:w-auto sm:p-6"
                >
                  <div className="text-[12.5px] font-semibold normal-case-label text-sage-deep">
                    {labelize(p.tags[0])}
                  </div>
                  <h3 className="mt-3 font-serif text-[17px] font-medium leading-snug text-ink group-hover:text-sage-deep">
                    {p.title[l]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-whisper sm:line-clamp-none">
                    {p.excerpt[l]}
                  </p>
                  <div className="mt-5 text-[12px] text-whisper">
                    {p.readingTimeMin} {dict.blog.readingTime}
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ── FOLLOW & SUPPORT ── */}
        <section className="border-t border-hairline bg-paper-2">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-7 sm:py-20">
            <Reveal>
              <div className="mb-6 max-w-2xl sm:mb-10">
                <h2 className="tracking-display font-serif text-3xl font-medium text-ink sm:text-4xl">
                  {dict.home.sections.followTitle}
                </h2>
                <p className="mt-2 text-[15.5px] text-whisper">
                  {dict.home.sections.followSub}
                </p>
              </div>
            </Reveal>

            <Reveal stagger>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-3">
                <SocialCard
                  href="https://www.youtube.com/@babymo.official"
                  icon={<YouTubeIcon />}
                  label="YouTube"
                  handle="@babymo.official"
                  accent="bg-[#fff1f1] text-[#c4302b] dark:bg-[#c4302b]/20 dark:text-[#f87264]"
                  locale={l}
                />
                <SocialCard
                  href="https://www.instagram.com/babymo.official"
                  icon={<InstagramIcon />}
                  label="Instagram"
                  handle="@babymo.official"
                  accent="bg-[#fdf2f8] text-[#c2185b] dark:bg-[#c2185b]/20 dark:text-[#f06fa5]"
                  locale={l}
                />
                <SocialCard
                  href="https://www.tiktok.com/@babymo.official"
                  icon={<TikTokIcon />}
                  label="TikTok"
                  handle="@babymo.official"
                  accent="bg-[#f4f4f5] text-ink dark:bg-white/10"
                  locale={l}
                />
              </div>
            </Reveal>

            <Reveal>
              <Link
                href={pathFor(l, "/dukung")}
                className="lift tap mt-3 flex items-center justify-between gap-4 rounded-[22px] border border-hairline bg-paper p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eef4ff] text-[#0070ba]">
                    <PayPalIcon />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold normal-case-label text-clay">
                      {dict.home.sections.supportTitle}
                    </p>
                    <p className="mt-0.5 font-serif text-[18px] font-medium text-ink">
                      {l === "id" ? "Dukung Baby Mo" : "Support Baby Mo"}
                    </p>
                    <p className="mt-0.5 truncate text-[13.5px] text-whisper">
                      {l === "id"
                        ? "QRIS · Saweria · PayPal — sedekah jariyah"
                        : "QRIS · Saweria · PayPal — sadaqah jariyah"}
                    </p>
                  </div>
                </div>
                <span className="hidden text-[13.5px] font-semibold text-clay sm:inline">
                  {l === "id" ? "Lihat cara dukung →" : "See how to give →"}
                </span>
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="border-t border-hairline bg-paper">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:px-7 sm:py-20">
            <Reveal>
              <h2 className="tracking-display font-serif text-3xl font-medium text-ink sm:text-4xl">
                {dict.home.sections.faqTitle}
              </h2>
              <p className="mt-2 text-[15.5px] text-whisper">
                {dict.home.sections.faqSub}
              </p>
              <div className="mt-8 divide-y divide-hairline">
                {dict.faq.items.map((q) => (
                  <details key={q.q} className="group py-5">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15.5px] font-semibold text-ink">
                      <span>{q.q}</span>
                      <span className="text-whisper transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-whisper">
                      {q.a}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer locale={l} currentPath="/" />
      <MobileNav locale={l} />

      <JsonLd
        data={graph(
          itemListSchema(
            l,
            dict.home.sections.ceritaTitle,
            coverBooks.map(({ n }) => ({
              name: n.title[l],
              url: absoluteUrl(l, `/cerita/${n.slug}`),
            })),
          ),
          faqSchema(dict.faq.items),
        )}
      />
    </>
  );
}

// Night-sky star positions for the Malam moment: [top, left, delay].
const STARS: [string, string, string][] = [
  ["8%", "8%", "0s"], ["14%", "26%", "1.1s"], ["6%", "44%", "0.4s"],
  ["22%", "62%", "1.8s"], ["12%", "78%", "0.7s"], ["30%", "90%", "2.2s"],
  ["34%", "14%", "1.5s"], ["40%", "52%", "0.2s"],
];

function MomentLabel({ icon, text }: { icon: string; text: string }) {
  return (
    <p className="moment-label inline-flex self-start items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold normal-case-label">
      <span aria-hidden className="text-[14px]">{icon}</span>
      {text}
    </p>
  );
}

function SocialCard({
  href,
  icon,
  label,
  handle,
  accent,
  locale,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  handle: string;
  accent: string;
  locale: Locale;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="lift tap group flex h-full flex-col items-center gap-2 rounded-[22px] border border-hairline bg-paper p-3.5 text-center sm:items-stretch sm:gap-3 sm:p-5 sm:text-left"
    >
      <span
        className={`flex h-10 w-10 items-center justify-center rounded-2xl ${accent}`}
      >
        {icon}
      </span>
      <div>
        <p className="font-serif text-[16px] font-medium text-ink">{label}</p>
        <p className="mt-0.5 hidden truncate text-[13.5px] text-whisper sm:block">{handle}</p>
      </div>
      <p className="mt-auto hidden text-[12.5px] font-semibold text-sage-deep opacity-0 transition group-hover:opacity-100 sm:block">
        {locale === "id" ? "Buka →" : "Open →"}
      </p>
    </a>
  );
}

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.27 5 12 5 12 5s-6.27 0-7.81.42A2.51 2.51 0 0 0 2.42 7.19 26.1 26.1 0 0 0 2 12a26.1 26.1 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.77C5.73 19 12 19 12 19s6.27 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77A26.1 26.1 0 0 0 22 12a26.1 26.1 0 0 0-.42-4.81ZM10 15V9l5.2 3Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.4 6.5a5.5 5.5 0 0 1-3.7-1.4 5.4 5.4 0 0 1-1.5-2.7H10v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .6 0 .9.1V8.4a6 6 0 0 0-.9-.1 6.5 6.5 0 1 0 6.5 6.5V9.6a8.6 8.6 0 0 0 5.5 2V7.8a5.7 5.7 0 0 1 0-1.3Z" />
    </svg>
  );
}
function PayPalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7.4 21.2H4.6c-.5 0-.8-.4-.8-.9l3-19c.1-.5.5-.8 1-.8h5.7c2.8 0 4.9.6 6 1.9 1 1.1 1.4 2.6 1.1 4.4 0 .1 0 .2-.1.3 0 3.4-2 5.2-5.6 5.2H12c-.5 0-1 .4-1 .9l-.9 7.2c0 .4-.4.7-.7.7Z" />
    </svg>
  );
}

function SectionHead({
  title,
  sub,
  viewAll,
}: {
  title: string;
  sub: string;
  viewAll?: { href: string; label: string };
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="max-w-xl">
        <h2 className="tracking-display font-serif text-3xl font-medium text-ink sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 text-[15.5px] text-whisper">{sub}</p>
      </div>
      {viewAll && (
        <Link
          href={viewAll.href}
          className="tap -my-3 inline-flex shrink-0 items-center whitespace-nowrap py-3 text-[14px] font-semibold text-sage-deep hover:underline"
        >
          {viewAll.label} →
        </Link>
      )}
    </div>
  );
}
