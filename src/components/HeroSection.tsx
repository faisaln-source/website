"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import styles from "./HeroSection.module.css";

const ROTATING_PHRASES = [
  "from the billing counter to the kitchen.",
  "from the front desk to the dental chair.",
  "from first enquiry to final invoice.",
  "built in Kerala and handed over to you.",
];

export function HeroSection() {
  const pathname = usePathname();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isRaised, setIsRaised] = useState(false);
  const curtainRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);

  // Reveal text and background together once the hero image is decoded
  useEffect(() => {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    const img = new Image();
    img.src = light ? "/images/hero-bg-light.jpg" : "/images/hero-bg.jpg";
    const done = () => setReady(true);
    img.decode().then(done, done);
    const t = setTimeout(done, 1200);
    return () => clearTimeout(t);
  }, []);

  // Rotate tagline phrase
  useEffect(() => {
    const interval = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % ROTATING_PHRASES.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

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
    const id = window.location.hash.slice(1);
    if (!id) return;
    setIsRaised(true);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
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
                <span key={phraseIndex} className={styles.rotatingPhrase}>
                  {ROTATING_PHRASES[phraseIndex]}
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

          {/* Mobile CTA to explore (hidden on desktop, mobile-only) */}
          <div className={styles.heroExploreWrapper}>
            <button
              type="button"
              onClick={raiseCurtain}
              className={styles.heroExploreMobile}
              aria-label="Explore Services & Digital Solutions"
            >
              <span>Explore Services</span>
              <span className={styles.heroExploreArrow}>↓</span>
            </button>
          </div>
          </div>

          {/* What the software prints: a POS bill and a ClinicDesk OP slip (sample data) */}
          <div className={styles.heroVisual} aria-hidden="true">
            <div className={styles.receipt}>
              <p className={styles.rcHead}>Table 6 · Bill #10482</p>
              <p className={styles.rcMeta}>Dine-in · 12 Dec, 1:42 PM</p>
              <ul className={styles.rcLines}>
                <li><span>2 × Chicken Biryani</span><span>440</span></li>
                <li><span>4 × Porotta</span><span>80</span></li>
                <li><span>1 × Beef Fry</span><span>180</span></li>
                <li><span>2 × Fresh Lime Soda</span><span>120</span></li>
              </ul>
              <div className={styles.rcSum}>
                <span>Subtotal</span><span>820</span>
                <span>GST 5%</span><span>41</span>
              </div>
              <div className={styles.rcTotal}><span>Total</span><span>₹861</span></div>
              <p className={styles.rcFoot}>Paid by UPI</p>
            </div>
            <div className={styles.slip}>
              <div className={styles.slipHead}>
                <span>ClinicDesk · OP slip</span>
                <strong>OP 0987</strong>
              </div>
              <dl className={styles.slipBody}>
                <div><dt>Patient</dt><dd>Rahul M.</dd></div>
                <div><dt>Doctor</dt><dd>Dr. Nair</dd></div>
                <div><dt>Treatment</dt><dd>Root canal, tooth 26</dd></div>
                <div><dt>Next visit</dt><dd>15 Dec, 10:15 AM</dd></div>
              </dl>
              <div className={styles.slipFoot}>
                <span>Paid ₹2,500</span>
                <span>Balance ₹4,500</span>
              </div>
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
