"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { Button } from "@once-ui-system/core";
import { openEmailClient } from "./EmailModal";

// The map library and world data are heavy, so they load only when the section is near
const GlobeWireframe = dynamic(() => import("./globe"), { ssr: false });

// â”€â”€ MakeWise contact info â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const CONTACT_LINKS = [
  {
    icon: MessageCircle,
    label: "WhatsApp: +91 70120 80365",
    href: "https://wa.me/917012080365?text=Hi%20MakeWise%2C%20I%20have%20a%20project%20idea!",
  },
  {
    icon: Mail,
    label: "makewisedigitalsolution@gmail.com",
    href: "mailto:makewisedigitalsolution@gmail.com",
    isEmail: true,
  },
  {
    icon: Phone,
    label: "+91 70120 80365",
    href: "tel:+917012080365",
  },
];

// â”€â”€ Main component â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface ContactWithGlobeProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

export default function ContactWithGlobe({
  title = "Start your project",
  subtitle = "Get in touch",
  description = "Tell us what you need and get a custom quote, usually within a few hours. Direct collaboration, transparent pricing, fast delivery.",
}: ContactWithGlobeProps) {
  const [formState, setFormState] = useState({ name: "", service: "", email: "", message: "" });
  const globeRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!globeRef.current) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: "800px 0px" });
    io.observe(globeRef.current);
    return () => io.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, service, email, message } = formState;
    const details = [`Name: ${name}`, service && `Service: ${service}`, email && `Email: ${email}`].filter(Boolean);
    const body = `${details.join("\n")}\n\n${message}`;
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (button?.value === "email") {
      openEmailClient({
        to: "makewisedigitalsolution@gmail.com",
        subject: `Project inquiry from ${name}${service ? `: ${service}` : ""}`,
        body,
      });
    } else {
      window.open(`https://wa.me/917012080365?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden py-20"
      style={{ background: "var(--page-background)" }}
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">

        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4" style={{ marginBottom: 48 }}>
          <div data-reveal>
            <span className="text-sm font-semibold" style={{ color: "var(--brand-on-background-medium)" }}>{subtitle}</span>
          </div>

          <h2
            data-reveal
            className="text-4xl md:text-5xl lg:text-6xl"
            style={{ "--d": "150ms", color: "var(--neutral-on-background-strong)", fontFamily: "var(--font-heading)", fontWeight: 500, letterSpacing: "-0.02em" } as React.CSSProperties}
          >
            {title}
          </h2>

          <p
            data-reveal
            className="text-base max-w-md"
            style={{ "--d": "300ms", color: "var(--neutral-on-background-weak)" } as React.CSSProperties}
          >
            {description}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">

          {/* Left — contact links + globe */}
          <div
            data-reveal
            className="flex flex-col gap-6" style={{ "--d": "200ms" } as React.CSSProperties}
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-xl font-semibold" style={{ color: "var(--neutral-on-background-strong)" }}>Reach us directly</h3>
              <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--neutral-on-background-weak)" }}>
                Prefer a quick chat? Message MakeWise on WhatsApp. Replies usually come within the hour.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {CONTACT_LINKS.map(({ icon: Icon, label, href, isEmail }, i) => (
                <a
                  key={label}
                  href={href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  onClick={
                    isEmail
                      ? (e) => {
                          e.preventDefault();
                          openEmailClient({
                            to: "makewisedigitalsolution@gmail.com",
                            subject: "Inquiry - MakeWise Digital Solutions",
                          });
                        }
                      : undefined
                  }
                  data-reveal
                  className="group flex items-center gap-3 w-fit text-sm transition-colors duration-200"
                  style={{ "--d": `${300 + i * 100}ms`, color: "var(--neutral-on-background-weak)" } as React.CSSProperties}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200"
                    style={{
                      background: "var(--neutral-alpha-weak)",
                      border: "1px solid var(--neutral-border-medium)",
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: "var(--neutral-on-background-weak)" }} />
                  </div>
                  {label}
                </a>
              ))}
            </div>

            {/* Globe */}
            <div ref={globeRef} className="relative overflow-hidden h-52">
              {near && <GlobeWireframe
                className="w-full aspect-square max-w-full absolute top-0 left-0"
                variant="wireframesolid"
                autoRotate
                autoRotateSpeed={0.45}
                strokeWidth={0.6}
                graticuleOpacity={0.12}
                rotateCities={["mumbai", "london", "singapore", "tokyo", "dubai"]}
                rotationSpeed={3500}
              />}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
                style={{ background: "linear-gradient(to top, var(--page-background), transparent)" }}
              />
            </div>
          </div>

          {/* Right — contact form */}
          <div
            data-reveal
            className="rounded-2xl p-6 sm:p-8 flex flex-col gap-5"
            style={{
              "--d": "350ms",
              background: "var(--surface-background)",
              border: "1px solid var(--neutral-border-medium)",
            } as React.CSSProperties}
          >
            <div>
              <h3 className="text-lg font-semibold mb-0.5" style={{ color: "var(--neutral-on-background-strong)" }}>Send a message</h3>
              <p className="text-sm" style={{ color: "var(--neutral-on-background-weak)" }}>
                Your details open in WhatsApp or email, ready to send.
              </p>
            </div>

            <div style={{ borderTop: "1px solid var(--neutral-alpha-weak)" }} />

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium" htmlFor="cf-name" style={{ color: "var(--neutral-on-background-weak)" }}>Your name</label>
                  <input
                    id="cf-name" autoComplete="name" type="text" required placeholder="e.g. Arjun Kumar"
                    value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                    className="contact-field"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium" htmlFor="cf-service" style={{ color: "var(--neutral-on-background-weak)" }}>Service needed</label>
                  <select
                    id="cf-service"
                    value={formState.service} onChange={e => setFormState(s => ({ ...s, service: e.target.value }))}
                    className="contact-field"
                  >
                    <option value="">Select service...</option>
                    <option>Custom Software</option>
                    <option>Portfolio Website</option>
                    <option>Business Website</option>
                    <option>Web Application</option>
                    <option>POS and Billing Software</option>
                    <option>Restaurant POS Package</option>
                    <option>ClinicDesk Dental Software</option>
                    <option>ATS Resume</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium" htmlFor="cf-email" style={{ color: "var(--neutral-on-background-weak)" }}>Email address (optional)</label>
                <input
                  id="cf-email" autoComplete="email" type="email" placeholder="you@example.com"
                  value={formState.email} onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                  className="contact-field"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium" htmlFor="cf-message" style={{ color: "var(--neutral-on-background-weak)" }}>Project details</label>
                <textarea
                  id="cf-message"
                  required rows={4}
                  placeholder="Describe your project: what you need, your timeline, and your budget range."
                  value={formState.message} onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                  className="contact-field"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button id="contact-submit" type="submit" variant="primary" size="l">
                  Send on WhatsApp
                </Button>
                <Button type="submit" name="via" value="email" variant="secondary" size="l">
                  Send by email
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
