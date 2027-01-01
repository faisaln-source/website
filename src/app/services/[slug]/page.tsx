import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScrollTopOnMount } from "@/app/work/ScrollTopOnMount";
import styles from "@/app/work/work.module.css";
import { baseURL } from "@/resources";
import { JsonLd, business } from "@/utils/JsonLd";
import { pageMeta } from "@/utils/pageMeta";
import { services } from "../data";
import sv from "../services.module.css";

type Detail = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  image: { src: string; width: number; height: number; alt: string; caption: string };
  sections: { title: string; body: string }[];
  questions: { q: string; a: string }[];
  /** Prices in rupees for search engines; must match `price` in data.ts */
  offers: { name: string; price: number; from?: boolean }[];
};

const DETAILS: Record<string, Detail> = {
  "restaurant-pos-software": {
    title: "Restaurant POS Software in Kerala, ₹20,000 | MakeWise",
    description:
      "Restaurant billing software with kitchen tickets, split bills, UPI, an owner web app and an online ordering website. ₹20,000 package, made in Kerala.",
    h1: "Restaurant POS software for Kerala restaurants",
    lead: "One system for the counter, the kitchen and the owner. Staff take table and takeaway orders, the kitchen gets a printed ticket, and the bill is settled in cash, card or UPI.",
    image: { src: "/images/work/app-pos.webp", width: 2880, height: 1800, alt: "Restaurant POS screen with tables, menu items and a bill with GST", caption: "Counter screen with sample data" },
    sections: [
      { title: "At the counter", body: "Open a table or a takeaway order, add dishes from your own menu and send the order to the kitchen. At the end, split the bill between guests, take cash, card or UPI, and print the receipt." },
      { title: "In the kitchen", body: "Every order prints as a kitchen ticket, so nobody has to carry a handwritten note across the floor. Recipes and stock are kept in the same system as the menu." },
      { title: "For the owner", body: "A web app shows the day's sales and the bills that are still unpaid, from your phone. Staff sign in with their own PIN." },
      { title: "For your guests", body: "The package includes a menu website where customers can see what you serve and place an order." },
    ],
    questions: [
      { q: "How much does a restaurant POS cost?", a: "The restaurant package is ₹20,000. It covers the counter billing, kitchen tickets, owner web app and ordering website. Simpler billing software for a shop starts at ₹8,000. You get the price in writing before work starts." },
      { q: "Will it work with my printer?", a: "Setup on your counter device and printer is part of the package. Send us the printer model on WhatsApp and we will check it before you order." },
      { q: "Can I see it working first?", a: "Yes. Ask for a live demo on WhatsApp. The software is in use at Ponnus Family Restaurant." },
    ],
    offers: [{ name: "Restaurant package", price: 20000 }, { name: "Shop billing software", price: 8000, from: true }],
  },
  "dental-clinic-software": {
    title: "Dental Clinic Software in Kerala, ₹8,500/year | MakeWise",
    description:
      "ClinicDesk runs a dental clinic from one Windows PC: patient records, tooth charts, appointments and billing. Works offline. ₹8,500 a year or ₹15,000 once.",
    h1: "Dental clinic software that works without internet",
    lead: "ClinicDesk is a Windows app for dental clinics. Patient records, tooth charts, appointments, consultations and billing stay on your own PC, encrypted and backed up.",
    image: { src: "/images/work/app-clinic.webp", width: 2880, height: 1800, alt: "ClinicDesk appointment calendar for three doctors with a dental chart and treatment plan", caption: "ClinicDesk design preview with sample data" },
    sections: [
      { title: "Patients", body: "Each patient gets an OP number and a history you can open in seconds. X-rays, photos and reports are attached to the record as PDF, image or DICOM files." },
      { title: "Tooth charts", body: "Charts use the FDI numbering dentists already know. Mark a tooth, link it to a treatment plan and see what is done and what is left." },
      { title: "Appointments", body: "See every doctor's schedule by day, week or month and avoid double bookings. Send confirmations on WhatsApp and print OP slips at the desk." },
      { title: "Billing", body: "Take full or part payments and see which patients still have a balance." },
    ],
    questions: [
      { q: "What does ClinicDesk cost?", a: "₹8,500 a year, or ₹15,000 once for a lifetime licence." },
      { q: "Does it need an internet connection?", a: "No. Records are stored on the clinic PC, so you can keep working when the connection is down. Sending WhatsApp messages needs internet." },
      { q: "How soon can we start?", a: "ClinicDesk is installed within 3 working days. It is in use at Align Dental Clinic, and you can ask for a live demo on WhatsApp." },
    ],
    offers: [{ name: "Yearly licence", price: 8500 }, { name: "Lifetime licence", price: 15000 }],
  },
  "custom-software": {
    title: "Custom Software Development in Kerala | MakeWise",
    description:
      "Custom software for shops, clinics and schools in Kerala: billing, stock, records and staff logins. Written scope and price first, source code handed over.",
    h1: "Custom software for your business, built in Kerala",
    lead: "When ready-made software does not fit, we build one that follows the way you already work. You explain it once, to the developer who will write it.",
    image: { src: "/images/work/app-medical.webp", width: 2732, height: 1708, alt: "Medical store billing software with batch, expiry, GST and prescription fields", caption: "Medical store billing with sample data" },
    sections: [
      { title: "Medical store billing", body: "A recent build. It tracks every batch and expiry date, prints GST bills and asks for the patient and doctor details when a Schedule H medicine is sold. Owner and staff have separate logins." },
      { title: "School app", body: "Another recent build. The office handles fees and payroll, teachers see their classes, and parents check attendance on their phone." },
      { title: "How a project runs", body: "It starts with a requirement call. We write down the scope and the price, you approve it, and only then does the work begin. At the end we train your team." },
      { title: "Web or desktop", body: "Your software can run in the browser or on one PC, online or offline. We recommend one after we know where and how your staff will use it." },
    ],
    questions: [
      { q: "How much does custom software cost?", a: "It depends on what you need, so we quote after a requirement call. The price is in writing before any work starts. A web application starts at ₹7,000." },
      { q: "Who owns the source code?", a: "You do. The source code is handed over after the final payment, unless your quote says otherwise." },
      { q: "What if I need something extra later?", a: "Work outside the agreed scope is quoted separately before it begins, so the bill never grows without your approval." },
    ],
    offers: [],
  },
  "website-design": {
    title: "Website Design in Kerala from ₹7,000 | MakeWise",
    description:
      "Business websites for clinics, rental shops and restaurants in Kerala. Up to 5 pages, WhatsApp button, mobile friendly, ready in 7 to 10 working days.",
    h1: "Website design for clinics, shops and restaurants in Kerala",
    lead: "A website that shows what you offer and makes it easy to call, message on WhatsApp or send an enquiry. From ₹7,000, ready in 7 to 10 working days.",
    image: { src: "/images/work/demo-rental.webp", width: 2880, height: 1800, alt: "Sample website design for a wedding wear rental shop", caption: "Sample design for a rental shop" },
    sections: [
      { title: "Clinics", body: "Treatments, doctors, opening hours and a booking button, so a patient can decide and contact you from one page." },
      { title: "Rental shops", body: "Your collection in photos, how renting works, and fitting requests sent straight to your WhatsApp." },
      { title: "Restaurants", body: "Today's menu, prices and online orders. If you also need billing at the counter, the restaurant POS package includes an ordering website." },
      { title: "Ready for Google", body: "Every site comes with page titles, descriptions and a sitemap, which help Google read it. Nobody can promise a position in the results, and we do not." },
    ],
    questions: [
      { q: "How much does a business website cost?", a: "From ₹7,000 for up to 5 pages in your brand colours. You pay ₹3,000 in advance and the balance at launch." },
      { q: "How long does it take?", a: "7 to 10 working days." },
      { q: "Can I ask for changes?", a: "Yes. Two revision rounds are included, and we fix bugs free for 30 days after launch." },
    ],
    offers: [{ name: "Business website, up to 5 pages", price: 7000, from: true }],
  },
};

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(DETAILS).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, description } = DETAILS[slug];
  return pageMeta({ title, description, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const svc = services.find((s) => s.slug === slug);
  const d = DETAILS[slug];
  if (!svc || !d) notFound();
  const url = `${baseURL}/services/${slug}`;

  return (
    <div className={styles.pageContainer}>
      <ScrollTopOnMount />
      <JsonLd
        data={{
          "@type": "Service",
          name: svc.title,
          description: d.description,
          url,
          image: `${baseURL}${d.image.src}`,
          provider: business,
          areaServed: business.areaServed,
          ...(d.offers.length && {
            offers: d.offers.map((o) => ({
              "@type": "Offer",
              name: o.name,
              url,
              ...(o.from
                ? { priceSpecification: { "@type": "PriceSpecification", minPrice: o.price, priceCurrency: "INR" } }
                : { price: o.price, priceCurrency: "INR" }),
            })),
          }),
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: baseURL },
            { "@type": "ListItem", position: 2, name: "Services", item: `${baseURL}/services` },
            { "@type": "ListItem", position: 3, name: svc.title, item: url },
          ],
        }}
      />

      <section className={sv.hero}>
        <div className={sv.heroArt} aria-hidden="true" />
        <div className={sv.heroInner}>
          <div>
            <nav className={sv.crumbs} aria-label="Breadcrumb">
              <Link href="/services">Services</Link> / <span aria-current="page">{svc.title}</span>
            </nav>
            <h1 className={`${sv.heroTitle} ${sv.detailTitle}`}>{d.h1}</h1>
            <p className={sv.heroLead} style={{ marginBottom: 20 }}>{d.lead}</p>
            <p className={sv.detailPrice}><strong>{svc.price}</strong> · Timeline: {svc.timeline.charAt(0).toLowerCase() + svc.timeline.slice(1)}</p>
            <div className={sv.detailActions}>
              <a className={sv.cta} href={svc.href} target="_blank" rel="noopener noreferrer">{svc.cta} on WhatsApp</a>
              <Link className={sv.more} href="/services">Compare all prices</Link>
            </div>
          </div>
          <figure className={sv.shot}>
            <Image src={d.image.src} width={d.image.width} height={d.image.height} alt={d.image.alt} sizes="(max-width: 900px) 100vw, 560px" quality={90} priority />
            <figcaption>{d.image.caption}</figcaption>
          </figure>
        </div>
      </section>

      <div>
        <section className={sv.split}>
          <h2>What it covers</h2>
          <div className={sv.stack}>
            {d.sections.map((s) => <div key={s.title}><h3>{s.title}</h3><p>{s.body}</p></div>)}
          </div>
        </section>
        <section className={sv.split}>
          <h2>What you get</h2>
          <ul className={sv.list}>{svc.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>
        <section className={sv.split}>
          <h2>Common questions</h2>
          <div className={sv.stack}>
            {d.questions.map((x) => <div key={x.q}><h3>{x.q}</h3><p>{x.a}</p></div>)}
          </div>
        </section>
        <section className={sv.split}>
          <h2>Other services</h2>
          <ul className={sv.others}>
            {services.filter((s) => s.slug && s.slug !== slug).map((s) => (
              <li key={s.id}><Link href={`/services/${s.slug}`}>{s.title} <span>{s.price}</span></Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
