export type Service = {
  id: string;
  /** Set when the service has its own page at /services/<slug>; the copy is in [slug]/page.tsx */
  slug?: string;
  cat: string;
  icon: string;
  title: string;
  price: string;
  timeline: string;
  tag: string;
  summary: string;
  deliverables: string[];
  cta: string;
  href: string;
};

export const services: Service[] = [
  {
    id: "custom",
    slug: "custom-software",
    cat: "software",
    icon: "code",
    title: "Custom Software",
    price: "Quoted after a requirement call",
    timeline: "Set in your written scope",
    tag: "Built around you",
    summary:
      "Software shaped around how your business already works. Recent builds: medical store billing with batch, expiry and GST tracking, and a school app for office, teachers and parents.",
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
  {
    id: "pos",
    slug: "restaurant-pos-software",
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
    slug: "dental-clinic-software",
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
    id: "business-website",
    slug: "website-design",
    cat: "websites",
    icon: "globe",
    title: "Business Website",
    price: "From ₹7,000",
    timeline: "7–10 working days",
    tag: "For clinics and shops",
    summary:
      "A professional website that presents your business and makes it easy for customers to call, WhatsApp or send an enquiry. We design sites for clinics, rental shops, restaurants and other local businesses.",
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
];
