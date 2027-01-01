"use client";

import Image from "next/image";
import { Text, Column } from "@once-ui-system/core";
import styles from "./home.module.css";
import ContactWithGlobe from "@/components/ui/contact-with-globe";
import SwatchAccordion, { SwatchItem } from "@/components/ui/swatch-accordion";
import { HeroSection } from "@/components/HeroSection";
import { Showcase } from "@/components/Showcase";
import { googleReviewLink } from "@/resources";
import { RevealObserver } from "@/components/RevealObserver";

// ── Swatch Accordion Services Data ────────────────────────────────────────────
const SWATCH_SERVICES: SwatchItem[] = [
  {
    title: "Custom Software",
    description: "Software built around how your business already works. Recent builds: billing and expiry tracking for a medical store, and a school app for office, teachers and parents.",
    tags: ["Scoped with you", "Full source code", "Quoted per project"],
    color: "#B4532A",
    focus: 0,
    button: "Discuss your idea",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%20need%20custom%20software%20for%20my%20business!",
    newTab: true,
    image: { src: "/images/work/app-medical.webp", alt: "Medical store billing screen" },
  },
  {
    title: "POS and Billing Software",
    description: "Billing for shops and restaurants. The restaurant package links counter, kitchen, an owner dashboard and an online ordering website.",
    tags: ["Kitchen tickets", "Owner dashboard", "Restaurant package ₹20,000"],
    color: "#B4532A",
    focus: 50,
    button: "Get a Quote",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20POS%20and%20Billing%20Software!",
    newTab: true,
    image: {
      src: "/images/services/04-pos.jpg",
      alt: "POS and Billing Software with Offline Mode",
    },
  },
  {
    title: "ClinicDesk Software",
    description: "A Windows app for dental clinics: patient records, tooth charts, doctor schedules, consultations and billing. Works offline and installs in 3 working days.",
    tags: ["Works offline", "₹8,500/year or ₹15,000 lifetime"],
    color: "#B4532A",
    focus: 50,
    button: "Get a Quote",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20a%20quote%20for%20Dental%20Clinic%20Software!",
    newTab: true,
    image: { src: "/images/services/07-dental.jpg", alt: "Dental clinic appointment and tooth chart screen" },
  },
  {
    title: "Business Website",
    description: "Websites for clinics, rental shops, restaurants and local businesses, with your services, location and a WhatsApp button so customers can reach you.",
    tags: ["Up to 5 pages", "7–10 days", "From ₹7,000"],
    color: "#B4532A",
    focus: 50,
    button: "Get a Quote",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%20have%20a%20business%20website%20project!",
    newTab: true,
    image: {
      src: "/images/work/demo-clinic.webp",
      alt: "Sample clinic website design",
    },
  },
  {
    title: "Web Application",
    description: "Scalable full-stack SaaS MVPs, client portals, custom dashboards, and booking tools built with React, Next.js, and Supabase. Full source code handoff.",
    tags: ["Next.js and Supabase", "Auth and roles", "Custom APIs", "From ₹7,000"],
    color: "#B4532A",
    focus: 50,
    button: "Get a Quote",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20a%20Web%20Application!",
    newTab: true,
    image: {
      src: "/images/services/03-webapp.jpg",
      alt: "Custom Web Applications & SaaS Dashboards",
    },
  },
  {
    title: "Portfolio Website",
    description: "Fast, polished showcase websites for software engineers, designers, and creatives, with interactive project demos and GitHub tech badges.",
    tags: ["Interactive demos", "From ₹1,500"],
    color: "#B4532A",
    focus: 50,
    button: "Get a Quote",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20a%20Portfolio%20Website!",
    newTab: true,
    image: {
      src: "/images/services/02-portfolio.jpg",
      alt: "Personal and Developer Portfolio Showcases",
    },
  },
  {
    title: "ATS Resume",
    description: "Keyword-optimized resumes designed to pass employer ATS filters and impress recruiters. Includes a targeted cover letter and editable DOCX plus clean PDF files.",
    tags: ["ATS-tested", "24–48h delivery", "From ₹250"],
    color: "#B4532A",
    focus: 50,
    button: "Order ATS Resume",
    link: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20order%20an%20ATS%20resume!",
    newTab: true,
    image: {
      src: "/images/services/01-resume.jpg",
      alt: "ATS Resume and Executive Cover Letter Design",
    },
  },
];

const MARQUEE = ["Custom software", "Restaurant POS", "ClinicDesk dental software", "Clinic websites", "Rental shop websites", "Medical store billing", "School management", "ATS resumes"];

// Sample designs, not client sites
const WEBSITES = [
  { src: "/images/work/demo-rental.webp", name: "Rental shops", note: "Collections, how renting works, and fitting requests sent to your WhatsApp." },
  { src: "/images/work/demo-clinic.webp", name: "Clinics", note: "Treatments, doctors, opening hours and booking." },
  { src: "/images/work/demo-restaurant.webp", name: "Restaurants", note: "Today's menu, prices and online orders." },
];

// ── Page ──────────────────────────────────────────────────────────────────────
export default function HomeClient() {

  return (
    <Column fillWidth maxWidth="xl" gap="0" paddingY="0" horizontal="center" style={{ maxWidth: "min(1480px, 100%)" }}>

      {/* ── HERO CURTAIN SECTION ── */}
      <HeroSection />

      <RevealObserver />

      {/* ── STAGE / REVEALED WEBSITE CONTENT ── */}
      <div className={styles.stageContainer} id="services">

        {/* Moving strip of what we make */}
        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[0, 1].map((k) => (
              <span key={k}>
                {MARQUEE.map((m) => (
                  <span key={m} className={styles.marqueeItem}>{m}</span>
                ))}
              </span>
            ))}
          </div>
        </div>

        {/* ── 01 WHAT WE BUILD ── */}
        <section className={`${styles.band} ${styles.bandTint}`} aria-labelledby="build-title">
          <div className={styles.bandInner}>
            <header className={styles.bandHead} data-reveal>
              <span className={styles.bandNum}>01</span>
              <div>
                <p className={styles.bandEyebrow}>What we build</p>
                <h2 id="build-title" className={styles.bandTitle}>Seven services, priced up front</h2>
              </div>
              <a href="/services" className={styles.bandLink}>Compare prices</a>
            </header>
            <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <SwatchAccordion
                items={SWATCH_SERVICES}
                openItem={1}
                trigger="hover"
                scrim={true}
                radius="14px"
                textColor="#FFFFFF"
                buttonColor="#FFFFFF"
                buttonTextColor="#141414"
                className={styles.accordionContainer}
                style={{ width: "100%", height: "520px", minHeight: "480px" }}
              />
            </div>
          </div>
        </section>

        {/* ── 02 SELECTED WORK ── */}
        <section id="work" className={`${styles.band} ${styles.bandDeep}`} aria-labelledby="work-title">
          <div className={styles.bandInner}>
            <header className={styles.bandHead} data-reveal>
              <span className={styles.bandNum}>02</span>
              <div>
                <p className={styles.bandEyebrow}>Selected work</p>
                <h2 id="work-title" className={styles.bandTitle}>Software we have built</h2>
                <p className={styles.bandLead}>
                  ClinicDesk runs at Align Dental Clinic, with 3 more clinics on order. Our POS runs at
                  Ponnus Family Restaurant. Click around: the POS and clinic screens work, with sample data.
                </p>
              </div>
            </header>
            <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
              <Showcase />
            </div>
          </div>
        </section>

        {/* ── 03 WEBSITES ── */}
        <section id="websites" className={styles.band} aria-labelledby="sites-title">
          <div className={styles.bandInner}>
            <header className={styles.bandHead} data-reveal>
              <span className={styles.bandNum}>03</span>
              <div>
                <p className={styles.bandEyebrow}>Websites</p>
                <h2 id="sites-title" className={styles.bandTitle}>For clinics, rental shops and restaurants</h2>
                <p className={styles.bandLead}>Sample designs. Yours is built around your own photos, services and colours.</p>
              </div>
              <a href="/services/website-design" className={styles.bandLink}>Website prices</a>
            </header>
            <div className={styles.sites} data-reveal>
              {WEBSITES.map((s) => (
                <figure key={s.name}>
                  <Image src={s.src} width={1440} height={900} alt={`Sample website design: ${s.name.toLowerCase()}`} sizes="(max-width: 900px) 100vw, 740px" quality={90} />
                  <figcaption>
                    <strong>{s.name}</strong>
                    <p>{s.note}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── 04 WHY MAKEWISE ── */}
        <section className={`${styles.band} ${styles.bandTint}`} aria-labelledby="why-title">
          <div className={styles.bandInner}>
            <header className={styles.bandHead} data-reveal>
              <span className={styles.bandNum}>04</span>
              <div>
                <p className={styles.bandEyebrow}>The MakeWise advantage</p>
                <h2 id="why-title" className={styles.bandTitle}>Why clients choose MakeWise</h2>
              </div>
            </header>
            <ol className={styles.whyList}>
              {[
                ["You talk to the developer", "The person writing your code answers your messages. No account managers in between."],
                ["Price agreed before work starts", "Every service has a published starting price, and the scope is written down before we begin."],
                ["Most projects ship in 3 to 10 days", "Resumes take 24 to 48 hours. ClinicDesk installs in 3 working days."],
                ["The code is yours", "For websites and custom software you receive the source files, deploy settings and logins after the final payment."],
              ].map(([t, d], i) => (
                <li key={t} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                  <span className={styles.whyNum}>0{i + 1}</span>
                  <Text variant="heading-strong-m" as="h3">{t}</Text>
                  <Text variant="body-default-m" onBackground="neutral-weak">{d}</Text>
                </li>
              ))}
            </ol>
            {googleReviewLink && (
              <div className={styles.review}>
                <div>
                  <h3>Worked with us?</h3>
                  <p>Your Google review helps the next clinic or shop owner decide.</p>
                </div>
                <a href={googleReviewLink} target="_blank" rel="noopener noreferrer">Write a Google review</a>
              </div>
            )}
          </div>
        </section>

        {/* ── CONTACT WITH GLOBE ── */}
        <section
          id="contact"
          className={styles.contactWrap}
          style={{
            width: "100vw",
            marginLeft: "calc(50% - 50vw)",
            marginRight: "calc(50% - 50vw)",
          }}
        >
          <ContactWithGlobe />
        </section>
      </div>

    </Column>
  );
}

