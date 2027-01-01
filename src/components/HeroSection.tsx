"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./HeroSection.module.css";

// Each phrase comes with the screens it talks about. Sample data throughout.
const SLIDES = [
  { label: "Restaurant POS", rest: "", phrase: "from the counter to the kitchen.", screen: "app-pos", phone: "app-owner" },
  { label: "ClinicDesk", rest: "", phrase: "from the front desk to the dental chair.", screen: "app-clinic", phone: "app-chat" },
  { label: "Custom", rest: " software", phrase: "shaped around the way you work.", screen: "app-medical", phone: "app-school" },
  { label: "Websites", rest: "", phrase: "and the website that brings customers in.", screen: "demo-rental", phone: "demo-rental-phone" },
];

export function HeroSection() {
  const pathname = usePathname();
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isRaised, setIsRaised] = useState(false);
  const [target, setTarget] = useState<{ id: string } | null>(null);
  const curtainRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  // Reveal text and background together once the hero image is decoded
  useEffect(() => {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    const img = new window.Image();
    img.src = light ? "/images/hero-bg-light.jpg" : "/images/hero-bg.jpg";
    const done = () => setReady(true);
    img.decode().then(done, done);
    const t = setTimeout(done, 1200);
    return () => clearTimeout(t);
  }, []);

  // Rotate phrase and screens together, until the visitor picks one or leaves the hero
  useEffect(() => {
    if (paused || isRaised || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => setSlide((prev) => (prev + 1) % SLIDES.length), 5000);
    return () => clearInterval(interval);
  }, [paused, isRaised]);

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
      {/* ── TOP LAYER: FIXED HERO CURTAIN ── */}
      <aside
        ref={curtainRef}
        className={`${styles.curtainTopLayer} ${isRaised ? styles.curtainRaised : ""} ${ready ? styles.ready : ""}`}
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
            <div className={styles.devices} aria-hidden="true">
              <div>
                <div className={styles.lid}>
                  {SLIDES.map((s, i) => (
                    <Image key={s.screen} src={`/images/work/${s.screen}.webp`} alt="" fill sizes="(max-width: 1023px) 92vw, 900px" quality={90} priority={i === 0} data-on={i === slide || undefined} />
                  ))}
                </div>
                <div className={styles.base} />
              </div>
              <div className={styles.phone}>
                <div>
                  {SLIDES.map((s, i) => (
                    <Image key={s.phone} src={`/images/work/${s.phone}.webp`} alt="" fill sizes="220px" quality={90} priority={i === 0} data-on={i === slide || undefined} />
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.picker} role="group" aria-label="Choose a product to preview">
              {SLIDES.map((s, i) => (
                <button key={s.label} type="button" aria-pressed={i === slide} onClick={() => { setSlide(i); setPaused(true); }}>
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
