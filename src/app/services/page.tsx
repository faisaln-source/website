import { Column } from "@once-ui-system/core/components/Column";
import { Heading } from "@once-ui-system/core/components/Heading";
import { Text } from "@once-ui-system/core/components/Text";
import { Card } from "@once-ui-system/core/components/Card";
import { Button } from "@once-ui-system/core/components/Button";
import { Schema } from "@once-ui-system/core/modules";
import { work, person, baseURL, about } from "@/resources";
import { pageMeta } from "@/utils/pageMeta";
import styles from "@/app/work/work.module.css";
import sv from "./services.module.css";
import { ServicesList } from "./ServicesList";
import { services } from "./data";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollTopOnMount } from "@/app/work/ScrollTopOnMount";
import { SendEmailButton } from "@/app/work/SendEmailButton";

export const metadata = pageMeta(work);


export default function ServicesPage() {
  return (
    <main className={styles.pageContainer}>
      <ScrollTopOnMount />
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/services"
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <RevealObserver />

      {/* Header band with brand artwork */}
      <section className={sv.hero} aria-labelledby="svc-title">
        <div className={sv.heroArt} aria-hidden="true" />
        <div className={sv.heroInner}>
          <div>
          <p className={sv.eyebrow} data-reveal>Services and pricing</p>
          <h1 id="svc-title" className={sv.heroTitle} data-reveal style={{ "--d": "80ms" } as React.CSSProperties}>
            Clear prices for everything we build
          </h1>
          <p className={sv.heroLead} data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
            Custom software, POS billing, ClinicDesk dental software, websites and resumes.
            Every service lists its price and timeline, and the scope is agreed in writing before work starts.
          </p>
          <dl className={sv.heroFacts} data-reveal style={{ "--d": "240ms" } as React.CSSProperties}>
            <div><dt>Services</dt><dd>7</dd></div>
            <div><dt>Prices start at</dt><dd>₹250</dd></div>
            <div><dt>Fastest delivery</dt><dd>24 hours</dd></div>
          </dl>
          </div>
          <div className={sv.heroVisual} aria-hidden="true" data-reveal style={{ "--d": "200ms" } as React.CSSProperties}>
            <div className={sv.sheetBack}>
              <span>Restaurant POS and Websites Quotation</span>
              <strong>₹20,000</strong>
            </div>
            <div className={sv.sheet}>
              <div className={sv.sheetHead}>
                <span>MakeWise · Clinic software</span>
                <span>MW-CLINIC-001</span>
              </div>
              <p className={sv.sheetTitle}>ClinicDesk Software Quotation</p>
              <ul className={sv.sheetLines}>
                <li><span>Patient records and dental chart</span><i /></li>
                <li><span>Appointments and doctor roster</span><i /></li>
                <li><span>Consultations and follow-ups</span><i /></li>
                <li><span>Billing and reports</span><i /></li>
                <li><span>Installation and handover</span><i /></li>
              </ul>
              <div className={sv.sheetTotal}>
                <span>Software and setup fee</span>
                <strong>₹8,500</strong>
              </div>
              <div className={sv.sheetTerms}>
                <span>Delivery <b>3 working days</b></span>
                <span>Advance <b>₹3,000</b></span>
                <span>At handover <b>₹5,500</b></span>
              </div>
              <div className={sv.sheetSign}><span /> Client signature</div>
            </div>
          </div>
        </div>
      </section>

      <ServicesList services={services} />

      {/* Bottom CTA */}
      <Card
        className={styles.bottomCtaCard}
        padding="40"
        radius="l"
        border="brand-alpha-medium"
        background="brand-alpha-weak"
        fillWidth
      >
        <Column gap="16" horizontal="center" align="center" fillWidth>
          <Heading as="h2" variant="display-strong-xs" wrap="balance" align="center">
            Not sure which service you need?
          </Heading>
          <Text
            variant="body-default-l"
            onBackground="neutral-weak"
            align="center"
            style={{ maxWidth: "480px" }}
          >
            Message MakeWise on WhatsApp and describe your project. You will get a
            recommendation and a free quote.
          </Text>
          <Button
            id="services-bottom-cta"
            href="https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27m%20not%20sure%20which%20service%20I%20need%20-%20can%20you%20help?"
            variant="primary"
            size="l"
            arrowIcon
          >
            Chat on WhatsApp
          </Button>
          <Text variant="label-default-xs" onBackground="neutral-weak">
            +91 70120 80365 · makewisedigitalsolution@gmail.com
          </Text>
        </Column>
      </Card>
    </main>
  );
}
