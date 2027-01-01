import Link from "next/link";
import { FooterGroup } from "@/components/FooterGroup";
import Image from "next/image";
import { type Locale, asset, pathFor, whatsappNumber, whatsappUrl } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = { locale: Locale; currentPath: string };

export function Footer({ locale, currentPath }: Props) {
  const dict = getDictionary(locale);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-mist bg-paper sm:mt-24">
      <div className="mx-auto max-w-6xl px-5 pb-28 pt-10 sm:px-8 sm:py-16">
        <div className="grid gap-0 sm:grid-cols-3 sm:gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="pb-5 sm:col-span-3 sm:pb-0 md:col-span-1">
            <Link href={pathFor(locale)} className="inline-flex items-center gap-2.5">
              <Image src={asset("/assets/logo-96.png")} alt="" width={36} height={36} className="h-9 w-9" />
              <span className="font-serif text-lg font-semibold text-ink">Baby Mo</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-whisper">
              {dict.footer.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs text-whisper">
              <span>{dict.footer.languageLabel}:</span>
              <LanguageSwitcher currentLocale={locale} path={currentPath} />
            </div>
          </div>

          <FooterCol heading={dict.footer.explore}>
            <FooterLink locale={locale} href="/doa">{dict.nav.doa}</FooterLink>
            <FooterLink locale={locale} href="/surat">{dict.nav.surah}</FooterLink>
            <FooterLink locale={locale} href="/sholat">
              {locale === "id" ? "Bacaan Sholat" : "Prayer Recitations"}
            </FooterLink>
            <FooterLink locale={locale} href="/puasa">
              {locale === "id" ? "Niat Puasa" : "Fasting & Ramadan"}
            </FooterLink>
            <FooterLink locale={locale} href="/dzikir">
              {locale === "id" ? "Dzikir Pagi Petang" : "Morning & Evening Dhikr"}
            </FooterLink>
            <FooterLink locale={locale} href="/asmaul-husna">Asmaul Husna</FooterLink>
            <FooterLink locale={locale} href="/hadith">{dict.nav.hadith}</FooterLink>
            <FooterLink locale={locale} href="/kisah">{dict.nav.kisah}</FooterLink>
            <FooterLink locale={locale} href="/cerita">{dict.nav.catatan}</FooterLink>
            <FooterLink locale={locale} href="/parenting">{dict.nav.parenting}</FooterLink>
            <FooterLink locale={locale} href="/blog">{dict.nav.blog}</FooterLink>
            <FooterLink locale={locale} href="/kalender">
              {locale === "id" ? "Kalender Islam" : "Islamic Calendar"}
            </FooterLink>
            <FooterLink locale={locale} href="/momen">
              {locale === "id" ? "Momen" : "Moments"}
            </FooterLink>
            <FooterLink locale={locale} href="/permainan">{dict.nav.games}</FooterLink>
            {/* Mo Games is its own site copied in at /mogames/ (deploy.yml), not a Next.js page: plain link. */}
            <li>
              <a href={asset("/mogames/")} className="text-whisper transition hover:text-ink">
                Mo Games
              </a>
            </li>
            <li>
              <a href={asset("/island-craft/mocraft/")} className="text-whisper transition hover:text-ink">
                BabyMo Craft
              </a>
            </li>
            <FooterLink locale={locale} href="/teman-tumbuh">
              {locale === "id" ? "Teman Tumbuh" : "Teman Tumbuh"}
            </FooterLink>
            <FooterLink locale={locale} href="/apps/kids-activity">
              {locale === "id" ? "Aktivitas Anak" : "Kids Activity"}
            </FooterLink>
          </FooterCol>

          <FooterCol heading={dict.footer.info}>
            <FooterLink locale={locale} href="/tersimpan">
              {locale === "id" ? "Tersimpan" : "Saved"}
            </FooterLink>
            <FooterLink locale={locale} href="/tentang">{dict.nav.about}</FooterLink>
            <FooterLink locale={locale} href="/tim">{locale === "id" ? "Tim & Reviewer" : "Team & Reviewers"}</FooterLink>
            <FooterLink locale={locale} href="/dukung">{dict.nav.support}</FooterLink>
            <FooterLink locale={locale} href="/kontak">{dict.nav.contact}</FooterLink>
            <FooterLink locale={locale} href="/faq">{dict.nav.faq}</FooterLink>
            <FooterLink locale={locale} href="/privasi">{dict.pages.privacy.title}</FooterLink>
            <FooterLink locale={locale} href="/syarat">{dict.pages.terms.title}</FooterLink>
          </FooterCol>

          <FooterCol heading={dict.footer.follow}>
            <ExternalLink href="https://www.youtube.com/@babymo.official">YouTube</ExternalLink>
            <ExternalLink href="https://www.instagram.com/babymo.official">Instagram</ExternalLink>
            <ExternalLink href="https://www.tiktok.com/@babymo.official">TikTok</ExternalLink>
            {whatsappNumber && (
              <ExternalLink href={whatsappUrl(locale)}>WhatsApp</ExternalLink>
            )}
            <ExternalLink href="https://paypal.me/ibracreative">
              {locale === "id" ? "Dukung via PayPal" : "Donate via PayPal"}
            </ExternalLink>
          </FooterCol>
        </div>

        <div className="mt-8 flex flex-col items-start sm:mt-12 justify-between gap-3 border-t border-mist pt-6 text-xs text-whisper sm:flex-row sm:items-center">
          <p>© {year} Baby Mo. {dict.footer.rights}</p>
          <p>
            Powered by{" "}
            <a
              href="https://ibracreative.com"
              target="_blank"
              rel="noopener"
              className="hit inline-block font-semibold text-ink-soft hover:text-ink hover:underline"
            >
              ibracreative.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ heading, children }: { heading: string; children: React.ReactNode }) {
  return <FooterGroup heading={heading}>{children}</FooterGroup>;
}

function FooterLink({ locale, href, children }: { locale: Locale; href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={pathFor(locale, href)} prefetch={false} className="text-whisper transition hover:text-ink">
        {children}
      </Link>
    </li>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="text-whisper transition hover:text-ink"
      >
        {children}
      </a>
    </li>
  );
}
