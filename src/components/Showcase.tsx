"use client";

import Image from "next/image";
import { useState } from "react";
import s from "./Showcase.module.css";

const MENU = [
  { name: "Chicken Biryani", price: 220 },
  { name: "Porotta", price: 20 },
  { name: "Beef Fry", price: 180 },
  { name: "Fish Curry Meals", price: 160 },
  { name: "Fresh Lime Soda", price: 60 },
  { name: "Falooda", price: 120 },
];

const STATUSES = ["Booked", "Waiting", "In consult", "Paid"] as const;
type Status = (typeof STATUSES)[number];

const APPTS: { time: string; name: string; proc: string; doc: string; status: Status }[] = [
  { time: "09:30", name: "Anjali R.", proc: "Scaling · OP 1042", doc: "Dr. Nair", status: "Paid" },
  { time: "10:15", name: "Rahul M.", proc: "Root canal 26 · OP 0987", doc: "Dr. Nair", status: "In consult" },
  { time: "11:00", name: "Fathima K.", proc: "Consultation · New OP", doc: "Dr. Joseph", status: "Waiting" },
  { time: "11:45", name: "Vivek S.", proc: "Crown 36 · OP 0761", doc: "Dr. Joseph", status: "Booked" },
];

// FDI upper arch, patient's right to left
const UPPER = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const WA = (what: string) =>
  `https://wa.me/917012080365?text=${encodeURIComponent(`Hi MakeWise, I'd like a demo of your ${what}.`)}`;

function PosDemo() {
  const [cart, setCart] = useState<Record<string, number>>({ "Chicken Biryani": 2, Porotta: 4 });
  const [pay, setPay] = useState("UPI");
  const [kot, setKot] = useState<"idle" | "sent">("idle");
  const [last, setLast] = useState<string | null>(null);

  const add = (name: string) => {
    setCart((c) => ({ ...c, [name]: (c[name] ?? 0) + 1 }));
    setLast(name);
    setKot("idle");
  };
  const dec = (name: string) =>
    setCart((c) => {
      const n = { ...c };
      if (n[name] > 1) n[name] -= 1;
      else delete n[name];
      return n;
    });

  const lines = MENU.filter((m) => cart[m.name]);
  const sub = lines.reduce((a, m) => a + m.price * cart[m.name], 0);
  const gst = Math.round(sub * 0.05);

  return (
    <div className={s.screen}>
      <div className={s.bar}>
        <strong>Table 6</strong>
        <span>Bill #10482</span>
        <span className={s.barRight} data-ok={kot === "sent" || undefined}>
          {kot === "sent" ? "KOT printed in kitchen" : `${lines.length} items, not sent`}
        </span>
      </div>
      <div className={s.posGrid}>
        <div className={s.menu} role="group" aria-label="Menu, tap to add">
          {MENU.map((m) => (
            <button key={m.name} type="button" className={s.dish} onClick={() => add(m.name)}>
              <span>{m.name}</span>
              <small>{inr(m.price)}</small>
            </button>
          ))}
        </div>
        <div className={s.bill}>
          {lines.length === 0 ? (
            <p className={s.empty}>Tap a dish to start the bill</p>
          ) : (
            <ul className={s.lines}>
              {lines.map((m) => (
                <li key={m.name} data-flash={last === m.name || undefined}>
                  <span>{m.name}</span>
                  <span className={s.qty}>
                    <button type="button" onClick={() => dec(m.name)} aria-label={`Remove one ${m.name}`}>−</button>
                    {cart[m.name]}
                    <button type="button" onClick={() => add(m.name)} aria-label={`Add one ${m.name}`}>+</button>
                  </span>
                  <span>{inr(m.price * cart[m.name])}</span>
                </li>
              ))}
            </ul>
          )}
          <div className={s.totals}>
            <span>Subtotal</span><span>{inr(sub)}</span>
            <span>GST 5%</span><span>{inr(gst)}</span>
            <strong>Total</strong><strong>{inr(sub + gst)}</strong>
          </div>
          <div className={s.payRow}>
            {["Cash", "UPI", "Card"].map((p) => (
              <button key={p} type="button" aria-pressed={pay === p} onClick={() => setPay(p)}>{p}</button>
            ))}
          </div>
          <button type="button" className={s.kot} disabled={lines.length === 0} onClick={() => setKot("sent")}>
            {kot === "sent" ? "Sent to kitchen" : "Send KOT"}
          </button>
        </div>
      </div>
    </div>
  );
}

function ClinicDemo() {
  const [appts, setAppts] = useState(APPTS);
  const [teeth, setTeeth] = useState<Record<number, "rct" | "fill">>({ 26: "rct", 14: "fill" });

  const advance = (i: number) =>
    setAppts((a) =>
      a.map((x, j) =>
        j === i ? { ...x, status: STATUSES[(STATUSES.indexOf(x.status) + 1) % STATUSES.length] } : x,
      ),
    );
  const cycle = (t: number) =>
    setTeeth((m) => {
      const n = { ...m };
      if (!n[t]) n[t] = "fill";
      else if (n[t] === "fill") n[t] = "rct";
      else delete n[t];
      return n;
    });

  return (
    <div className={s.clinicWrap}>
      <figure className={s.real}>
        <Image
          src="/images/clinicdesk-screen.jpg"
          alt="ClinicDesk dashboard with patient count, appointment calendar and today's schedule"
          width={1348}
          height={752}
          unoptimized
        />
        <figcaption>ClinicDesk dashboard</figcaption>
      </figure>
      <div className={s.screen}>
        <div className={s.bar}>
          <strong>Today</strong>
          <span>Click a patient to move them along</span>
        </div>
        <div className={s.clinicBody}>
          <ul className={s.appts}>
            {appts.map((a, i) => (
              <li key={a.time}>
                <button type="button" onClick={() => advance(i)}>
                  <span className={s.time}>{a.time}</span>
                  <span>
                    <strong>{a.name}</strong>
                    <small>{a.proc} · {a.doc}</small>
                  </span>
                  <span className={s.status} data-s={a.status}>{a.status}</span>
                </button>
              </li>
            ))}
          </ul>
          <div className={s.chart}>
            <small>Rahul M. · upper teeth (FDI), click to chart</small>
            <div className={s.teeth}>
              {UPPER.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-t={teeth[t]}
                  onClick={() => cycle(t)}
                  aria-label={`Tooth ${t}${teeth[t] ? `, ${teeth[t] === "rct" ? "root canal" : "filled"}` : ""}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <small className={s.legend}>
              <i data-t="fill" /> Filled <i data-t="rct" /> Root canal
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

const TABS = [
  {
    id: "pos",
    label: "Restaurant POS",
    client: "In use at Ponnus Family Restaurant",
    title: "From the table to the kitchen to the bill",
    body: "Staff open a table or takeaway order, the kitchen gets a printed ticket, and checkout handles split bills and cash, card or UPI. Owners see sales and unpaid bills from their phone, and guests can order from your menu website.",
    facts: ["POS, owner web app and ordering website", "Kitchen tickets and split bills", "Restaurant package ₹20,000"],
    demo: "restaurant POS",
    page: "/services/restaurant-pos-software",
  },
  {
    id: "clinic",
    label: "ClinicDesk",
    client: "In use at Align Dental Clinic · 3 more clinics on order",
    title: "From registration to follow-up on one PC",
    body: "Register patients with OP numbers, chart treatment tooth by tooth, book doctors without double bookings, and take full or part payments at checkout. Records stay encrypted on the clinic PC and work without internet.",
    facts: ["FDI tooth charts and treatment plans", "WhatsApp confirmations and OP slips", "₹8,500/year or ₹15,000 lifetime"],
    demo: "ClinicDesk dental software",
    page: "/services/dental-clinic-software",
  },
  {
    id: "custom",
    label: "Custom software",
    client: "Recent builds: medical store billing, school management",
    title: "When no ready-made product fits, we build yours",
    body: "The medical store software tracks every batch and expiry date, prints GST bills and asks for the prescription details a Schedule H sale needs. The school app gives the office fees and payroll, teachers their classes, and parents attendance on their phone.",
    facts: ["Runs on one PC or in the browser", "Separate logins for owner and staff", "Quoted after a requirement call"],
    demo: "custom software",
    page: "/services/custom-software",
  },
] as const;

function CustomShots() {
  return (
    <div className={s.shots}>
      <figure className={s.real}>
        <Image src="/images/work/app-medical.webp" alt="Medical store billing screen with batch, expiry, GST and prescription fields" width={1366} height={854} quality={90} sizes="(max-width: 960px) 100vw, 740px" />
      </figure>
      <div className={s.shotRow}>
        <figure className={s.real}>
          <Image src="/images/work/school-attendance.webp" alt="School app on a parent's phone showing daily attendance" width={720} height={808} sizes="280px" />
        </figure>
        <p>
          <strong>Medical store billing and the school app</strong>
          Above, a bill with batch, expiry and GST on every line. Here, the attendance a parent sees on their phone. Both show sample data.
        </p>
      </div>
    </div>
  );
}

export function Showcase() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("pos");
  const t = TABS.find((x) => x.id === tab) ?? TABS[0];

  return (
    <div className={s.wrap}>
      <div className={s.tabs} role="tablist" aria-label="Products">
        {TABS.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={tab === x.id}
            aria-controls={`panel-${x.id}`}
            onClick={() => setTab(x.id)}
          >
            {x.label}
          </button>
        ))}
        {tab !== "custom" && <span className={s.hint}>Try it: the screen responds to clicks</span>}
      </div>

      <div className={s.project} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} key={t.id}>
        <div className={s.copy}>
          <p className={s.client}>{t.client}</p>
          <h3 className={s.h3}>{t.title}</h3>
          <p className={s.body}>{t.body}</p>
          <ul className={s.facts}>{t.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <a className={s.link} href={WA(t.demo)} target="_blank" rel="noopener noreferrer">
            Book a live demo on WhatsApp
          </a>
          <a className={s.more} href={t.page}>{t.label} in detail</a>
        </div>
        <div className={s.frame}>{t.id === "pos" ? <PosDemo /> : t.id === "clinic" ? <ClinicDemo /> : <CustomShots />}</div>
      </div>
    </div>
  );
}
