"use client";

import { Button } from "@once-ui-system/core";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SendEmailButton } from "@/app/work/SendEmailButton";
import type { Service } from "./data";
import sv from "./services.module.css";

const IMAGES: Record<string, string> = {
  resume: "/images/services/01-resume.jpg",
  portfolio: "/images/services/02-portfolio.jpg",
  webapp: "/images/services/03-webapp.jpg",
  pos: "/images/work/app-pos.webp",
  "business-website": "/images/work/demo-clinic.webp",
  dental: "/images/clinicdesk-screen.jpg",
  custom: "/images/work/app-medical.webp",
};

const FILTERS = [
  { id: "all", label: "All" },
  { id: "websites", label: "Websites" },
  { id: "software", label: "Software" },
  { id: "careers", label: "Careers" },
];

export function ServicesList({ services }: { services: Service[] }) {
  const [filter, setFilter] = useState("all");
  const shown = services.filter((s) => filter === "all" || s.cat === filter);

  return (
    <section className={sv.wrap} aria-label="Services">
      <div className={sv.top}>
        <div className={sv.topHead}>
          <div>
            <h2 className={sv.topTitle}>Price list</h2>
            <p className={sv.topLead}>Every price is confirmed in a written quote before work starts.</p>
          </div>
          <div className={sv.filters} role="group" aria-label="Filter services">
            {FILTERS.map((f) => {
              const n = f.id === "all" ? services.length : services.filter((s) => s.cat === f.id).length;
              return (
                <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label} <span>{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <table className={sv.table}>
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">Price</th>
              <th scope="col">Timeline</th>
              <th scope="col"><span className={sv.sr}>Details</span></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((svc) => (
              <tr key={svc.id} className={sv.row}>
                <th scope="row">
                  <span className={sv.rowCell}>
                    <span className={sv.rowNum}>{String(services.indexOf(svc) + 1).padStart(2, "0")}</span>
                    <span className={sv.rowName}>
                      <a href={`#${svc.id}`} className={sv.rowLink}>{svc.title}</a>
                      <small>{svc.tag}</small>
                    </span>
                  </span>
                </th>
                <td className={sv.price}>
                  {svc.price.split(" · ")[0]}
                  {svc.price.includes(" · ") && <small>{svc.price.split(" · ").slice(1).join(" · ")}</small>}
                </td>
                <td className={sv.when}>{svc.timeline}</td>
                <td aria-hidden="true" className={sv.arrow}><span>Details</span> →</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {shown.map((svc, i) => (
        <article key={svc.id} id={svc.id} className={sv.item} data-alt={i % 2 === 1 || undefined}>
          <div className={sv.itemInner} data-reveal>
            <div className={sv.side}>
              <span className={sv.num}>{String(services.indexOf(svc) + 1).padStart(2, "0")}</span>
              <span className={sv.tag}>{svc.tag}</span>
            </div>
            <div className={sv.main}>
              <h2 className={sv.h2}>{svc.title}</h2>
              <p className={sv.meta}><strong>{svc.price}</strong> · {svc.timeline}</p>
              <p className={sv.summary}>{svc.summary}</p>
              <ul className={sv.list}>
                {svc.deliverables.map((d) => <li key={d}>{d}</li>)}
              </ul>
              {svc.slug && <Link href={`/services/${svc.slug}`} className={sv.more}>{svc.title} in detail</Link>}
            </div>
            <div className={sv.actions}>
              {IMAGES[svc.id] && (
                <div className={sv.thumb}>
                  <Image src={IMAGES[svc.id]} alt={`${svc.title} by MakeWise`} fill sizes="(max-width: 900px) 100vw, 320px" />
                </div>
              )}
              <Button id={`cta-${svc.id}`} href={svc.href} variant="primary" size="m" fillWidth>
                {svc.cta}
              </Button>
              <SendEmailButton id={`email-${svc.id}`} serviceTitle={svc.title} />
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
