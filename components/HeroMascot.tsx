"use client";

import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/i18n/config";
import { MASCOT_LINES, setMascotIndex } from "./mascot-store";

/**
 * The hero Baby Mo. Renders the static <picture> (the LCP image — still
 * server-rendered into the initial HTML since client components are SSR'd)
 * and, when motion is allowed, cross-fades through the pose set on top.
 *
 * Crucially the static hero is hidden DECLARATIVELY (opacity bound to
 * `posesReady`) instead of by reaching up into the parent DOM. That removes
 * a race where, if the imperative hide didn't fire, the static hero AND a
 * pose would both paint — two overlapping Baby Mos. Only one is ever shown.
 *
 * This component is the driver for the speech bubble: it publishes the
 * current index to the shared store so MascotGreeting shows the matching line.
 * Honors prefers-reduced-motion (keeps the clean static hero, no overlay,
 * but still publishes one index so the bubble has a line).
 */

type Props = { alt?: string; /** Small label under Baby Mo inviting a tap. */ tapHint?: string };

// 720px WebP copies (~30 KB) of the 800px PNG poses; only the next pose is
// preloaded, not the whole set (it used to fetch ~830 KB on load).
const poseUrl = (p: string) => asset(`/assets/hero-poses/${p}-v1.webp`);
const preload = (p: string) => { const i = new Image(); i.src = poseUrl(p); };

export function HeroMascot({ alt = "Baby Mo", tapHint = "👆 Ketuk Baby Mo!" }: Props) {
  const [poseA, setPoseA] = useState<string | null>(null);
  const [poseB, setPoseB] = useState<string | null>(null);
  const [showA, setShowA] = useState(true);
  const [animate, setAnimate] = useState(false);
  const [posesReady, setPosesReady] = useState(false);
  const idxRef = useRef(0);
  const showARef = useRef(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [hop, setHop] = useState(0);

  /** Show the next random pose + matching speech line. */
  const nextRef = useRef(-1);
  function pickNext() {
    let n = idxRef.current;
    while (n === idxRef.current) n = Math.floor(Math.random() * MASCOT_LINES.length);
    nextRef.current = n;
    preload(MASCOT_LINES[n]!.pose);
  }
  function advance() {
    if (nextRef.current < 0) pickNext();
    const next = nextRef.current;
    idxRef.current = next;
    setMascotIndex(next);
    const pose = MASCOT_LINES[next]!.pose;
    // place the new pose on the currently-hidden layer, then flip
    if (showARef.current) setPoseB(pose);
    else setPoseA(pose);
    showARef.current = !showARef.current;
    setShowA(showARef.current);
    pickNext();
  }

  function startTimer() {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(advance, 5200);
  }

  /** Tap Baby Mo: he hops and says something new. */
  function onTap() {
    setHop((h) => h + 1);
    if (!animate) {
      // reduced motion: still change the line, no pose swap animation
      const next = (idxRef.current + 1) % MASCOT_LINES.length;
      idxRef.current = next;
      setMascotIndex(next);
      return;
    }
    advance();
    startTimer();
  }

  useEffect(() => {
    // Random starting pose (client-only → no SSR hydration mismatch).
    const start = Math.floor(Math.random() * MASCOT_LINES.length);
    idxRef.current = start;
    setMascotIndex(start); // tell the speech bubble which line to show

    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return; // keep the clean static hero (bubble still shows)

    setAnimate(true);
    setPoseA(MASCOT_LINES[start]!.pose);

    // Preload the rest so cross-fades are instant.
    pickNext();

    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const layer =
    "pointer-events-none absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ease-in-out";

  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={tapHint.replace(/^👆\s*/, "")}
      className="mascot-tap group relative mx-auto block w-full max-w-sm cursor-pointer rounded-[40px] focus-visible:outline-offset-4"
    >
    <div key={hop} className={hop ? "mascot-hop" : ""}>
    <div className="mascot-breathe relative w-full drop-shadow-[0_18px_36px_rgba(15,18,19,0.10)]">
      {/* Static hero = the LCP image (fast first paint + SEO). Fades out
          once the first pose has decoded so only one Baby Mo is visible. */}
      <picture
        className="block transition-opacity duration-500 ease-in-out"
        style={{ opacity: posesReady ? 0 : 1 }}
      >
        <source type="image/webp" srcSet={asset("/assets/baby-mo-hero.webp")} />
        <img
          src={asset("/assets/baby-mo-hero.png")}
          alt={alt}
          width={900}
          height={900}
          fetchPriority="high"
          decoding="async"
          className="h-auto w-full"
        />
      </picture>

      {/* Rotating poses cross-fade on top — pure enhancement. */}
      {animate && poseA && (
        <img
          src={poseUrl(poseA)}
          alt=""
          aria-hidden
          width={900}
          height={900}
          decoding="async"
          onLoad={() => setPosesReady(true)}
          className={`${layer} ${showA ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {animate && poseB && (
        <img
          src={poseUrl(poseB)}
          alt=""
          aria-hidden
          width={900}
          height={900}
          decoding="async"
          onLoad={() => setPosesReady(true)}
          className={`${layer} ${showA ? "opacity-0" : "opacity-100"}`}
        />
      )}
    </div>
    </div>
      <span className="mascot-hint" aria-hidden>{tapHint}</span>
    </button>
  );
}
