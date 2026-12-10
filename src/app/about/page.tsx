import React from "react";
import Link from "next/link";
import {
  Icon,
  Meta,
  Schema,
  RevealFx,
} from "@once-ui-system/core";
import { baseURL, about, person } from "@/resources";
import ProfileLanyard from "@/components/about/ProfileLanyard";
import styles from "./About.module.css";

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

const STATS = [
  {
    number: "3–10 days",
    label: "Typical delivery",
    subtext: "Most sites ship in 3–10 days; resumes in 24–48 hours.",
  },
  {
    number: "100%",
    label: "Code you own",
    subtext: "Full GitHub repo, deploy configs, and credentials handed over.",
  },
  {
    number: "₹250",
    label: "Prices start at",
    subtext: "Published starting prices with no hidden fees.",
  },
  {
    number: "Zero",
    label: "Middlemen",
    subtext: "You work directly with the engineer writing your code.",
  },
];


const TECH_CATEGORIES = [
  {
    title: "On screen",
    desc: "What your customers see. Pages that load quickly on mobile data and work on every screen size.",
    chips: [
      { name: "React 19", icon: "react" as const },
      { name: "Next.js 16", icon: "nextjs" as const },
      { name: "TypeScript", icon: "typescript" as const },
      { name: "Vanilla CSS", icon: "code" as const },
      { name: "Figma UI/UX", icon: "figma" as const },
    ],
  },
  {
    title: "Behind the scenes",
    desc: "Where your records live. Databases with backups, secure logins, and hosting that grows as you do.",
    chips: [
      { name: "Node.js", icon: "node" as const },
      { name: "Supabase", icon: "supabase" as const },
      { name: "PostgreSQL", icon: "code" as const },
      { name: "Serverless APIs", icon: "rocket" as const },
      { name: "JavaScript", icon: "javascript" as const },
    ],
  },
];

export default function About() {
  const whatsappLink =
    about.calendar.link ||
    "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20discuss%20a%20project.";
  const emailLink = "mailto:makewisedigitalsolution@gmail.com";

  return (
    <main className={styles.pageContainer}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />


      <div className={styles.contentWrapper}>
        {/* ── 1. HERO HEADER WITH MAKEWISE PROFILE CARD ── */}
        <section className={styles.heroSection} aria-label="About MakeWise">
          <div className={styles.heroContentLeft}>
            <RevealFx translateY="8" delay={100}>
              <span className={styles.sectionEyebrow} style={{ marginBottom: "1rem", display: "inline-block" }}>
                Direct-to-developer digital studio
              </span>
            </RevealFx>

            <RevealFx translateY="12" delay={150}>
              <h1 className={styles.mainHeading}>
                Building high-impact digital products{" "}
                <span className={styles.gradientText}>without agency bloat.</span>
              </h1>
            </RevealFx>

            <RevealFx translateY="12" delay={300}>
              <p className={styles.leadSubtitle}>
                MakeWise was founded to solve a common client frustration: inflated
                invoices, endless delays, and non-technical middle managers. Here, you
                work directly with the builder, with no account managers, no markup,
                and no mystery.
              </p>
            </RevealFx>

            <RevealFx translateY="16" delay={400} fillWidth>
              <div className={styles.heroActions}>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnPrimary}
                  aria-label="Chat on WhatsApp"
                >
                  <Icon name="whatsapp" size="s" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={emailLink}
                  className={styles.btnSecondary}
                  aria-label="Email us"
                >
                  <Icon name="email" size="s" />
                  <span>Email us</span>
                </a>
              </div>
            </RevealFx>
          </div>

          {/* Right Column: MakeWise Studio 3D Interactive Lanyard Profile Card */}
          <RevealFx translateY="16" delay={250}>
            <div className={styles.lanyardCardWrapper}>
              <ProfileLanyard />
            </div>
          </RevealFx>
        </section>

        {/* ── 2. FACTS ── */}
        <dl className={styles.facts}>
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.number}</dd>
            </div>
          ))}
        </dl>

        {/* ── 3. HOW A PROJECT RUNS ── */}
        <section aria-labelledby="process-title" className={styles.split}>
          <div>
            <span className={styles.sectionEyebrow}>How a project runs</span>
            <h2 id="process-title" className={styles.sectionTitle} style={{ textAlign: "left" }}>
              From first message to handover
            </h2>
          </div>
          <ol className={styles.process}>
            {[
              ["Day 0", "You message on WhatsApp", "Describe what you need. You get questions back, not a sales pitch."],
              ["Day 1", "Written scope and price", "Pages, features, timeline and cost in one document. Work starts only after you agree."],
              ["Build", "Progress you can see", "A live preview link updates as the work moves. Feedback goes straight to the developer."],
              ["Launch", "Handover", "Source code, logins and deploy settings are transferred to you, with a short walkthrough."],
            ].map(([when, t, d]) => (
              <li key={t}>
                <span className={styles.when}>{when}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── 4. AGENCY VS MAKEWISE ── */}
        <section aria-labelledby="compare-title" className={styles.split}>
          <div>
            <span className={styles.sectionEyebrow}>The difference</span>
            <h2 id="compare-title" className={styles.sectionTitle} style={{ textAlign: "left" }}>
              Why clients skip the agency
            </h2>
          </div>
          <table className={styles.compare}>
            <thead>
              <tr><th scope="col"></th><th scope="col">Typical agency</th><th scope="col">MakeWise</th></tr>
            </thead>
            <tbody>
              {[
                ["Who you talk to", "Account manager", "The developer"],
                ["Pricing", "Hourly, unclear", "Fixed, agreed up front"],
                ["Delivery", "Weeks to months", "3 to 10 days for most sites"],
                ["Source code", "Often kept by agency", "Handed over to you"],
              ].map(([k, a2, m]) => (
                <tr key={k}><th scope="row">{k}</th><td>{a2}</td><td>{m}</td></tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ── 5. TECH STACK & ARCHITECTURE ── */}
        <section aria-label="Architecture">
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Architecture</span>
            <h2 className={styles.sectionTitle}>
              What your software is built with
            </h2>
            <p className={styles.sectionSubtitle}>
              The same tools large companies use, chosen so your site loads fast on a phone, your
              data stays safe, and any developer can pick up the code later.
            </p>
          </div>

          <div style={{ marginTop: "2rem" }}>
            <RevealFx translateY="16" delay={200}>
              <div className={styles.techGrid}>
                {TECH_CATEGORIES.map((category, idx) => (
                  <div key={idx} className={styles.techCard}>
                    <h3 className={styles.techCategoryTitle}>{category.title}</h3>
                    <p className={styles.techCategoryDesc}>{category.desc}</p>
                    <div className={styles.techChipsWrap}>
                      {category.chips.map((chip, chipIdx) => (
                        <div key={chipIdx} className={styles.techChip}>
                          <Icon name={chip.icon} size="xs" onBackground="brand-weak" />
                          <span>{chip.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </RevealFx>
          </div>
        </section>

        {/* ── 6. CLOSING CALL TO ACTION ── */}
        <RevealFx translateY="16" delay={200}>
          <section className={styles.ctaBanner} aria-label="Closing call to action">
            <h2 className={styles.ctaHeading}>
              Have a project in mind?
            </h2>
            <p className={styles.ctaSubtext}>
              Skip the agency meetings and sales decks. Send a message on WhatsApp to
              discuss your requirements and get an honest estimate.
            </p>

            <div className={styles.ctaButtons}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
                aria-label="Start a conversation"
              >
                <Icon name="whatsapp" size="s" />
                <span>Start a conversation</span>
              </a>

              <Link href="/services" className={styles.btnSecondary}>
                <Icon name="grid" size="s" />
                <span>View services and pricing</span>
              </Link>
            </div>
          </section>
        </RevealFx>
      </div>
    </main>
  );
}
