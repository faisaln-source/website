import {
  Column,
  Heading,
  Text,
  Row,
  Card,
  Icon,
  Button,
  Line,
  RevealFx,
  Meta,
  Schema,
} from "@once-ui-system/core";
import { work, person, baseURL, about } from "@/resources";
import styles from "@/app/work/work.module.css";
import sv from "./services.module.css";
import { ServicesList } from "./ServicesList";
import { RevealObserver } from "@/components/RevealObserver";
import { ScrollTopOnMount } from "@/app/work/ScrollTopOnMount";
import { SendEmailButton } from "@/app/work/SendEmailButton";

export async function generateMetadata() {
  return Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    path: "/services",
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
  });
}

export type Service = (typeof services)[number];

const services = [
  {
    id: "resume",
    cat: "careers",
    icon: "document",
    title: "ATS Resume",
    price: "₹250–₹999",
    timeline: "24–48 hours",
    tag: "Most popular",
    summary:
      "Professionally formatted, keyword-optimized resumes designed to pass ATS scanners and impress recruiters.",
    deliverables: [
      "ATS keyword optimization for your target role",
      "Clean, editable Word and PDF files",
      "Industry-tailored layout and content",
      "One free revision round",
      "Fast-track delivery available (extra fee)",
      "Targeted cover letter included",
    ],
    cta: "Order on WhatsApp",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20order%20an%20ATS%20resume!",
  },
  {
    id: "portfolio",
    cat: "websites",
    icon: "person",
    title: "Portfolio Website",
    price: "₹1,500–₹4,999",
    timeline: "3–5 days",
    tag: "For creatives",
    summary:
      "Polished, mobile-first personal sites that showcase your work and help recruiters find you.",
    deliverables: [
      "Fully responsive custom design",
      "Smooth animations and interactions",
      "Deployed on Vercel or Netlify",
      "Custom domain setup included",
      "Full source code handoff",
    ],
    cta: "Get a Quote",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20a%20Portfolio%20Website!",
  },
  {
    id: "business-website",
    cat: "websites",
    icon: "globe",
    title: "Business Website",
    price: "From ₹7,000",
    timeline: "7–10 working days",
    tag: "Best value",
    summary:
      "A professional website that presents your business and makes it easy for customers to call, WhatsApp or send an enquiry. Clinic and restaurant sites follow the same package.",
    deliverables: [
      "Up to 5 pages in your brand colours",
      "Contact form and WhatsApp button",
      "Page titles, meta tags and sitemap",
      "Works on mobile, tablet and desktop",
      "2 revision rounds and 30 days of bug fixes",
      "₹3,000 advance, balance at launch",
    ],
    cta: "Get a Quote",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20a%20Business%20Website!",
  },
  {
    id: "webapp",
    cat: "software",
    icon: "code",
    title: "Web Application",
    price: "From ₹7,000",
    timeline: "From 1 week",
    tag: "Custom build",
    summary:
      "Booking systems, client portals, dashboards and admin panels that run in the browser. Example: a salon booking, staff schedule and billing app for one location, ₹8,000, delivered in about a week.",
    deliverables: [
      "React / Next.js frontend",
      "Node.js and Supabase backend",
      "Custom dashboard or admin panel",
      "Authentication and role management",
      "Full source code handoff",
    ],
    cta: "Get a Quote",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20a%20Web%20Application!",
  },
  {
    id: "pos",
    cat: "software",
    icon: "grid",
    title: "POS and Billing Software",
    price: "From ₹8,000 · Restaurant package ₹20,000",
    timeline: "Set in your written scope",
    tag: "In use at Ponnus Family Restaurant",
    summary:
      "Billing for shops and restaurants. The restaurant package connects the counter, the kitchen, an owner dashboard and a customer ordering website for one fee.",
    deliverables: [
      "Table and takeaway orders with kitchen tickets",
      "Split bills, receipts, cash, card and UPI",
      "Menu, recipe, stock and staff PIN management",
      "Owner web app for sales and outstanding bills",
      "Customer menu and ordering website",
      "Setup on your counter device and printer",
    ],
    cta: "Get a Quote",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20to%20get%20a%20quote%20for%20POS%20and%20Billing%20Software!",
  },
  {
    id: "dental",
    cat: "software",
    icon: "calendar",
    title: "ClinicDesk Dental Software",
    price: "₹8,500/year · ₹15,000 lifetime",
    timeline: "Installed in 3 working days",
    tag: "In use at Align Dental Clinic",
    summary:
      "A Windows desktop app that runs your dental clinic from one PC: patient records, FDI tooth charts, appointments, consultations and billing. Works offline, with encrypted records and backups.",
    deliverables: [
      "Patient records with OP numbers and history",
      "Tooth charts linked to treatment plans",
      "Doctor schedules by day, week and month",
      "Full and part payments, unpaid balances",
      "PDF, image and DICOM attachments",
      "WhatsApp confirmations and printable OP slips",
    ],
    cta: "Get a Quote",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%27d%20like%20a%20quote%20for%20ClinicDesk%20dental%20software!",
  },
  {
    id: "custom",
    cat: "software",
    icon: "code",
    title: "Custom Software",
    price: "Quoted after a requirement call",
    timeline: "Set in your written scope",
    tag: "Built around you",
    summary:
      "Internal tools shaped around how your team already works: inventory, rosters, order tracking, reporting.",
    deliverables: [
      "Requirement call and written scope",
      "Web or desktop, online or offline",
      "Staff logins and permissions",
      "Training for your team",
      "Full source code handoff",
    ],
    cta: "Discuss your idea",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%20need%20custom%20software%20for%20my%20business!",
  },
];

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
            Resumes, websites, web apps, POS billing, ClinicDesk dental software and custom tools.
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
          <Heading variant="display-strong-xs" wrap="balance" align="center">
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
