import Link from "next/link";
import { ParentPanel } from "@/components/ParentPanel";
import { StoryCelebrate } from "@/components/StoryCelebrate";
import { notFound } from "next/navigation";
import { type Locale, absoluteUrl, asset, isLocale, locales, pathFor } from "@/lib/i18n/config";
import { posePath } from "@/lib/games/poses";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { ShareBar } from "@/components/ShareBar";
import { BookmarkButton } from "@/components/BookmarkButton";
import { BookReader } from "@/components/BookReader";
import { notFuture } from "@/lib/dates";
import { StoryArt } from "@/components/story-art/StoryArt";
import { illusFor } from "@/lib/cerita/illus";
import { getBookPages } from "@/lib/cerita/picture-books";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, catatanSchema, graph, videoObjectSchema } from "@/lib/seo/schemas";
import { getAllCatatan, getCatatanBySlug } from "@/lib/content/catatan";
import { poseForCatatan, sceneForCatatan, accentForScene } from "@/lib/cerita/scene";
import { getThemesForCatatan } from "@/lib/content/cerita-themes";
import { getDoaBySlug } from "@/lib/content/doa";
import { getHadithBySlug } from "@/lib/content/hadith";
import { getParentingBySlug } from "@/lib/content/parenting";
import { labelize } from "@/lib/labelize";
import { AppLine, AppPlug } from "@/components/AppPlug";
import { seriesOf, ageOf } from "@/lib/cerita/series";

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of locales)
    for (const n of getAllCatatan()) out.push({ locale, slug: n.slug });
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const n = getCatatanBySlug(slug);
  if (!n) return {};
  return buildMetadata({
    locale,
    path: `/cerita/${slug}`,
    title: n.title[locale],
    description: n.hook[locale],
    type: "article",
    image: `https://babymo.id/og/cerita/${locale}/${slug}.jpg`,
  });
}

export default async function CatatanDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const n = getCatatanBySlug(slug);
  if (!n) notFound();
  const dict = getDictionary(l);

  const anchor = resolveAnchor(n.anchor, l);
  const isStory = n.kind === "story";
  const art = illusFor(slug);
  const pb = getBookPages(slug);
  const picture = pb
    ? pb.pages.map((pg) => ({ text: pg.text[l], quote: pg.quote?.[l], scene: { ...pg.scene, at: 0, alt: { id: pg.text.id.slice(0, 80), en: pg.text.en.slice(0, 80) } } }))
    : null;
  const pictureCover = pb ? { ...pb.cover, at: 0, alt: n.title } : null;
  const card = pb?.card ? { title: pb.card.title[l], items: pb.card.items[l] } : null;
  // Kids' stories tuck the parent-facing extras into the Ayah & Bunda panel.
  const ParentWrap = ({ children }: { children: React.ReactNode }) =>
    isStory ? (
      <ParentPanel locale={l} className="mt-10">
        {children}
      </ParentPanel>
    ) : (
      <>{children}</>
    );
  const narrator = n.pov === "umi" ? dict.catatan.byUmi : dict.catatan.bySalman;

  // Recommended next story for the end of Book Mode (wraps around the list).
  let nextStory: { href: string; title: string } | null = null;
  if (isStory) {
    const stories = getAllCatatan().filter((c) => c.kind === "story");
    const i = stories.findIndex((c) => c.slug === slug);
    // inside a series, the next book of the series comes first
    const inSeries = seriesOf(slug)?.next;
    const nx = (inSeries ? stories.find((c) => c.slug === inSeries) : null) ?? (i >= 0 && stories.length > 1 ? stories[(i + 1) % stories.length] : null);
    if (nx) nextStory = { href: pathFor(l, `/cerita/${nx.slug}`), title: nx.title[l] };
  }
  const place = isStory ? seriesOf(slug) : null;
  const titleOf = (s2: string | null) => (s2 ? getAllCatatan().find((c) => c.slug === s2)?.title[l] ?? null : null);

  return (
    <>
      <Header locale={l} currentPath={`/cerita/${slug}`} />
      <main id="main" className="sec-cerita mx-auto max-w-2xl px-5 pb-40 pt-10 sm:px-7 sm:pt-14 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-5 text-[12px] text-whisper">
          <Link href={pathFor(l)} className="hover:text-ink">
            {dict.nav.home}
          </Link>{" "}
          /{" "}
          <Link href={pathFor(l, "/cerita")} className="hover:text-ink">
            {dict.nav.catatan}
          </Link>{" "}
          / <span className="text-ink">{n.title[l]}</span>
        </nav>

        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px]">
            <span className="rounded-full bg-sage-soft px-2.5 py-0.5 font-semibold normal-case-label text-sage-deep">
              {dict.catatan.childChip[n.child]}
            </span>
            <span className="rounded-full bg-brave-soft px-2.5 py-0.5 font-semibold normal-case-label text-brave-deep">
              {isStory ? dict.catatan.kidsStory : narrator}
            </span>
            {isStory && (
              <span className="rounded-full bg-sun-soft px-2.5 py-0.5 font-semibold normal-case-label text-sun-deep">
                👶 {l === "id" ? `${ageOf(slug)} th` : `ages ${ageOf(slug)}`}
              </span>
            )}
            {!isStory && (
              <>
                <span className="text-whisper">
                  {formatDate(n.published, l)}
                </span>
                <span className="text-whisper">·</span>
              </>
            )}
            <span className="text-whisper">
              {n.readingTimeMin} {dict.blog.readingTime}
            </span>
          </div>
          <h1 className="font-display text-[36px] font-medium leading-[1.05] text-ink sm:text-[46px]">
            {n.title[l]}
          </h1>
          {place && (
            <nav aria-label={place.series.title[l]} className="series-strip mt-4">
              <a href={pathFor(l, `/cerita/seri/${place.series.key}`)} className="series-strip-name">
                <span aria-hidden>{place.series.emoji}</span> {place.series.title[l]}
              </a>
              <span className="series-strip-count">
                {l === "id" ? `Buku ${place.index + 1} dari ${place.series.books.length}` : `Book ${place.index + 1} of ${place.series.books.length}`}
              </span>
              <span className="series-strip-dots" aria-hidden>
                {place.series.books.map((b, k) => (
                  <i key={b} className={k === place.index ? "is-on" : k < place.index ? "is-past" : undefined} />
                ))}
              </span>
              <span className="series-strip-nav">
                {place.prev && (
                  <a href={pathFor(l, `/cerita/${place.prev}`)} rel="prev" title={titleOf(place.prev) ?? undefined}>← {l === "id" ? "Sebelumnya" : "Previous"}</a>
                )}
                {place.next && (
                  <a href={pathFor(l, `/cerita/${place.next}`)} rel="next" title={titleOf(place.next) ?? undefined}>{l === "id" ? "Berikutnya" : "Next"} →</a>
                )}
              </span>
            </nav>
          )}
          {art && art[0] ? (
            <figure className="mt-6">
              <div className="aspect-[16/9] overflow-hidden rounded-[22px] border border-hairline bg-sky-soft shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
                <StoryArt scene={art[0]} title={art[0].alt[l]} />
              </div>
              <figcaption className="mt-2 text-center text-[12.5px] text-whisper">✨ {art[0].alt[l]}</figcaption>
            </figure>
          ) : n.pose && (
            <div className="relative mt-6 flex justify-center">
              <div className="absolute inset-0 -z-10 mx-auto h-40 w-40 rounded-full bg-gradient-to-br from-brave-soft via-sage-soft to-transparent blur-2xl opacity-70" />
              <img
                src={asset(posePath(n.pose))}
                alt="Baby Mo"
                width={168}
                height={168}
                className="h-[168px] w-[168px] select-none object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
                draggable={false}
              />
            </div>
          )}
          <p className="mt-4 text-[17px] leading-[1.6] text-whisper">
            {n.hook[l]}
          </p>
          <div className="mt-5">
            <BookmarkButton
              type="catatan"
              slug={slug}
              title={n.title[l]}
              url={`/cerita/${slug}`}
              locale={l}
            />
          </div>

          {/* Book mode — available on every kids' story (kind: "story"). */}
          {isStory && (
            <BookReader
              locale={l}
              slug={slug}
              title={n.title[l]}
              hook={n.hook[l]}
              body={n.body[l]}
              takeaway={n.takeaway[l]}
              poseSrc={n.pose ? asset(posePath(n.pose)) : null}
              scene={sceneForCatatan(n)}
              coverPose={poseForCatatan(n)}
              endPose={asset(posePath("baby-mo-pose-15.png"))}
              nextStory={nextStory}
              accent={accentForScene(sceneForCatatan(n))}
              art={art}
              picture={picture}
              pictureCover={pictureCover}
              card={card}
            />
          )}
          {isStory && <AppLine lang={l} story className="mt-2" />}
        </header>

        <div className="catatan-body">
          {renderBody(n.body[l])}
        </div>

        {card && (
          <aside className="parent-card" aria-label={card.title}>
            <span className="parent-card-badge">{l === "id" ? "Kartu untuk Ayah & Bunda" : "A card for parents"}</span>
            <h2 className="parent-card-title">{card.title}</h2>
            <ol className="parent-card-list">
              {card.items.map((it, i) => (
                <li key={i}><span className="parent-card-num">{i + 1}</span><span>{it}</span></li>
              ))}
            </ol>
            <span className="parent-card-foot">babymo.id</span>
          </aside>
        )}

        {isStory && (
          <StoryCelebrate
            locale={l}
            poseSrc={asset(posePath("baby-mo-yeyy.png"))}
            nextStory={nextStory}
          />
        )}

        {/* Theme chips — internal links to the story-theme hubs */}
        {(() => {
          const themes = getThemesForCatatan(n);
          if (themes.length === 0) return null;
          return (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="text-[12.5px] font-semibold normal-case-label text-whisper">
                {l === "id" ? "Tema" : "Themes"}:
              </span>
              {themes.map((t) => (
                <Link
                  key={t.slug}
                  href={pathFor(l, `/cerita/tema/${t.slug}`)}
                  className="tap rounded-full border border-hairline bg-paper px-3 py-1 text-[12.5px] font-semibold text-brave-deep hover:border-brave/40"
                >
                  {t.label[l]}
                </Link>
              ))}
            </div>
          );
        })()}

        <ParentWrap>
        {/* Takeaway pull-quote */}
        <aside className="mt-10 rounded-[22px] border border-brave/20 bg-brave-soft/40 p-6 sm:p-8">
          <p className="text-[12.5px] font-semibold normal-case-label text-brave-deep">
            {isStory ? dict.catatan.storyTakeaway : dict.catatan.takeaway}
          </p>
          <p className="font-display mt-3 text-[19px] leading-[1.5] text-ink sm:text-[21px]">
            {n.takeaway[l]}
          </p>
          <p className="mt-4 text-[13px] text-whisper">— {isStory ? "Baby Mo" : narrator}</p>
        </aside>

        {/* Anchor link to the related doa / hadith / parenting */}
        {anchor && (
          <section className="mt-10">
            <p className="text-[12.5px] font-semibold normal-case-label text-whisper">
              {dict.catatan.relatedAnchor}
            </p>
            <Link
              href={pathFor(l, anchor.href)}
              className="lift tap mt-3 block rounded-[22px] border border-hairline bg-paper p-6 hover:border-brave/40"
            >
              <p className="text-[12.5px] font-semibold normal-case-label text-brave-deep">
                {labelize(anchor.kind)}
              </p>
              <p className="font-serif mt-1 text-[17px] font-medium text-ink">
                {anchor.title}
              </p>
              <p className="mt-3 text-[13px] font-semibold text-brave-deep">
                {dict.catatan.readMore} →
              </p>
            </Link>
          </section>
        )}

        </ParentWrap>

        {/* Watch on Baby Mo — embedded song/episode from the Momen page */}
        {n.video && (
          <section className="mt-12">
            <p className="text-[12.5px] font-semibold normal-case-label text-clay">
              {l === "id" ? "🎬 Tonton lagunya di Baby Mo" : "🎬 Watch it on Baby Mo"}
            </p>
            <div className="mt-3 overflow-hidden rounded-[22px] border border-hairline bg-paper">
              <div className="relative aspect-video w-full">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${n.video}?rel=0`}
                  title={n.title[l]}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
            <p className="mt-3 text-[12.5px] text-whisper">
              {l === "id"
                ? "Putar bersama si kecil setelah membaca ceritanya 🎵"
                : "Play it with your little one after reading the story 🎵"}
            </p>
          </section>
        )}

        {!isStory && <AppPlug lang={l} topic="general" className="mt-12" />}

        <hr className="my-12 border-hairline" />

        {/* Other notes */}
        <RelatedNotes currentSlug={n.slug} locale={l} story={isStory} tags={n.tags ?? []} />
      </main>

      <Footer locale={l} currentPath={`/cerita/${slug}`} />
      <MobileNav locale={l} />
      <ShareBar
        locale={l}
        title={n.title[l]}
        text={n.takeaway[l]}
        url={absoluteUrl(l, `/cerita/${slug}`)}
      />

      <JsonLd
        data={graph(
          breadcrumbSchema(l, [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.catatan, path: "/cerita" },
            { name: n.title[l], path: `/cerita/${slug}` },
          ]),
          catatanSchema(l, n),
          ...(n.video
            ? [
                videoObjectSchema(l, {
                  id: n.video,
                  name: n.title[l],
                  description: n.hook[l],
                  uploadDate: notFuture(n.published),
                }),
              ]
            : []),
        )}
      />
    </>
  );
}

function RelatedNotes({
  currentSlug,
  locale,
  story = false,
  tags = [],
}: {
  currentSlug: string;
  locale: Locale;
  story?: boolean;
  tags?: string[];
}) {
  const dict = getDictionary(locale);
  const pool = getAllCatatan().filter((n) => n.slug !== currentSlug && (n.kind === "story") === story);
  // stories: prefer ones sharing a tag, so "more stories" stays on topic
  const score = (n: { tags?: string[] }) => (n.tags ?? []).filter((t) => tags.includes(t)).length;
  const others = (story ? [...pool].sort((a, b) => score(b) - score(a)) : pool).slice(0, 2);
  if (others.length === 0) return null;
  return (
    <div>
      <p className="text-[12.5px] font-semibold normal-case-label text-whisper">
        {story ? (locale === "id" ? "Cerita lainnya" : "More stories") : locale === "id" ? "Catatan lain" : "Other notes"}
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {others.map((o) => (
          <Link
            key={o.slug}
            href={pathFor(locale, `/cerita/${o.slug}`)}
            className="lift tap group rounded-[20px] border border-hairline bg-paper p-5"
          >
            <span className="text-[12px] font-semibold normal-case-label text-sage-deep">
              {dict.catatan.childChip[o.child]}
            </span>
            <p className="font-display mt-2 text-[18px] font-medium leading-snug text-ink group-hover:text-brave-deep">
              {o.title[locale]}
            </p>
            <p className="mt-2 line-clamp-2 text-[13px] text-whisper">
              {o.hook[locale]}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function resolveAnchor(
  a: { type: "doa" | "hadith" | "parenting"; slug: string },
  locale: Locale,
): { href: string; title: string; kind: string } | null {
  if (a.type === "doa") {
    const d = getDoaBySlug(a.slug);
    if (!d) return null;
    return {
      href: `/doa/${a.slug}`,
      title: d.title[locale],
      kind: locale === "id" ? "Doa" : "Dua",
    };
  }
  if (a.type === "hadith") {
    const h = getHadithBySlug(a.slug);
    if (!h) return null;
    return {
      href: `/hadith/${a.slug}`,
      title: h.title[locale],
      kind: locale === "id" ? "Hadis" : "Hadith",
    };
  }
  const p = getParentingBySlug(a.slug);
  if (!p) return null;
  return {
    href: `/parenting/${a.slug}`,
    title: p.title[locale],
    kind: "Parenting",
  };
}

function formatDate(iso: string, locale: Locale): string {
  const d = new Date(iso);
  return d.toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Tiny markdown renderer for catatan body. Supports:
 *   - Paragraphs (blank line separated)
 *   - Blockquotes (lines starting with "> ")
 *   - **bold** and *italic*
 *
 * No external dependencies. Keep it small — catatan are short.
 */
function renderBody(body: string): React.ReactNode {
  const blocks = body.trim().split(/\n\s*\n/);
  return blocks.map((block, i) => {
    if (block.startsWith("> ")) {
      const text = block
        .split("\n")
        .map((l) => l.replace(/^>\s?/, ""))
        .join(" ");
      return (
        <blockquote
          key={i}
          className="my-7 border-l-2 border-brave/50 pl-5 font-serif text-[18px] italic leading-[1.55] text-ink sm:text-[19px]"
        >
          {applyInline(text)}
        </blockquote>
      );
    }
    return (
      <p
        key={i}
        className="my-5 text-[17px] leading-[1.75] text-ink first:mt-0"
      >
        {applyInline(block)}
      </p>
    );
  });
}

function applyInline(text: string): React.ReactNode {
  // Process **bold** then *italic*. Keep it dumb and safe — no HTML.
  const tokens: { type: "text" | "b" | "i"; value: string }[] = [];
  let rest = text;
  while (rest.length > 0) {
    const bm = rest.match(/\*\*([^*]+)\*\*/);
    const im = rest.match(/\*([^*]+)\*/);
    // pick whichever appears first
    const bi = bm?.index ?? Infinity;
    const ii = im?.index ?? Infinity;
    if (bi === Infinity && ii === Infinity) {
      tokens.push({ type: "text", value: rest });
      break;
    }
    if (bi <= ii && bm) {
      if (bi > 0) tokens.push({ type: "text", value: rest.slice(0, bi) });
      tokens.push({ type: "b", value: bm[1]! });
      rest = rest.slice(bi + bm[0].length);
    } else if (im) {
      if (ii > 0) tokens.push({ type: "text", value: rest.slice(0, ii) });
      tokens.push({ type: "i", value: im[1]! });
      rest = rest.slice(ii + im[0].length);
    }
  }
  return tokens.map((t, i) => {
    if (t.type === "b") return <strong key={i} className="font-semibold text-ink">{t.value}</strong>;
    if (t.type === "i") return <em key={i} className="italic text-ink-soft">{t.value}</em>;
    return <span key={i}>{t.value}</span>;
  });
}
