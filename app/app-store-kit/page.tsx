import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { STORE_FONT_VARS } from "@/lib/content/store-fonts";
import { LISTING, VERSION_HISTORY } from "@/lib/content/app-store-kit";
import { asset, kitAsset } from "@/lib/i18n/config";

/**
 * babymo.id/app-store-kit — team page for the App Store submission:
 * screenshots + caption banners at Apple's required sizes (download one,
 * a group, or everything as a ZIP) and every App Store Connect field ready
 * to copy. Not linked from the site and not indexed.
 * Images live in public/app-store-kit/ (made from real captures of the app).
 */
export const metadata: Metadata = {
  title: "App Store Kit — Baby Mo",
  robots: { index: false, follow: false },
};

const V = "?v=14c";   // bump when images are replaced under the same name
const SHOTS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14", "15"];
const RAW = ["01-home", "02-doa-tab", "03-doa", "04-sholat", "05-wudhu", "06-huruf", "07-pulau", "08-tenis", "09-hewan", "10-kebun", "11-dream", "12-susun", "13-ramadan", "14-memory", "15-pray", "16-warnai", "17-katabaik"];
const BANNER_NAMES = ["Home", "Daily du'as", "Hijaiyah letters", "Hijaiyah Island", "Tennis", "Animal Friends (new)", "Ais's Garden (new)", "Prayer", "Wudhu", "Safe for kids", "Ramadan theme (1.1)", "Build the Word (1.1)", "Play time & prayer (1.3)", "Colour Mo (1.3)", "Good Words (1.3)"];

/* Version 1.3 (25 Nov 2026): three new banners (13 Play time & prayer, 14 Colour Mo, 15 Good Words) and three new
   plain screenshots (15 Time to pray, 16 colouring Mo, 17 Good Words result). Every scene was captured again from the
   latest games build (babymo-games-v401); only the ones that changed were replaced: Dreamtime and Memory Match have new
   home screens, so plain 11 and 14 and banner 10 (which shows Dreamtime) are new, and banner 01 now says 19 games.
   Each replaced image keeps a "versi lama" link to the version before (public/app-store-kit/prev/).
   Apple takes up to 10 images per device, so the new banners replace some of 01–12 (see the suggested order). */
const CHANGED = new Set([...SHOTS.slice(0, 12), ...RAW.slice(0, 14)]);
const ADDED = new Set(["13", "14", "15", "15-pray", "16-warnai", "17-katabaik"]);
const CHANGE_NOTE: Record<string, string> = {
  "01": "Retaken from the 1.3 app, whole phone in the frame, now says 19 games",
  "13": "Play time & prayer: the \"Time to pray\" card, break timer and daily limit for parents",
  "14": "Colour Mo: 40 colouring pages with the magic crayon",
  "15": "Good Words: 40 good words, 24 instruments, a song on the result card",
  "11-dream": "New Dreamtime home: one clear Start Bedtime button and the bedtime moon",
  "14-memory": "New Memory Match home: one big Let's Play button and card themes",
  "15-pray": "Time to pray card (shows at each prayer time; parents switch it on or off)",
  "16-warnai": "Colouring Mo with the magic crayon (Meet Baby Mo)",
  "17-katabaik": "Good Words result: the Arabic, its meaning and the word's instrument",
};
for (const k of [...SHOTS, ...RAW]) if (!CHANGE_NOTE[k]) CHANGE_NOTE[k] = /^\d\d$/.test(k) ? "Retaken from the 1.3 app, whole phone in the frame" : "Retaken from the 1.3 app";
/* Apple Watch (iOS Build 12): the watch app ships inside the same iPhone
   archive, so App Store Connect also shows an Apple Watch screenshot tab.
   Captured 12 Nov 2026 on the Apple Watch Series 11 (46mm) simulator —
   416 × 496 px, a size the watch slot accepts; Apple scales it for smaller
   watches. Plain PNG straight from the simulator (no banners needed). */
const WATCH_SCREENS: { key: string; name: string }[] = [
  { key: "home", name: "01 Home — Mo greets" },
  { key: "dua", name: "02 Du'a player (riding)" },
  { key: "tasbih", name: "03 Tasbih" },
  { key: "prayer", name: "04 Prayer times" },
  { key: "qibla", name: "05 Qibla with Mo" },
  { key: "ramadan", name: "06 Ramadan + practice fast" },
  { key: "pet", name: "07 Mimi the pet" },
  { key: "duas", name: "08 All du'as" },
];

type Group = { id: string; title: string; size: string; note: string; files: { src: string; thumb: string; name: string }[] };
const DEVICES = [
  { key: "iphone63", label: 'iPhone · Dynamic Island (medium display)', size: "1206 × 2622 px", upload: true },
  { key: "ipad", label: 'iPad 13" display', size: "2064 × 2752 px", upload: true },
  { key: "ipad2048", label: 'iPad 13" display · alternative size', size: "2048 × 2732 px", upload: false },
  { key: "duo", label: "iPhone Duo", size: "2007 × 2853 px", upload: true },
] as const;
const groups: Group[] = [];
for (const kind of ["banner", "raw"] as const) {
  for (const d of DEVICES) {
    for (const lang of ["id", "en"] as const) {
      const keys = kind === "banner" ? SHOTS : RAW;
      groups.push({
        id: `${kind}-${d.key}-${lang}`,
        title: `${kind === "banner" ? "Banners" : "Plain screenshots"} · ${d.label} · ${lang === "id" ? "Bahasa Indonesia" : "English"}`,
        size: d.size,
        note: (d.upload ? "" : "Use only if App Store Connect rejects the 2064 × 2752 set. ") +
          (kind === "raw" ? "No captions. Use them instead of the banners, or for the website and social posts." :
            lang === "id" ? "Upload these to the Indonesian localization." : "Upload these to the English (U.S.) localization."),
        files: keys.map((k, i) => kind === "banner"
          ? { src: `app-store-kit/banners/${d.key}-${lang}-${k}.jpg`, thumb: `app-store-kit/thumbs/${d.key}-${lang}-${k}.webp`, name: `${k} ${BANNER_NAMES[i]}` }
          : { src: `app-store-kit/raw/${d.key}-${lang}-${k}.jpg`, thumb: `app-store-kit/thumbs/raw-${d.key}-${lang}-${k}.webp`, name: k }),
      });
    }
  }
}

/* iPhone Duo also takes landscape (2853 × 2007). The app runs upright, so these show the real
   portrait game screens side by side on a landscape banner. Banners only. */
for (const lang of ["id", "en"] as const) {
  groups.push({
    id: `banner-duol-${lang}`,
    title: `Banners · iPhone Duo · landscape · ${lang === "id" ? "Bahasa Indonesia" : "English"}`,
    size: "2853 × 2007 px",
    note: "Use these instead of the portrait Duo set if you prefer landscape (upload one orientation per language). " +
      (lang === "id" ? "Upload these to the Indonesian localization." : "Upload these to the English (U.S.) localization."),
    files: SHOTS.slice(0, 10).map((k, i) => ({ src: `app-store-kit/banners/duol-${lang}-${k}.jpg`, thumb: `app-store-kit/thumbs/duol-${lang}-${k}.webp`, name: `${k} ${BANNER_NAMES[i]}` })),
  });
}

const CREATIVE: { id: string; title: string; size: string; note: string; base: string; ext: string }[] = [
  { id: "header-16x9", title: "Header · 16:9 (recommended)", size: "5244 × 2950 px · PNG", ext: "png",
    note: "Product Page Information → Header and Search Results → Header → Upload. Apple can also reuse this one size in Search Results.", base: "header-16x9" },
  { id: "header-21x9", title: "Header · 21:9 (alternative)", size: "3840 × 1646 px · JPG", ext: "jpg",
    note: "The wider header size, if you prefer it to 16:9. Upload only one header per language.", base: "header-21x9" },
  { id: "search-3x2", title: "Search Results · 3:2", size: "3840 × 2560 px · PNG", ext: "png",
    note: "Header and Search Results → Search Results → Upload.", base: "search-3x2" },
];

type Field = { label: string; value: string; limit?: number; bytes?: boolean; where: string };
const L = LISTING;
const fields = (lang: "id" | "en"): Field[] => [
  { label: "Name", value: L.name[lang], limit: 30, where: "App Information → Localizable Information" },
  { label: "Subtitle", value: L.subtitle[lang], limit: 30, where: "App Information → Localizable Information" },
  { label: "Promotional Text", value: L.promo[lang], limit: 170, where: "Version → Promotional Text (can change any time)" },
  { label: "Description", value: L.desc[lang], limit: 4000, where: "Version → Description" },
  { label: "Keywords", value: L.keywords[lang], limit: 100, bytes: true, where: "Version → Keywords (comma-separated, no spaces)" },
  { label: "What's New in This Version", value: L.whatsNew[lang], limit: 4000, where: "Version → What's New (only shown for updates, not for 1.0)" },
];

const FACTS: { label: string; value: string; where: string; note?: string }[] = [
  { label: "Primary language", value: "Indonesian", where: "App Information", note: "Add English (U.S.) as a second localization." },
  { label: "Bundle ID", value: "id.babymo.app", where: "App Information (from Xcode)" },
  { label: "SKU", value: "babymo-ios-001", where: "New App form (any unique code you like)" },
  { label: "Version", value: "1.4", where: "Version (MARKETING_VERSION in Xcode; build number goes up by one)" },
  { label: "Primary category", value: "Education", where: "App Information → Category" },
  { label: "Secondary category", value: "Games — subcategories: Family, Educational", where: "App Information → Category" },
  { label: "Support URL", value: "https://babymo.id/support/", where: "Version → Support URL (required)" },
  { label: "Marketing URL", value: "https://babymo.id/app/", where: "Version → Marketing URL" },
  { label: "Privacy Policy URL", value: "https://babymo.id/privacy/", where: "App Privacy → Privacy Policy URL" },
  { label: "Copyright", value: "2026 Ibra Creative", where: "Version → Copyright", note: "Apple adds the © sign." },
  { label: "Price", value: "Free — from the day Baby Mo goes free (see “Going free” below). Until then it stays paid.", where: "Pricing and Availability", note: "Everything is unlocked with one in-app purchase, “Unlock everything” (below). No subscriptions. Apple shows the local price in each country, so never write a price in screenshots, the description or posts. Availability: all countries (China mainland off), EU once the DSA trader status is approved." },
  { label: "Sign-in required for review", value: "No — the app has no accounts", where: "App Review Information → Sign-In Information (uncheck)" },
];

const REVIEW_NOTES = `Baby Mo is an Islamic learning app for children aged 2–8 with 19 games: du'as, prayer and wudhu guides, Arabic letters and words, picture books, a tennis game, farm animals and a little garden. From 1.4 it is free to download with one non-consumable in-app purchase, “Unlock everything” (id.babymo.app.unlockall). No accounts, ads, subscriptions, chat or social features. No login is needed: open the app and choose a language.

IN-APP PURCHASE
• Free version: every game opens with its first levels free, all 32 daily du'as can be read and heard one at a time, and about 40 picture books (the 15 bedtime books, the first 2 of each series, 5 others) plus Mo's Story chapters 1–2 are open, read aloud included. Later levels, the other books and extras show a small padlock; a child who taps one sees Mo asking for a grown-up — no price or buy button at that step.
• To see the purchase: Parents tab (bottom right) → “Baby Mo free version” → “Unlock everything” → answer the parental gate (a maths question) → the grown-up screen with the price, “Unlock everything” and “Restore purchase”. Children reach it from padlocked extras too, e.g. Daily Du'as → 🎧 Listen to All (game levels also unlock by playing in order).
• StoreKit 2 directly, no third-party SDK, Family Sharing on. Families who bought the paid app keep everything (AppTransaction on the device); in TestFlight and App Review (sandbox) that check is skipped, so you see the free version.

PRIVACY AND NETWORK
• Location is optional, only for prayer times and the Qibla in the Prayer tab. If denied, a parent can pick a city by hand from a bundled offline list (GeoNames, credited in the app). Everything is calculated on the device; no location or other data leaves it.
• Microphone (optional): on the “Say it together” pages of Mo's storybooks the child can say the words and hear their own voice played back. The few seconds of audio stay in memory on that page only — never saved or sent; if permission is denied, Mo says the words instead.
• The child's nickname, stars and progress stay on the device. No analytics or third-party SDKs. Every link out of the app and every share option is behind the parental gate.
• All games work offline. Besides Apple's StoreKit, the app makes two small requests with no user data: the update check on the Version row in the Parents tab (itunes.apple.com/lookup with the bundle ID, at most once a day; opening the App Store is behind the gate), and a tiny public file, play.babymo.id/bm-unlock-config.json, which holds only the date Baby Mo becomes free. Offline both do nothing.

APPLE WATCH, SHORTCUTS
• The archive includes a small Apple Watch app: du'as in the same recorded voice, a tasbih and after-prayer dhikr (tap, Digital Crown or wrist movement, or a Play button), Bedtime with Mo, prayer times for a city the parent picks (the watch never uses location), a Qibla for that city (compass heading only), Ramadan countdowns with a practice-fast tracker, a pet check-in, complications and Siri / App Shortcuts. Optional reminders are local notifications, asked for only when a parent turns one on. Watch stars go to the paired iPhone's star jar over WatchConnectivity; nothing goes to a server.
• “Baby Mo Du'a” is a Shortcuts action that plays the travel du'a from bundled recordings (a parent can add it to a CarPlay automation).

ALSO ON THE DEVICE
• Ramadan look on the home screen (Umm al-Qura calendar), switching on and off by itself.
• New in 1.4: Mo's Room (stars from games decorate it — earned only by playing, never bought), Mo's Story and 165 picture books (bundled), Mo Remembers, child profiles and a This Week summary for parents.
• Parents → Play Time & Prayer: optional break timer, daily play limit and a “Time to pray” reminder; every change asks the parental gate. To see the reminder, set a city in the Prayer tab.

Privacy policy: https://babymo.id/privacy/ · Support: https://babymo.id/support/`;

const IAP: { label: string; value: string; where: string; note?: string; lim?: number }[] = [
  { label: "Type", value: "Non-Consumable", where: "Monetization → In-App Purchases → +" },
  { label: "Reference name", value: "Unlock everything", where: "Only you see this" },
  { label: "Product ID", value: "id.babymo.app.unlockall", where: "Must match the app exactly", note: "The app looks for this ID (babymo-ios BabyMo/App/NativeBridges.swift). It can never be changed or reused, so type it carefully." },
  { label: "Family Sharing", value: "Turn On", where: "In-app purchase page", note: "One purchase covers the whole family. Once on, it can't be turned off." },
  { label: "Price", value: "Same price as the paid app today", where: "Price Schedule → Add Pricing → base country Indonesia", note: "Families who buy later then pay what earlier families paid. Pick Indonesia as the base country and let Apple set the other countries. Never write the price in the app, screenshots or posts — the app shows Apple's local price on the button." },
  { label: "Availability", value: "All countries where the app is sold", where: "Availability" },
  { label: "Display name (Indonesian)", value: "Buka Semua Baby Mo", where: "Localizations → Indonesian", lim: 30 },
  { label: "Description (Indonesian)", value: "Semua level & fitur. Sekali bayar, tanpa iklan.", where: "Localizations → Indonesian", lim: 45 },
  { label: "Display name (English)", value: "Unlock All of Baby Mo", where: "Localizations → English (U.S.)", lim: 30 },
  { label: "Description (English)", value: "Every level and extra. Pay once, no ads.", where: "Localizations → English (U.S.)", lim: 45 },
  { label: "Review notes", value: "Parents tab (bottom right) → “Baby Mo free version” → “Unlock everything” → answer the maths question (parental gate) → this screen, with the price, “Unlock everything” and “Restore purchase”. Children also reach it from padlocked extras such as Daily Du'as → 🎧 Listen to All. After buying, the card reads “The full Baby Mo ✓” and every padlock disappears. Non-consumable, Family Sharing on, StoreKit 2 with no third-party SDK.", where: "Review Information → Review Notes", lim: 4000 },
  { label: "Promotional image", value: "baby-mo-iap-promo-1024.png (below)", where: "In-app purchase page → Image (Optional)", note: "1024 × 1024 PNG, square corners (Apple rounds them), no text so it works in every language. Shown when someone redeems an offer code, and on the product page if you turn on App Store Promotion. Optional: review doesn't need it." },
];

const AGE: [string, string][] = [
  ["Cartoon or fantasy violence", "None"], ["Realistic violence", "None"], ["Prolonged graphic or sadistic violence", "None"],
  ["Profanity or crude humor", "None"], ["Mature or suggestive themes", "None"], ["Horror or fear themes", "None"],
  ["Medical or treatment information", "None"], ["Alcohol, tobacco or drug use or references", "None"],
  ["Sexual content or nudity", "None"], ["Simulated gambling", "None"], ["Contests", "None"],
  ["Unrestricted web access", "No"], ["User-generated content", "No"], ["Messaging and chat", "No"],
  ["Advertising", "No"], ["Parental controls", "Yes — play breaks, a daily limit and prayer reminders (Parents tab, behind the parental gate)"], ["Age assurance", "No"],
];

const PRIVACY: [string, string][] = [
  ["Do you or your third-party partners collect data from this app?", "Yes — only Coarse Location (see below)"],
  ["Data type", "Location → Coarse Location"],
  ["Used for", "App Functionality (prayer times and Qibla)"],
  ["Linked to the user's identity?", "No"],
  ["Used for tracking?", "No"],
  ["Audio (microphone, “Say it together”)", "Not collected — played back on the device and never saved or sent"],
  ["Everything else (contact info, health, identifiers, usage data, diagnostics…)", "Not collected"],
];

const CHECK: { t: string; d: string }[] = [
  { t: "Add the encryption key to Info.plist", d: "ITSAppUsesNonExemptEncryption = NO (Boolean). The app only uses standard HTTPS, so this skips the export-compliance question on every build." },
  { t: "Soften the location permission text", d: 'Info.plist NSLocationWhenInUseUsageDescription, for example: "Baby Mo uses your location only to show prayer times and the Qibla. You can also pick a city instead." Reviewers prefer text that says the feature is optional.' },
  { t: "Sync the latest web build into the iOS app", d: "In babymo-app: git pull, then npx cap sync ios. This brings in the 32 du'as, Mo's Room, Mo's Story, Mo Remembers, the dhikr Play button, the new start screens and the latest fixes." },
  { t: "Test on a real iPhone and iPad", d: "Open every game once, try airplane mode, deny location once, and switch ID/EN and light/dark." },
  { t: "Archive and upload", d: "Xcode → Product → Archive → Distribute App → App Store Connect. Wait for the build to finish processing, then select it in the version page." },
  { t: "Fill in App Review contact details", d: "Your name, phone number and email in App Review Information. Paste the review notes from the section above." },
  { t: "Upload the header and search-results artwork", d: "Product Page Information → Header and Search Results, for both languages. Use the 16:9 header (or the 21:9 one) and the 3:2 search image from the section above." },
  { t: "Upload screenshots for iPhone (medium display) and iPad 13\"", d: "Both are required because the app runs on iPad too: iPhone 1206 × 2622, iPad 2064 × 2752 (2048 × 2732 as a fallback). Up to 10 per device and language." },
  { t: "Sign the watch app once in Xcode (new for 1.4)", d: "The watch app and its complication are now targets in App.xcodeproj (BabyMoWatch, id.babymo.app.watchkitapp, and BabyMoWatchWidget, id.babymo.app.watchkitapp.widget, both with the App Group group.id.babymo.app). Open the project on the Mac, select each target → Signing & Capabilities, keep Automatically manage signing with your team, and wait until no red error shows — Xcode registers the new IDs and the App Group. Then Xcode Cloud can sign them too." },
  { t: "Upload Apple Watch screenshots", d: "The watch app ships in the same archive, so App Store Connect adds an Apple Watch tab: 416 × 496 px, up to 10 per language. Use the two banner sets from the Apple Watch section above (ID and EN, order 01 → 08)." },
  { t: "Complete Age Rating and App Privacy", d: "Use the answers below. The rating should come out as 4+." },
  { t: "Create the In-App Purchase and add it to 1.4", d: "Monetization → In-App Purchases → + → Non-Consumable, using the fields in the “In-App Purchase” section above (product ID id.babymo.app.unlockall). Turn on Family Sharing, pick the price, add both localizations and the review screenshot. Then on the 1.4 version page, under “In-App Purchases and Subscriptions”, select it — a first purchase must go to review together with a new version." },
  { t: "Check the Paid Apps Agreement", d: "Business → Agreements, Tax and Banking: the Paid Apps agreement must say Active (it already is while Baby Mo is a paid app). Without it the purchase can't load." },
  { t: "Select build 39 (or later), not 38", d: "Build 39 keeps everything open while the purchase doesn't exist yet and switches to the free version + “Unlock everything” as soon as it does. Build 38 would show padlocks with a purchase that can't load." },
  { t: "Test the purchase in TestFlight", d: "Once the in-app purchase is created, TestFlight (sandbox) shows the free version even on your phone. Parents tab → Baby Mo free version → Unlock everything → answer → buy (sandbox purchases are not charged), then try Restore purchase. Before the purchase is created, TestFlight shows everything open — that's expected." },
  { t: "Choose manual release", d: "Version Release → Manually release this version, so you can launch when babymo.id/app is ready (set APP_STORE_URL then)." },
];

const NOTES: string[] = [
  "Going free, in order: (1) pick the day Baby Mo becomes free and tell Claude — it goes into bm-unlock-config.json before that day, so everyone who bought before it keeps everything and play.babymo.id gets the same free version from that day; (2) get 1.4 approved with manual release; (3) on that day set the price to Free in Pricing and Availability, then press Release. Until a day is set, every App Store copy stays fully open, so nobody who paid can lose anything.",
  "\"File dimensions are invalid\" means the image doesn't match the slot. Check the sizes listed under the upload box: the iPhone slot (Dynamic Island, medium display) takes 1206 × 2622, the iPad 13\" slot takes 2064 × 2752 (or the 2048 × 2732 fallback set). The iPhone Duo slot takes 2007 × 2853. Drop iPhone files only on the iPhone tab, Duo files only on the iPhone Duo tab, and iPad files only on the iPad tab.",
  "Kids Category: the iOS build has a parental gate (a grown-up sum) in front of every link that leaves the app and every share button, collects no data and calls no third-party services, so it meets Guideline 1.3. Paste the review notes above when you re-submit.",
  "iPad: the app is portrait-only (iPhone and iPad) with UIRequiresFullScreen, and on iPad every game is scaled to fill the screen. The iPad screenshots were captured that way. If you later want landscape on iPad, remove UIRequiresFullScreen and add the landscape orientations back in Info.plist — and check the layouts first.",
  "Every new build needs a higher build number than the one Apple already has; Xcode bumps it on upload. Before archiving run git pull and npx cap sync ios so the app has the latest games.",
];

const CSS = `
:root{color-scheme:light;--bg:#F6F7F4;--card:#FFFFFF;--ink:#16201B;--soft:#5D6A63;--line:#E2E6E1;--accent:#12A15A;--accent-ink:#FFFFFF;--warn:#B35C00;--warn-bg:#FFF4DE;--chip:#EEF4F0}
@media (prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#101412;--card:#181E1B;--ink:#E9EFEB;--soft:#9DABA3;--line:#28312C;--accent:#4FD08D;--accent-ink:#06231A;--warn:#FFC266;--warn-bg:#2A2214;--chip:#1F2824}}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--ink)}
body{font-family:var(--f-body),system-ui,sans-serif;font-size:15px;line-height:1.55}
.w{max-width:1120px;margin:0 auto;padding-block:28px 64px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
h1,h2,h3{font-family:var(--f-round),var(--f-body),sans-serif;margin:0;letter-spacing:-.01em}
h1{font-size:clamp(30px,5vw,44px);line-height:1.05}h2{font-size:26px;margin:44px 0 6px}h3{font-size:18px}
.lead{color:var(--soft);max-width:60ch;margin:8px 0 0}
.top{display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.top img{width:84px;height:84px;border-radius:20px;box-shadow:0 10px 24px -14px rgba(0,0,0,.5)}
.btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:800;cursor:pointer;text-decoration:none}
.btn.pri{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.btn:disabled{opacity:.6;cursor:wait}.btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:18px}
.status{font-weight:700;color:var(--soft)}
.toc{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px}.toc a{font-weight:700;color:var(--ink);background:var(--chip);border-radius:999px;padding:6px 12px;text-decoration:none;font-size:14px}
.group{margin-top:22px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px}
.ghead{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.ghead p{margin:2px 0 0;color:var(--soft);font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:12px}
.grid.ipad{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.grid.land{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.grid.wide{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.tile{display:flex;flex-direction:column;gap:6px;min-width:0}
.tile img{width:100%;height:auto;border-radius:10px;border:1px solid var(--line);background:#fff;display:block}
.tile .new{font-size:12px;line-height:1.3;color:var(--soft)}
.tile a.old{font-weight:700;color:var(--soft)}
.tile a{font-size:13px;font-weight:800;color:var(--accent);text-decoration:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lang{display:flex;gap:6px;margin:10px 0 0}
.lang button{font:inherit;font-weight:800;padding:7px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--soft);cursor:pointer}
.lang button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.field{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin-top:12px;min-width:0}
.fhead{display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap}
.fhead small{color:var(--soft);font-size:13px}
.count{font-size:13px;font-weight:800;color:var(--accent);font-variant-numeric:tabular-nums}.count.over{color:#D9480F}
.val{margin-top:8px;white-space:pre-wrap;word-break:break-word;background:var(--chip);border-radius:10px;padding:10px 12px;font-size:14.5px;max-height:320px;overflow:auto}
.copy{min-height:36px;padding:6px 12px;font-size:14px}
.kv{display:grid;grid-template-columns:1fr;gap:10px;margin-top:12px}
@media(min-width:760px){.kv{grid-template-columns:1fr 1fr}}
table{width:100%;border-collapse:collapse;font-size:14.5px}td{padding:8px 10px;border-top:1px solid var(--line);vertical-align:top}td:last-child{font-weight:800;white-space:nowrap}
.tbl{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:6px 6px;margin-top:12px;overflow-x:auto}
.check{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:10px}
.check li{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}
.check input{width:22px;height:22px;margin-top:2px;accent-color:var(--accent);flex:0 0 auto}
.check b{display:block}.check span{color:var(--soft);font-size:14px}
.check li.done b{text-decoration:line-through;color:var(--soft)}
.note{background:var(--warn-bg);color:var(--ink);border-radius:14px;padding:12px 14px;margin-top:10px;font-size:14.5px}
.note b{color:var(--warn)}
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:999px;font-weight:800;opacity:0;transition:opacity .2s;pointer-events:none}
.toast.on{opacity:1}
`;

const SCRIPT = `
(function(){
var toast=document.getElementById('toast'),tt;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},1600)}
document.addEventListener('click',function(e){
  var c=e.target.closest('[data-copy]'); if(c){var el=document.getElementById(c.getAttribute('data-copy')),txt=el.textContent;
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).then(function(){say('Copied')}).catch(function(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);say('Selected — press Copy')});}
  var l=e.target.closest('[data-lang]'); if(l){var v=l.getAttribute('data-lang');document.querySelectorAll('[data-lang]').forEach(function(b){b.setAttribute('aria-pressed',String(b===l))});document.querySelectorAll('[data-pane]').forEach(function(p){p.hidden=p.getAttribute('data-pane')!==v});}
  var z=e.target.closest('[data-zip]'); if(z){zip(z);}
});
function zip(btn){
  if(!window.JSZip){say('ZIP tool is still loading — try again');return;}
  var sel=btn.getAttribute('data-zip'),files=[].slice.call(document.querySelectorAll(sel==='all'?'[data-file]':'#'+sel+' [data-file]'));
  var z=new JSZip(),done=0,label=btn.textContent; btn.disabled=true;
  Promise.all(files.map(function(a){return fetch(a.href).then(function(r){return r.blob()}).then(function(b){z.file(a.getAttribute('data-file'),b);done++;btn.textContent='Preparing '+done+'/'+files.length+'…';})}))
  .then(function(){return z.generateAsync({type:'blob'})}).then(function(b){var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=(sel==='all'?'baby-mo-app-store-kit':sel)+'.zip';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000);say('Download started');})
  .catch(function(){say('Download failed — check your connection')}).then(function(){btn.disabled=false;btn.textContent=label;});
}
document.querySelectorAll('.check input').forEach(function(cb){var k='ask-'+cb.id;try{cb.checked=localStorage.getItem(k)==='1'}catch(e){}cb.closest('li').classList.toggle('done',cb.checked);
  cb.addEventListener('change',function(){try{localStorage.setItem(k,cb.checked?'1':'0')}catch(e){}cb.closest('li').classList.toggle('done',cb.checked)})});
})();`;

function count(f: Field) {
  const n = f.bytes ? new TextEncoder().encode(f.value).length : [...f.value].length;
  return { n, over: f.limit ? n > f.limit : false };
}

export default function AppStoreKit() {
  return (
    <html lang="en" className={STORE_FONT_VARS}>
      <head>
        <script src={asset("/vendor/jszip-3.10.1.min.js")} defer />
      </head>
      <body>
        <style dangerouslySetInnerHTML={{ __html: CSS }} />
        <main className="w">
          <div className="top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={kitAsset("/app-store-kit/app-icon-1024.png") + V} alt="Baby Mo app icon" width={84} height={84} />
            <div>
              <h1>Baby Mo · App Store Kit</h1>
              <p className="lead">Everything for the App Store Connect submission: screenshots at Apple&apos;s sizes, caption banners, and every listing field ready to copy. All facts are checked against the app.</p>
            </div>
          </div>
          <div className="bar">
            <button className="btn pri" data-zip="all" type="button">⬇ Download everything (ZIP)</button>
            <a className="btn" href={kitAsset("/app-store-kit/app-icon-1024.png") + V} download="baby-mo-app-icon-1024.png">App icon 1024 px</a>
          </div>
          <nav className="toc" aria-label="Sections">
            <a href="#screens">Screenshots</a><a href="#watch">Apple Watch</a><a href="#creative">Header &amp; search</a><a href="#listing">Listing text</a><a href="#history">What&apos;s New by version</a><a href="#info">App information</a>
            <a href="#iap">In-App Purchase</a><a href="#age">Age rating</a><a href="#privacy">App privacy</a><a href="#review">Review notes</a><a href="#checklist">Checklist</a><a href="#notes">Heads-up</a>
          </nav>

          <h2 id="screens">Screenshots &amp; banners</h2>
          <p className="lead"><b>Version 1.4 text updated 20 Dec 2026:</b> What&apos;s New, the promotional text, the description and the keywords now include Mo&apos;s Room, Mo&apos;s Story, Mo Remembers, the dhikr Play button, the parents&apos; This Week summary and the new Apple Watch features (after-prayer dhikr, Bedtime with Mo, complication, Siri). Every field is within Apple&apos;s limits. Copy them from the <a href="#listing">Listing text</a> section.</p>
          <p className="lead"><b>Version 1.4 (free version):</b> keep the 1.3 screenshots below — they show the whole app, which is what “Unlock everything” opens. The description and promotional text now say what is free and what needs the purchase, as Apple asks (Guideline 2.3.2). The purchase screen for App Review is in the <a href="#iap">In-App Purchase</a> section.</p>
          <p className="lead"><b>Version 1.3 — retaken 5 Dec 2026 from the latest app (games build v414):</b> every screenshot and banner was captured again on every device and in both languages, and only the images that changed were replaced (marked ✨, each with a “↩ versi lama” link to the 25 Nov image). What changed since then: the colouring page now has the game&apos;s storybook look and Mo&apos;s real eye colours, Dreamtime&apos;s front page is new, Pray with Mo, Hijaiyah Island, Memory Match and Good Words were refreshed, and the “Time to pray” card no longer covers its pill. Every portrait banner shows the <b>whole phone</b> inside the frame. Banners <b>13 Play time &amp; prayer</b>, <b>14 Colour Mo</b> and <b>15 Good Words</b> and plain screenshots <b>15–17</b> are new in 1.3 (marked 🆕). Apple shows at most <b>10 images per device</b>; for 1.3 we suggest this order: <b>01, 13, 14, 02, 15, 08, 03, 12, 06, 10</b> (the first three show in search results). If a picture still looks old, reload the page.</p>
          <p className="lead"><b>Retaken 19 Nov 2026 from the latest app (games build v296):</b> every image was captured again and only those that changed were replaced — banners 02, 04, 05, 06 and 09 and plain screenshots 01, 03, 05, 06, 07, 08, 09 and 10 (marked ✨, each with a “↩ versi lama” link), plus the landscape Duo banners 02–04. Everything else already matched the app. <b>Version 1.1:</b> new banners <b>11 Ramadan theme</b> and <b>12 Build the Word</b>, new plain screenshots <b>13 Ramadan home</b> and <b>14 Memory Match</b>, and fresh captures of <b>11 Dreamtime</b> and <b>12 Build the Word</b> (marked 🆕 or ✨ below). Apple shows at most <b>10 images per device</b>, so to use the new banners, remove two of 01–10 in App Store Connect (we suggest 04 Hijaiyah Island and 09 Wudhu) and drag 11 and 12 into the first three places if you want them in search results. The landscape Duo set stays at 01–10.</p>
          <p className="lead">App Store Connect needs at least one image (up to 10) for <b>iPhone with Dynamic Island (medium display)</b> — 1206 × 2622 px — and for <b>iPad 13&quot; display</b> — 2064 × 2752 px — because the app also runs on iPad. Apple scales them for the other devices. App Store Connect now also shows an <b>iPhone Duo</b> tab — 2007 × 2853 px; the Duo set below (added 13 Nov 2026) has the same banners and screenshots, laid out for that taller shape, plus a <b>landscape</b> Duo banner set (2853 × 2007) further down: the app runs upright, so those show two real portrait game screens side by side. Each file is a plain JPG, RGB, no transparency. Upload the banners in order 01 → 10; the first three show in search results. <b>Retaken a seventh time 11 Nov 2026</b> with the latest games build (new Game Hub, Ramadan Du&apos;as series on the Duas tab, new du&apos;a pages, Wudhu step pages, Dreamtime start, Pray with Mo scenery, Baby Mo on the banners in the original high-quality render (12 Nov)): images marked ✨ Baru changed (banners 01, 02, 08, 09, 10; plain screenshots 01, 02, 03, 04, 05, 11) and each keeps a “↩ versi lama” link to the version before this retake; everything else matches the current app and is unchanged. Banners, header and search artwork and the promo text no longer make price claims (no “Gratis / Free”), since Apple discourages price information in screenshots and metadata. Refreshed November 2026 with the latest build: 19 games, 14 daily du&apos;as plus 11 Ramadan du&apos;as, Sahabat Hewan Mo and Kebun Kecil Ais.</p>
          {groups.map((g) => (
            <section className="group" id={g.id} key={g.id}>
              <div className="ghead">
                <div><h3>{g.title}</h3><p>{g.size} · {g.files.length} images · {g.note}</p></div>
                <button className="btn" data-zip={g.id} type="button">⬇ Download group (ZIP)</button>
              </div>
              <div className={`grid${g.id.includes("duol") ? " land" : g.id.includes("ipad") || g.id.includes("duo") ? " ipad" : ""}`}>
                {g.files.map((f) => (
                  <div className="tile" key={f.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={kitAsset("/" + f.thumb) + V} alt={f.name} loading="lazy" />
                    <a href={kitAsset("/" + f.src) + V} download data-file={f.src.split("/").pop()}>⬇ {f.name}</a>
                    {(() => { const k = f.src.split("/").pop()!.replace(/\.jpg$/, "").split("-").slice(2).join("-");
                      if (f.src.includes("/duol-")) return null;
                      return ADDED.has(k) ? <span className="new">🆕 Versi 1.3: {CHANGE_NOTE[k]}</span>
                        : CHANGED.has(k) && existsSync(join(process.cwd(), "public", "app-store-kit", "prev", f.src.replace("app-store-kit/", ""))) ? (<>
                        <span className="new">✨ Baru: {CHANGE_NOTE[k]}</span>
                        <a className="old" href={kitAsset("/app-store-kit/prev/" + f.src.replace("app-store-kit/", ""))} download>↩ versi lama</a>
                      </>) : null; })()}
                  </div>
                ))}
              </div>
            </section>
          ))}

          <h2 id="watch">Apple Watch screenshots</h2>
          <p className="lead">iOS v1.2 (build 22) ships the <b>Baby Mo watch app</b> in the same archive (du&apos;as in Mo&apos;s voice, tasbih with wrist-motion counting, prayer times, Qibla with Mo, Wake up with Mo, the Ramadan practice fast and Mimi the pet), so App Store Connect shows an <b>Apple Watch</b> screenshot tab: it needs at least one image, up to 10 per language. Like the iPhone sets there are <b>caption banners</b> (upload these) and <b>plain captures</b> (for the website and social posts) — all exactly <b>416 × 496 px PNG</b>, captured on the Apple Watch Series 11 (46mm) simulator; Apple scales them for smaller watches. Upload the ID set to the Indonesian localization and the EN set to English (U.S.), in the order 01 → 08. <b>Retaken 19 Nov 2026 for v1.2:</b> new Qibla with Mo screen (gold dial when facing the Kaaba) and the Ramadan screen now shows the practice-fast du&apos;a buttons. Retake after a watch-app change with <code>scripts/generate-watch-banners.py</code>.</p>
          {(["banner", "plain"] as const).map((kind) =>
            (["id", "en"] as const).map((lang) => (
              <section className="group" id={`watch-${kind}-${lang}`} key={`watch-${kind}-${lang}`}>
                <div className="ghead">
                  <div><h3>{kind === "banner" ? "Banners" : "Plain screenshots"} · Apple Watch · {lang === "id" ? "Bahasa Indonesia" : "English (U.S.)"}</h3><p>416 × 496 px · {WATCH_SCREENS.length} images · {kind === "plain" ? "No captions. For the website and social posts, or if you prefer bare screens." : lang === "id" ? "Upload these to the Indonesian localization." : "Upload these to the English (U.S.) localization."}</p></div>
                  <button className="btn" data-zip={`watch-${kind}-${lang}`} type="button">⬇ Download group (ZIP)</button>
                </div>
                <div className="grid ipad">
                  {WATCH_SCREENS.map((s) => {
                    const file = `${kind === "banner" ? "banner" : "watch"}-${lang}-${s.key}.png`;
                    return (
                      <div className="tile" key={file}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={kitAsset(`/app-store-kit/watch/${file}`)} alt={`${s.name} (${lang.toUpperCase()})`} loading="lazy" />
                        <a href={kitAsset(`/app-store-kit/watch/${file}`)} download data-file={file}>⬇ {s.name}</a>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}

          <h2 id="creative">Header &amp; Search Results</h2>
          <p className="lead">The product page header and the search-results artwork (App Store Connect → Product Page Information → <b>Header and Search Results</b>). No transparency, as Apple requires. <b>✨ Updated 12 Nov 2026:</b> Kak Adam is now the sharper waving render (was a softer tennis pose). <b>11 Nov 2026:</b> livelier scene (sun rays, puffy clouds, golden-dome mosque, trees, bunting, balloons, butterflies and flowers); Baby Mo and Ais the same height, Kak Adam a little taller. <b>✨ New design:</b> the App Store shows the header zoomed and cropped, with the status bar and the back/share buttons on top and the app card over the bottom, so a headline at the top got cut off. The new art has <b>no text</b> (your app name and subtitle already sit right below it); Baby Mo, Kak Adam and Ais stand together in the centre band, with sky at the top and grass at the bottom, so nothing important is ever hidden. The ID and EN files are the same picture; upload them to both localizations. Upload the <b>ID</b> files to the Indonesian localization and the <b>EN</b> files to English (U.S.).</p>
          <section className="group" id="creative-assets">
            <div className="ghead">
              <div><h3>Header &amp; search artwork · ID + EN</h3><p>6 images · Baby Mo, Kak Adam and Ais with the farm friends and hijaiyah blocks</p></div>
              <button className="btn" data-zip="creative-assets" type="button">⬇ Download group (ZIP)</button>
            </div>
            {CREATIVE.map((c) => (
              <div key={c.id} style={{ marginTop: 14 }}>
                <b>{c.title}</b> <small style={{ color: "var(--soft)" }}>· {c.size}</small>
                <p style={{ margin: "2px 0 8px", color: "var(--soft)", fontSize: 14 }}>{c.note}</p>
                <div className="grid wide">
                  {(["id", "en"] as const).map((lang) => {
                    const file = `${c.base}-${lang}.${c.ext}`;
                    return (
                      <div className="tile" key={file}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={kitAsset(`/app-store-kit/thumbs/${c.base}-${lang}.webp`)} alt={`${c.title} ${lang.toUpperCase()}`} loading="lazy" />
                        <a href={kitAsset(`/app-store-kit/creative/${file}`)} download data-file={file}>⬇ {lang === "id" ? "Bahasa Indonesia" : "English (U.S.)"}</a>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          <h2 id="listing">Listing text</h2>
          <p className="lead">Paste each field into App Store Connect. The counter shows Apple&apos;s limit (keywords count in bytes).</p>
          <div className="lang" role="group" aria-label="Language">
            <button type="button" data-lang="id" aria-pressed="true">Bahasa Indonesia (primary)</button>
            <button type="button" data-lang="en" aria-pressed="false">English (U.S.)</button>
          </div>
          {(["id", "en"] as const).map((lang) => (
            <div data-pane={lang} hidden={lang !== "id"} key={lang}>
              {fields(lang).map((f, i) => {
                const c = count(f), id = `f-${lang}-${i}`;
                return (
                  <div className="field" key={id}>
                    <div className="fhead">
                      <div><b>{f.label}</b> <small>· {f.where}</small></div>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        {f.limit ? <span className={`count${c.over ? " over" : ""}`}>{c.n} / {f.limit}</span> : null}
                        <button className="btn copy" type="button" data-copy={id}>Copy</button>
                      </div>
                    </div>
                    <div className="val" id={id}>{f.value}</div>
                  </div>
                );
              })}
            </div>
          ))}

          <h2 id="history">What&apos;s New by version</h2>
          <p className="lead">Every version&apos;s What&apos;s New text, newest first, ready to copy (for the website, social posts or support replies). Version 1.0 has no What&apos;s New in the App Store, so it lists what Baby Mo launched with.</p>
          {VERSION_HISTORY.map((h) => (
            <div className="field" key={h.v}>
              <div className="fhead"><div><b>Version {h.v}</b> <small>· {h.date}</small></div></div>
              {(["id", "en"] as const).map((lang) => {
                const id = `vh-${h.v.replace(".", "")}-${lang}`;
                return (
                  <div key={id} style={{ marginTop: 10 }}>
                    <div className="fhead"><div><small>{lang === "id" ? "Bahasa Indonesia" : "English"}</small></div><button className="btn copy" type="button" data-copy={id}>Copy</button></div>
                    <div className="val" id={id}>{h[lang]}</div>
                  </div>
                );
              })}
            </div>
          ))}

          <h2 id="info">App information</h2>
          <div className="kv">
            {FACTS.map((f, i) => (
              <div className="field" key={f.label} style={{ marginTop: 0 }}>
                <div className="fhead"><div><b>{f.label}</b> <small>· {f.where}</small></div><button className="btn copy" type="button" data-copy={`k-${i}`}>Copy</button></div>
                <div className="val" id={`k-${i}`}>{f.value}</div>
                {f.note ? <small style={{ color: "var(--soft)", display: "block", marginTop: 6 }}>{f.note}</small> : null}
              </div>
            ))}
          </div>

          <h2 id="iap">In-App Purchase · “Unlock everything”</h2>
          <p className="lead"><b>New in 1.4:</b> Baby Mo becomes free to download. Every game opens with its first levels free, all 32 daily du&apos;as stay free to read and hear, and about 40 picture books plus Mo&apos;s Story chapters 1–2 are open; the later levels, the other books and chapters, all 40 colouring pages and 🎧 Listen to All open with this one purchase. A child who taps a padlocked level sees Mo asking for a grown-up; the price and the buy button only come after the parental gate. Families who bought the paid app keep everything automatically.</p>
          <div className="kv">
            {IAP.map((f, i) => (
              <div className="field" key={f.label} style={{ marginTop: 0 }}>
                <div className="fhead"><div><b>{f.label}</b> <small>· {f.where}</small></div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    {f.lim ? <span className={`count${[...f.value].length > f.lim ? " over" : ""}`}>{[...f.value].length} / {f.lim}</span> : null}
                    <button className="btn copy" type="button" data-copy={`iap-${i}`}>Copy</button></div></div>
                <div className="val" id={`iap-${i}`}>{f.value}</div>
                {f.note ? <small style={{ color: "var(--soft)", display: "block", marginTop: 6 }}>{f.note}</small> : null}
              </div>
            ))}
          </div>
          <section className="group" id="iap-shots">
            <div className="ghead"><div><h3>Review screenshot</h3><p>Review Information → Screenshot. ✨ <b>Retaken 20 Dec 2026 from the real iOS app (build 39)</b> with StoreKit: the grown-up screen after the parental gate, with the price on the button (Xcode test price $4.99 — App Review sees your real price). 1206 × 2622. Upload the English one; the Indonesian one is for your records.</p></div>
              <button className="btn" data-zip="iap-shots" type="button">⬇ ZIP</button></div>
            <div className="grid">
              {(["en", "id"] as const).map((l) => (
                <div className="tile" key={l}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={kitAsset(`/app-store-kit/iap-review-${l}.png`) + V} alt={`Unlock everything screen (${l === "en" ? "English" : "Indonesian"})`} loading="lazy" width={1206} height={2622} />
                  <a href={kitAsset(`/app-store-kit/iap-review-${l}.png`) + V} download={`baby-mo-iap-review-${l}.png`} data-file={`baby-mo-iap-review-${l}.png`}>{l === "en" ? "English" : "Indonesia"} · PNG</a>
                </div>
              ))}
            </div>
          </section>

          <section className="group" id="iap-promo">
            <div className="ghead"><div><h3>Promotional image · 1024 × 1024</h3><p>In-app purchase page → <b>Image (Optional)</b>. Render-1 Baby Mo cheering under an open golden padlock, with the app's worlds around him (stories, du'as, hijaiyah letters, tennis, stars, garden). No text and no price, so one image fits every language. It appears when someone redeems an offer code and, if you turn on App Store Promotion, as a tile on the product page.</p></div></div>
            <div className="grid">
              <div className="tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={kitAsset("/app-store-kit/iap-promo-1024.png") + V} alt="Unlock everything promotional image" loading="lazy" width={1024} height={1024} />
                <a href={kitAsset("/app-store-kit/iap-promo-1024.png") + V} download="baby-mo-iap-promo-1024.png" data-file="baby-mo-iap-promo-1024.png">PNG · 1024 × 1024</a>
              </div>
            </div>
          </section>

          <h2 id="age">Age rating</h2>
          <p className="lead">App Information → Age Rating. With these answers the rating comes out as <b>4+</b>.</p>
          <div className="tbl"><table><tbody>{AGE.map(([q, a]) => <tr key={q}><td>{q}</td><td>{a}</td></tr>)}</tbody></table></div>

          <h2 id="privacy">App privacy</h2>
          <p className="lead">App Privacy → Data Types. These match the privacy policy at babymo.id/privacy.</p>
          <div className="tbl"><table><tbody>{PRIVACY.map(([q, a]) => <tr key={q}><td>{q}</td><td>{a}</td></tr>)}</tbody></table></div>

          <h2 id="review">Notes for App Review</h2>
          <div className="field">
            <div className="fhead"><div><b>Notes</b> <small>· App Review Information → Notes</small></div><div style={{ display: "flex", gap: 10, alignItems: "center" }}><span className={`count${[...REVIEW_NOTES].length > 4000 ? " over" : ""}`}>{[...REVIEW_NOTES].length} / 4000</span><button className="btn copy" type="button" data-copy="review-notes">Copy</button></div></div>
            <div className="val" id="review-notes">{REVIEW_NOTES}</div>
          </div>
          <div className="field">
            <div className="fhead"><div><b>Export compliance</b> <small>· asked when you select a build</small></div></div>
            <div className="val">Does your app use encryption? → Yes, only standard HTTPS (exempt). Choose &quot;None of the algorithms mentioned above&quot;. After adding ITSAppUsesNonExemptEncryption = NO to Info.plist, Apple stops asking.</div>
          </div>
          <div className="field">
            <div className="fhead"><div><b>Content rights</b> <small>· App Information</small></div></div>
            <div className="val">Does your app contain, show or access third-party content? → Yes, and you have the rights: Qur&apos;an and hadith texts are public domain, fonts are open-licensed (SIL OFL), and prayer times are calculated on the device.</div>
          </div>

          <h2 id="checklist">Before you press Submit</h2>
          <ul className="check">
            {CHECK.map((c, i) => (
              <li key={c.t}><input type="checkbox" id={`c${i}`} aria-label={c.t} /><label htmlFor={`c${i}`}><b>{c.t}</b><span>{c.d}</span></label></li>
            ))}
          </ul>

          <h2 id="notes">Heads-up</h2>
          {NOTES.map((n) => <div className="note" key={n}><b>Note · </b>{n}</div>)}
        </main>
        <div className="toast" id="toast" role="status" aria-live="polite" />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      </body>
    </html>
  );
}
