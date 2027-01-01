import Link from "next/link";
import { AppPlug } from "@/components/AppPlug";
import { CraftMini } from "@/components/CraftPromo";

// Articles where BabyMo Craft fits (it teaches the letters, Iqro and short surahs)
const CRAFT_POSTS: Record<string, "letters" | "surah"> = {
  "game-huruf-hijaiyah-anak": "letters",
  "game-belajar-hijaiyah-anak": "letters",
  "puzzle-hijaiyah-belajar-sambil-bermain": "letters",
  "cara-mengenalkan-huruf-hijaiyah-pada-anak": "letters",
  "surat-pendek-untuk-anak": "surah",
};
import { notFound } from "next/navigation";
import { type Locale, absoluteUrl, isLocale, locales, pathFor } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileNav } from "@/components/MobileNav";
import { ShareBar } from "@/components/ShareBar";
import { JsonLd } from "@/components/JsonLd";
import {
  blogPostingSchema,
  blogFaqSchema,
  breadcrumbSchema,
  videoObjectSchema,
  graph,
} from "@/lib/seo/schemas";
import { getVideoById } from "@/lib/youtube/loader";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content/blog";
import { renderBody } from "@/lib/content/render";
import { Byline } from "@/components/Byline";
import { MultiplicationKit } from "@/components/MultiplicationKit";
import { labelize } from "@/lib/labelize";

export async function generateStaticParams() {
  const out: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const p of getAllBlogPosts()) out.push({ locale, slug: p.slug });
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
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.title[locale],
    description: post.excerpt[locale],
    type: "article",
    image: `https://babymo.id/og/blog/${locale}/${slug}.jpg`,
  });
}

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();
  const dict = getDictionary(l);

  return (
    <>
      <Header locale={l} currentPath={`/blog/${slug}`} />
      <main id="main" className="mx-auto max-w-3xl px-5 pb-40 pt-10 sm:px-8 sm:pt-14 md:pb-16">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-whisper">
          <Link href={pathFor(l)} className="hover:text-ink">
            {dict.nav.home}
          </Link>{" "}
          /{" "}
          <Link href={pathFor(l, "/blog")} className="hover:text-ink">
            {dict.nav.blog}
          </Link>{" "}
          / <span className="text-ink">{post.title[l]}</span>
        </nav>

        <header className="mb-10">
          <div className="text-[12.5px] font-semibold normal-case-label text-sage-deep">
            {post.tags.map(labelize).join(" · ")}
          </div>
          <h1 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
            {post.title[l]}
          </h1>
          <div className="mt-4">
            <Byline
              locale={l}
              authorSlug={post.author}
              reviewerSlug={post.reviewedBy}
              date={post.published}
              readingTimeMin={post.readingTimeMin}
            />
          </div>
        </header>

        {post.youtube && (
          <figure className="mb-10">
            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-paper-2" style={{ paddingTop: "56.25%" }}>
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${post.youtube}`}
                title={post.title[l]}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-whisper">
              <a
                href="https://www.youtube.com/@babymo.official?sub_confirmation=1"
                target="_blank"
                rel="noopener"
                className="font-semibold text-sage-deep hover:underline"
              >
                {l === "id" ? "▶ Tonton & subscribe Baby Mo di YouTube" : "▶ Watch & subscribe to Baby Mo on YouTube"}
              </a>
            </figcaption>
          </figure>
        )}

        <article
          className="prose"
          dangerouslySetInnerHTML={{ __html: renderBody(post.body[l], l) }}
        />

        {post.faq && post.faq.length > 0 && (
          <section className="mt-14 border-t border-hairline pt-10">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              {l === "id" ? "Pertanyaan yang Sering Diajukan" : "Frequently Asked Questions"}
            </h2>
            <div className="mt-6 divide-y divide-hairline">
              {post.faq.map((f, i) => (
                <details key={i} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-[15.5px] font-semibold text-ink">
                    <span>{f.question[l]}</span>
                    <span className="text-whisper transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <div
                    className="prose mt-3 text-[14.5px] leading-relaxed text-whisper"
                    dangerouslySetInnerHTML={{ __html: renderBody(f.answer[l], l) }}
                  />
                </details>
              ))}
            </div>
          </section>
        )}

        {post.kit && <MultiplicationKit kit={post.kit} locale={l} />}

        {CRAFT_POSTS[slug] && <CraftMini lang={l} topic={CRAFT_POSTS[slug]} className="mt-12" />}
        <AppPlug lang={l} topic={slug.startsWith("game-") ? "game" : "general"} className={CRAFT_POSTS[slug] ? "mt-6" : "mt-12"} />
      </main>

      <Footer locale={l} currentPath={`/blog/${slug}`} />
      <MobileNav locale={l} />
      <ShareBar
        locale={l}
        title={post.title[l]}
        text={post.kit?.quote[l] ?? post.title[l]}
        url={absoluteUrl(l, `/blog/${slug}`)}
      />

      <JsonLd
        data={graph(
          breadcrumbSchema(l, [
            { name: dict.nav.home, path: "/" },
            { name: dict.nav.blog, path: "/blog" },
            { name: post.title[l], path: `/blog/${slug}` },
          ]),
          blogPostingSchema(l, post),
          ...(blogFaqSchema(l, post) ? [blogFaqSchema(l, post)!] : []),
          ...(post.youtube
            ? [
                videoObjectSchema(l, {
                  id: post.youtube,
                  name: getVideoById(post.youtube)?.title ?? post.title[l],
                  description: post.excerpt[l],
                  uploadDate: getVideoById(post.youtube)?.publishedAt,
                }),
              ]
            : []),
        )}
      />
    </>
  );
}
