import { basePath, defaultLocale, locales } from "@/lib/i18n/config";
import { LANG_PREF_KEY } from "@/lib/i18n/pref";

// Root URL — a full-page redirect into the visitor's language: the one they
// picked before (ID/EN switch, saved in localStorage), else the default (en).
// A client-side Next redirect skipped the saved-language check in
// [locale]/layout.tsx, so this page picks the language itself.
export default function RootPage() {
  const js = `(function(){var l=${JSON.stringify(defaultLocale)};try{var s=localStorage.getItem(${JSON.stringify(LANG_PREF_KEY)});if(${JSON.stringify(locales)}.indexOf(s)>=0)l=s}catch(e){}location.replace(${JSON.stringify(basePath)}+'/'+l+'/'+location.search+location.hash)})();`;
  const href = `${basePath}/${defaultLocale}/`;
  return (
    <html lang={defaultLocale}>
      <head>
        <meta charSet="utf-8" />
        <title>Baby Mo</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href={`https://babymo.id/${defaultLocale}/`} />
        <script dangerouslySetInnerHTML={{ __html: js }} />
        <noscript>
          <meta httpEquiv="refresh" content={`0; url=${href}`} />
        </noscript>
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", textAlign: "center", padding: 40 }}>
        <a href={href}>Baby Mo</a>
      </body>
    </html>
  );
}
