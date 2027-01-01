import Link from "next/link";
import { AppPlug } from "@/components/AppPlug";
import { ParentPanel } from "@/components/ParentPanel";
import { AppIcon } from "@/components/AppIcon";
import { doaEmoji, doaTile } from "@/lib/doa-emoji";
import { notFound } from "next/navigation";
import { type Locale, absoluteUrl, isLocale, locales, pathFor, siteUrl } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { ShareBar } from "@/components/ShareBar";
import { JsonLd } from "@/components/JsonLd";
import { CopyButton } from "@/components/CopyButton";
import { BookmarkButton } from "@/components/BookmarkButton";
import { VerificationBadge } from "@/components/VerificationBadge";
import { Byline } from "@/components/Byline";
import { breadcrumbSchema, doaSchema, graph } from "@/lib/seo/schemas";
import { getAllDoa, getDoaBySlug, getRelatedDoa } from "@/lib/content/doa";
import { RelatedStories } from "@/components/RelatedStories";
import { DoaCard } from "@/components/DoaCard";
import { labelize } from "@/lib/labelize";

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const d of getAllDoa()) out.push({ locale, slug: d.slug });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const doa = getDoaBySlug(slug);
  if (!doa) return {};
  return buildMetadata({
    locale,
    path: `/doa/${slug}`,
    title: doa.title[locale],
    description: doa.context[locale],
    image: `${siteUrl}/og/doa/${locale}/${slug}.jpg`,
    type: "article",
  });
}

const GRADE_LABEL: Record<string, string> = {
  sahih: "Sahih",
  hasan: "Hasan",
  dhaif: "Da'if",
  quran: "Qur'an",
};

export default async function DoaDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const doa = getDoaBySlug(slug);
  if (!doa) notFound();
  const dict = getDictionary(l);
  const related = getRelatedDoa(slug);

  const copyText = `${doa.arabic}\n\n${doa.transliteration}\n\n${doa.translation[l]}\n\n— ${doa.source.reference}`;

  return (
    <>
      <Header locale={l} currentPath={`/doa/${slug}`} />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-40 pt-8 sm:px-7 sm:pt-12 md:pb-20">
        <nav aria-label="Breadcrumb" className="mb-5 text-[12px] text-whisper">
          <Link href={pathFor(l)} className="hover:text-ink">
            {dict.nav.home}
          </Link>{" "}
          /{" "}
          <Link href={pathFor(l, "/doa")} className="hover:text-ink">
            {dict.nav.doa}
          </Link>{" "}
          / <span className="text-ink">{doa.title[l]}</span>
        </nav>

        <header className="sec-doa mb-8">
          <div className="flex items-center gap-4">
            <span aria-hidden className={`doa-tile doa-tile--${doaTile(slug)} !h-[72px] !w-[72px] !rounded-[22px] !text-[40px]`}>
              {doaEmoji(slug)}
            </span>
            <h1 className="font-display text-[34px] leading-[1.08] text-ink sm:text-[44px]">
              {doa.title[l]}
            </h1>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">
            {doa.context[l]}
          </p>
          {doa.video && (
            <a href="#lagu" className="sec-btn tap mt-5 inline-flex items-center gap-2.5 rounded-full py-2.5 pl-2.5 pr-5 text-[15px] font-bold">
              <AppIcon name="music" size={30} />
              {l === "id" ? "Nyanyikan lagunya bareng Baby Mo" : "Sing it with Baby Mo"}
            </a>
          )}
        </header>

        {/* Arabic / transliteration / translation — iOS card stack */}
        <section className="overflow-hidden rounded-[28px] border border-hairline bg-paper">
          <div className="border-b border-hairline bg-paper-2 px-6 py-8 sm:px-10 sm:py-12">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-[32px] leading-[2] text-ink sm:text-[40px]"
            >
              {doa.arabic}
            </p>
          </div>
          <div className="grid gap-6 px-6 py-7 sm:grid-cols-2 sm:px-10">
            <div>
              <h2 className="text-[12.5px] font-semibold normal-case-label text-whisper">
                {dict.doa.transliteration}
              </h2>
              <p className="mt-1.5 text-[16px] italic text-ink">
                {doa.transliteration}
              </p>
            </div>
            <div>
              <h2 className="text-[12.5px] font-semibold normal-case-label text-whisper">
                {dict.doa.translation}
              </h2>
              <p className="mt-1.5 text-[16px] text-ink">
                {doa.translation[l]}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-hairline px-6 py-4 sm:px-10">
            <span className="text-[12.5px] text-whisper">
              {dict.doa.source}: {doa.source.reference}
            </span>
            <div className="flex items-center gap-2">
              <BookmarkButton
                type="doa"
                slug={slug}
                title={doa.title[l]}
                url={`/doa/${slug}`}
                locale={l}
                variant="icon"
              />
              <CopyButton
                text={copyText}
                label={dict.doa.copy}
                copiedLabel={dict.doa.copied}
              />
            </div>
          </div>
        </section>

        <ParentPanel locale={l} className="mt-8">
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="rounded-full bg-sage-soft px-2.5 py-0.5 font-semibold normal-case-label text-sage-deep">
                  {GRADE_LABEL[doa.source.grade] ?? labelize(doa.source.grade)}
                </span>
                <span className="text-whisper">{doa.source.reference}</span>
              </div>
              <div>
                <Byline
                  locale={l}
                  authorSlug={doa.author}
                  reviewerSlug={doa.reviewedBy}
                  compact
                />
              </div>
              <div>
                <VerificationBadge
                  locale={l}
                  reviewedBy={doa.reviewedBy}
                  kindLabel={l === "id" ? "doa" : "du'a"}
                  title={doa.title[l]}
                  path={`/doa/${slug}`}
                />
              </div>
            <dl className="grid gap-5 rounded-[18px] border border-hairline bg-paper p-5 text-[14px] sm:grid-cols-3">
              <div>
                <dt className="text-[12.5px] font-semibold normal-case-label text-whisper">
                  {dict.doa.source}
                </dt>
                <dd className="mt-1 text-ink">{doa.source.reference}</dd>
              </div>
              <div>
                <dt className="text-[12.5px] font-semibold normal-case-label text-whisper">
                  {dict.doa.ages}
                </dt>
                <dd className="mt-1 text-ink">
                  {doa.ages[0]}–{doa.ages[doa.ages.length - 1]}
                </dd>
              </div>
              <div>
                <dt className="text-[12.5px] font-semibold normal-case-label text-whisper">
                  {dict.doa.situations}
                </dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {doa.situations.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-paper-2 px-2 py-0.5 text-[12px] text-ink-soft"
                    >
                      {labelize(s)}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
        </ParentPanel>

        {doa.video && (
          <section id="lagu" className="mt-14 scroll-mt-24">
            <h2 className="tracking-display font-serif text-2xl font-medium text-ink">
              {l === "id" ? "Dengarkan lagunya bareng Baby Mo" : "Sing along with Baby Mo"}
            </h2>
            <p className="mt-2 text-[14.5px] text-whisper">
              {l === "id"
                ? "Versi lagu dari doa ini — cara menyenangkan agar si kecil cepat hafal."
                : "The song version of this du'a — a fun way to help your little one memorize it."}
            </p>
            <div className="mt-5 overflow-hidden rounded-[24px] border border-hairline bg-paper">
              <div className="relative aspect-video">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${doa.video}?rel=0`}
                  title={doa.title[l]}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="tracking-display font-serif text-2xl font-medium text-ink">
              {dict.doa.related}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <DoaCard key={r.slug} doa={r} locale={l} />
              ))}
            </div>
          </section>
        )}

        <AppPlug lang={l} topic="doa" className="mt-14" />

        <RelatedStories locale={l} type="doa" slug={slug} />

      </main>

      <Footer locale={l} currentPath={`/doa/${slug}`} />
      <MobileNav locale={l} />
      <ShareBar
        locale={l}
        title={doa.title[l]}
        text={
          l === "id"
            ? `Doa harian dari Baby Mo: ${doa.title[l]}.`
            : `A daily du'a from Baby Mo: ${doa.title[l]}.`
        }
        url={absoluteUrl(l, `/doa/${slug}`)}
      />

      <JsonLd
        data={graph(
          breadcrumbSchema(l, [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.doa, path: "/doa" },
            { name: doa.title[l], path: `/doa/${slug}` },
          ]),
          doaSchema(l, doa),
        )}
      />
    </>
  );
}
