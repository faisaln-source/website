"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { DEMOS, HeroDemo } from "./HeroDemo";
import styles from "./HeroSection.module.css";

// Each phrase comes with the screens it talks about. Sample data throughout.
const SLIDES = [
  { label: "Restaurant POS", rest: "", phrase: "from the counter to the kitchen.", demo: "pos" },
  { label: "ClinicDesk", rest: "", phrase: "from the front desk to the dental chair.", demo: "clinic" },
  { label: "Custom", rest: " software", phrase: "shaped around the way you work.", demo: "custom" },
  { label: "Websites", rest: "", phrase: "and the website that brings customers in.", demo: "site" },
] as const;

// Same four files as .bgArtwork in the CSS, requested before the CSS has arrived.
// shortcut: follows the device theme, so a visitor who switched theme fetches one small extra file
const ARTWORK = (["light", "dark"] as const).flatMap((theme) =>
  [true, false].map((tall) => ({
    href: `/images/hero-bg${theme === "light" ? "-light" : ""}${tall ? "-phone" : ""}.webp`,
    media: tall ? "(max-aspect-ratio: 13/16)" : "(min-aspect-ratio: 8126/10000)",
    theme,
  })),
);

export function HeroSection() {
  const pathname = usePathname();
  const [slide, setSlide] = useState(0);
  const [from, setFrom] = useState(0); // the slide being replaced
  const [step, setStep] = useState(0); // how far the demo on screen has played
  const [paused, setPaused] = useState(false);
  const [isRaised, setIsRaised] = useState(false);
  const [target, setTarget] = useState<{ id: string } | null>(null);
  const curtainRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  // The first picture and the artwork get the connection to themselves; the demo and the
  // other products' pictures follow once the page has loaded
  useEffect(() => {
    const done = () => setReady(true);
    if (document.readyState === "complete") {
      done();
      return;
    }
    window.addEventListener("load", done);
    return () => window.removeEventListener("load", done);
  }, []);

  const show = useCallback((next: number) => {
    setFrom(slide);
    setSlide(next);
    setStep(0);
  }, [slide]);

  // Play the demo step by step, then move on to the next product. A product the visitor
  // picked plays once and stays. Nothing plays behind the raised curtain.
  useEffect(() => {
    if (isRaised || !ready) return;
    const last = DEMOS[SLIDES[slide].demo].length;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(last);
      return;
    }
    if (step === last && paused) return;
    const t = setTimeout(
      () => (step < last ? setStep(step + 1) : show((slide + 1) % SLIDES.length)),
      step === 0 ? 900 : step < last ? 1450 : 3000,
    );
    return () => clearTimeout(t);
  }, [slide, step, paused, isRaised, ready, show]);

  // Whenever navigating to Home page, ALWAYS show the Hero curtain at the top
  useEffect(() => {
    if (pathname === "/") {
      if (typeof window !== "undefined") {
        if ("scrollRestoration" in window.history) {
          window.history.scrollRestoration = "manual";
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      setIsRaised(false);
    }
  }, [pathname]);

  // Listen for navbar Home click reset events
  useEffect(() => {
    const handleReset = () => {
      setIsRaised(false);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("makewise:reset-hero", handleReset);
    return () => window.removeEventListener("makewise:reset-hero", handleReset);
  }, []);

  const raiseCurtain = useCallback(() => {
    setIsRaised(true);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  // Deep links (/#services, /#work, /#contact) open with the curtain raised
  useEffect(() => {
    const show = (id: string) => {
      if (!id) return;
      setIsRaised(true);
      setTarget({ id });
    };
    show(window.location.hash.slice(1));
    const onShow = (e: Event) => show((e as CustomEvent<string>).detail);
    window.addEventListener("makewise:show-section", onShow);
    return () => window.removeEventListener("makewise:show-section", onShow);
  }, []);

  // Manage body scroll overflow while curtain is down
  useEffect(() => {
    if (!isRaised) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isRaised]);

  // Runs after the effect above, because the page cannot scroll while overflow is hidden
  useEffect(() => {
    if (!isRaised || !target) return;
    document.getElementById(target.id)?.scrollIntoView();
    setTarget(null);
  }, [isRaised, target]);

  // Detect scroll intent while the curtain is down
  useEffect(() => {
    if (isRaised) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 5) {
        if (e.cancelable) e.preventDefault();
        raiseCurtain();
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touchEndY = e.touches[0].clientY;
        if (touchStartY - touchEndY > 25) {
          raiseCurtain();
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as Element).closest?.("a, button")) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        raiseCurtain();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRaised, raiseCurtain]);

  // Keyboard and screen reader users: moving focus past the hero lifts the curtain
  useEffect(() => {
    if (isRaised) return;
    const onFocus = (e: FocusEvent) => {
      const t = e.target as Node | null;
      if (t && curtainRef.current && !curtainRef.current.contains(t) && document.querySelector("#services")?.contains(t)) {
        setIsRaised(true);
        requestAnimationFrame(() => (t as Element).scrollIntoView({ block: "center" }));
      }
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, [isRaised]);

  // While curtain is raised, allow lowering if user scrolls up from the absolute top
  useEffect(() => {
    if (!isRaised) return;

    const handleWheelUp = (e: WheelEvent) => {
      if (window.scrollY <= 0 && e.deltaY < -25) {
        setIsRaised(false);
      }
    };

    window.addEventListener("wheel", handleWheelUp, { passive: true });
    return () => window.removeEventListener("wheel", handleWheelUp);
  }, [isRaised]);

  return (
    <>
      {ARTWORK.map((a) => (
        <link key={a.href} rel="preload" as="image" href={a.href} media={`${a.media} and (prefers-color-scheme: ${a.theme})`} />
      ))}
      {/* ── TOP LAYER: FIXED HERO CURTAIN ── */}
      <aside
        ref={curtainRef}
        className={`${styles.curtainTopLayer} ${isRaised ? styles.curtainRaised : ""}`}
        aria-label="Hero Curtain Overlay"
        aria-hidden={isRaised}
      >
        {/* ── RICH ATMOSPHERIC BACKGROUND ── */}
        <div className={styles.bgLayer} aria-hidden="true">
          {/* 0. Cinematic Ambient Artwork & Framing Ribbon Curves */}
          <div className={styles.bgArtwork} />
          <div className={styles.bgCenterGradient} />

          {/* 4. Cinematic Vignette */}
          <div className={styles.curtainVignette} />
        </div>

        {/* ── Main Hero Content ── */}
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>MakeWise · Software studio in Kerala</p>
          {/* Main Heading with Subtle Rotating Text */}
          <>
            <h1 className={styles.heroHeading}>
              <span className={styles.heroHeadingPrefix}>
                Software your business runs on,
              </span>
              <span className={styles.rotatorContainer}>
                <span key={slide} className={styles.rotatingPhrase}>
                  {SLIDES[slide].phrase}
                </span>
              </span>
            </h1>
          </>

          {/* Persuasive Elegant Subtitle */}
          <>
            <p className={styles.heroSubtitle}>
              You talk to the developer, the price is agreed in writing, and the
              finished software is yours to keep.
            </p>
          </>

          {/* Desktop CTAs */}
          <div className={styles.heroCtas}>
            <a
              className={styles.heroCtaPrimary}
              href="https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20discuss%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
            >
              Discuss your project
            </a>
            <button type="button" onClick={raiseCurtain} className={styles.heroCtaSecondary}>
              Explore services
            </button>
          </div>

          </div>

          {/* Laptop and phone showing the product the headline is talking about */}
          <div className={styles.stage}>
            <HeroDemo active={SLIDES[slide].demo} step={step} load={ready ? [SLIDES[slide].demo, SLIDES[(slide + 1) % SLIDES.length].demo, SLIDES[from].demo] : []} />
            <div className={styles.picker} role="group" aria-label="Choose a product to preview">
              {SLIDES.map((s, i) => (
                <button key={s.label} type="button" aria-pressed={i === slide} onClick={() => { show(i); setPaused(true); }}>
                  {s.label}{s.rest && <span>{s.rest}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Glowing Golden Hem Line (Click or scroll to raise curtain) ── */}
        <div
          onClick={raiseCurtain}
          className={styles.curtainHemLine}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") raiseCurtain();
          }}
          aria-label="Raise curtain to view website"
          title="Click or scroll to view website"
        />
      </aside>
    </>
  );
}

export default HeroSection;
