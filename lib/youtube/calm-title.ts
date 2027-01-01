import type { Locale } from "@/lib/i18n/config";

/**
 * Calm, site-style titles for YouTube videos that have no hand-written
 * overlay (owner, 1 Jan 2027: the raw titles are ALL CAPS with emojis,
 * e.g. "😮 KELIHATANNYA SAMA…! 🔍 | TEMUKAN EMOJI BABY MO EPS 33").
 * Known series become "Temukan Emoji · Eps 33" / "Find the Emoji · Ep 33";
 * songs and du'as keep their own name; anything else is de-emojied and
 * sentence-cased. Pure, safe on server and client.
 */

const EMOJI = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}\u{20E3}]/gu;

const SERIES: { re: RegExp; id: string; en: string }[] = [
  { re: /TEMUKAN\s+EMOJI/i, id: "Temukan Emoji", en: "Find the Emoji" },
  { re: /(TEMUKAN|CARI\s+DAN\s+TEMUKAN)\s+PERBEDAAN/i, id: "Temukan Perbedaan", en: "Spot the Difference" },
  { re: /TEBAK\s+(NAMA\s+)?PROFESI/i, id: "Tebak Profesi", en: "Guess the Job" },
];

const KEEP = new Map(
  ["Baby Mo", "Baby Ais", "Allah", "Al Qur'an", "Al-Qur'an", "Ramadan", "Ramadhan", "Muhammad", "Nabi", "Marhaban", "Alhamdulillah", "Bismillah"].map(
    (w) => [w.toLowerCase(), w],
  ),
);

function tidy(s: string) {
  return s.replace(EMOJI, "").replace(/#\S+/g, "").replace(/\s{2,}/g, " ").replace(/\s+([!?.,])/g, "$1").trim();
}

/** "ALHAMDULILLAH AKU SEHAT" → "Alhamdulillah Aku Sehat" (only when shouted). */
function unshout(s: string) {
  const letters = s.replace(/[^A-Za-z]/g, "");
  if (!letters || letters !== letters.toUpperCase()) return s;
  let out = s.toLowerCase().replace(/(^|[\s(-])(\p{L})/gu, (_, a: string, b: string) => a + b.toUpperCase());
  for (const [k, v] of KEEP) out = out.replace(new RegExp(`\\b${k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "gi"), v);
  return out;
}

export function calmTitle(raw: string, locale: Locale): string {
  const t = tidy(raw);
  for (const s of SERIES) {
    if (!s.re.test(t)) continue;
    const ep = t.match(/\b(?:EPS|EPISODE|EP)\.?\s*(\d+)/i)?.[1];
    const name = s[locale];
    return ep ? `${name} · ${locale === "id" ? "Eps" : "Ep"} ${ep}` : name;
  }
  const comp = t.match(/KOMPILASI\s+LAGU\s+(\d+)\s*-\s*(\d+)/i);
  if (comp) return locale === "id" ? `Kompilasi Lagu ${comp[1]}–${comp[2]}` : `Song Compilation ${comp[1]}–${comp[2]}`;
  // "BABY MO - ALHAMDULILLAH AKU SEHAT" / "DOA MASUK RUMAH - BABY MO"
  const name = t.split("|")[0]!.replace(/^\s*BABY\s+MO\s*[-–:]\s*/i, "").replace(/\s*[-–:]\s*BABY\s+MO\s*$/i, "").trim();
  return unshout(name || t);
}

/** Caption fallback: first plain line of the description, no emojis or hashtags. */
export function calmCaption(description: string): string {
  const line = description
    .split("\n")
    .map(tidy)
    .find((l) => l.length > 12 && !/^(https?:|subscribe|follow|ikuti)/i.test(l));
  return line ? unshout(line).slice(0, 140) : "";
}
