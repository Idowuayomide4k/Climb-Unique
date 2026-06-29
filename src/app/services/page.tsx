"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Send } from "lucide-react";
import { SERVICES } from "@/lib/data";

const colorMap: Record<string, { bg: string; color: string }> = {
  blue: { bg: "var(--accent-soft)", color: "var(--accent)" },
  cyan: { bg: "var(--cyan-soft)", color: "var(--cyan)" },
  gold: { bg: "var(--gold-soft)", color: "var(--gold)" },
};

// Real Unsplash images per service
const serviceImages: Record<string, string> = {
  "customs-clearing":
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80",
  "haulage":
    "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  "ocean-freight":
    "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80",
  "air-freight":
    "https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&q=80",
  "documentation":
    "https://images.unsplash.com/photo-1568234928966-359c35dd8327?w=800&q=80",
  "supply-chain":
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
};

export default function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    pageRef.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef}>
      {/* ── PAGE HEADER ── */}
      <section className="page-header">
        <div className="container">
          <div className="fade-up">
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="active">Services</span>
            </div>
            <p className="eyebrow">What We Offer</p>
            <h1 className="page-title">Our Services</h1>
            <p className="page-subtitle">
              Comprehensive logistics, customs clearing, and freight solutions
              tailored for businesses operating in Nigeria — from single
              shipments to complex supply chain management.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="section-pad">
        <div className="container">
          <div className="services-list">
            {SERVICES.map((service, i) => {
              const c = colorMap[service.color] || colorMap.blue;
              const imgSrc = serviceImages[service.id];
              const isEven = i % 2 === 0;
              return (
                <div
                  key={service.id}
                  className={`fade-up service-card-row ${isEven ? "" : "reverse"}`}
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  {/* Image */}
                  <div className="service-image-wrap">
                    <Image
                      src={imgSrc}
                      alt={service.title}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div
                      className="service-image-badge"
                      style={{ background: c.bg, color: c.color }}
                    >
                      {service.title}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="service-content">
                    <h2 className="service-title">{service.title}</h2>
                    <p className="service-desc">{service.description}</p>
                    <div className="service-features">
                      <p className="features-label">What&apos;s Included</p>
                      <ul className="features-list">
                        {service.features.map((f) => (
                          <li key={f}>
                            <CheckCircle
                              size={15}
                              style={{ color: c.color, flexShrink: 0, marginTop: 2 }}
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link href="/contact">
                      <button className="btn-primary">
                        Enquire Now <ArrowRight size={14} />
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section-pad" style={{ background: "var(--bg2)" }}>
        <div className="container">
          <div className="fade-up section-head">
            <p className="eyebrow">How It Works</p>
            <h2 className="section-title">Our Process</h2>
            <p className="section-subtitle">
              Simple, transparent, and always keeping you informed.
            </p>
          </div>
          <div className="fade-up process-grid">
            {[
              {
                num: "01",
                title: "Enquiry & Quote",
                desc: "Share your cargo details. We assess and provide a competitive all-inclusive quote within 24 hours.",
              },
              {
                num: "02",
                title: "Documentation",
                desc: "We collect all required docs pre-arrival — PAAR, Form M, Bill of Lading — for zero delays.",
              },
              {
                num: "03",
                title: "Port Clearing",
                desc: "Our licensed team handles customs, duty payment, and terminal processing with same-day TDO.",
              },
              {
                num: "04",
                title: "Delivery & Sign-Off",
                desc: "Insured tracked trucks deliver your cargo. Waybills signed on delivery and filed.",
              },
            ].map((step) => (
              <div key={step.num} className="process-step">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-pad">
        <div className="container">
          <div className="fade-up cta-center">
            <h2 className="cta-title">Need a Custom Logistics Solution?</h2>
            <p className="cta-sub">
              Tell us about your shipment and we&apos;ll craft the right
              approach for your cargo, timeline, and budget.
            </p>
            <Link href="/contact">
              <button className="btn-primary btn-lg">
                <Send size={16} /> Get a Quote
              </button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .page-header {
          padding: 130px 2rem 72px;
          background: var(--bg2);
          border-bottom: 1px solid var(--border2);
        }
        .container { max-width: 1200px; margin: 0 auto; }
        .section-pad { padding: 80px 2rem; }
        .breadcrumb {
          display: flex; align-items: center; gap: 8px;
          font-size: 0.85rem; color: var(--text3); margin-bottom: 1rem;
        }
        .breadcrumb a { color: var(--text3); transition: color 0.2s; }
        .breadcrumb a:hover { color: var(--text); }
        .breadcrumb .active { color: var(--text); }
        .eyebrow {
          font-size: 0.78rem; font-weight: 600; text-transform: uppercase;
          letter-spacing: 0.1em; color: var(--accent); margin-bottom: 0.6rem;
        }
        .page-title {
          font-family: var(--font-syne); font-size: clamp(2.2rem, 5vw, 3.5rem);
          font-weight: 800; color: var(--text); margin-bottom: 1rem;
        }
        .page-subtitle {
          font-size: 1rem; color: var(--text2); font-weight: 300;
          max-width: 580px; line-height: 1.75;
        }
        .section-head { margin-bottom: 2.5rem; }
        .section-title {
          font-family: var(--font-syne); font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 800; color: var(--text); margin-bottom: 0.6rem;
        }
        .section-subtitle {
          font-size: 1rem; color: var(--text2); font-weight: 300;
          max-width: 520px; line-height: 1.7;
        }

        /* Service rows */
        .services-list { display: flex; flex-direction: column; gap: 2.5rem; }
        .service-card-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          min-height: 420px;
        }
        .service-card-row.reverse { direction: rtl; }
        .service-card-row.reverse > * { direction: ltr; }

        .service-image-wrap {
          position: relative;
          min-height: 320px;
          overflow: hidden;
          background: var(--bg3);
        }
        .service-image-badge {
          position: absolute;
          bottom: 16px; left: 16px;
          padding: 5px 14px;
          border-radius: 100px;
          font-size: 0.75rem; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.06em;
          backdrop-filter: blur(8px);
          z-index: 2;
        }

        .service-content {
          padding: 2.5rem;
          display: flex; flex-direction: column; justify-content: center;
          gap: 0;
        }
        .service-title {
          font-family: var(--font-syne); font-size: clamp(1.3rem, 2.5vw, 1.7rem);
          font-weight: 800; color: var(--text); margin-bottom: 0.85rem;
        }
        .service-desc {
          font-size: 0.9rem; color: var(--text2); line-height: 1.75;
          font-weight: 300; margin-bottom: 1.5rem;
        }
        .service-features { margin-bottom: 1.75rem; }
        .features-label {
          font-size: 0.72rem; font-weight: 600; text-transform: uppercase;
          letter-spacing: 0.08em; color: var(--text3); margin-bottom: 0.85rem;
        }
        .features-list {
          list-style: none; display: flex; flex-direction: column; gap: 0.6rem;
        }
        .features-list li {
          display: flex; align-items: flex-start; gap: 9px;
          font-size: 0.875rem; color: var(--text2); font-weight: 300;
        }

        /* Buttons */
        .btn-primary {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 11px 22px; background: var(--accent); color: white;
          border-radius: 8px; font-size: 0.875rem; font-weight: 500;
          border: none; cursor: pointer; font-family: var(--font-dm-sans);
          transition: all 0.2s; white-space: nowrap;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
        .btn-lg { padding: 14px 32px; font-size: 1rem; border-radius: 10px; }

        /* Process */
        .process-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 1px; background: var(--border2);
          border: 1px solid var(--border2); border-radius: var(--radius-lg); overflow: hidden;
        }
        .process-step {
          background: var(--surface); padding: 2rem 1.5rem;
        }
        .process-step .step-num {
          font-family: var(--font-syne); font-size: 2.8rem; font-weight: 800;
          color: var(--accent); opacity: 0.12; line-height: 1; margin-bottom: 0.85rem;
        }
        .process-step h3 {
          font-family: var(--font-syne); font-size: 0.95rem; font-weight: 700;
          color: var(--text); margin-bottom: 0.5rem;
        }
        .process-step p { font-size: 0.82rem; color: var(--text3); line-height: 1.6; font-weight: 300; }

        /* CTA */
        .cta-center { text-align: center; max-width: 680px; margin: 0 auto; }
        .cta-title {
          font-family: var(--font-syne); font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 800; color: var(--text); margin-bottom: 0.85rem;
        }
        .cta-sub {
          font-size: 1rem; color: var(--text2); font-weight: 300;
          line-height: 1.75; margin-bottom: 2rem;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .service-card-row {
            grid-template-columns: 1fr !important;
            min-height: auto;
          }
          .service-card-row.reverse { direction: ltr; }
          .service-image-wrap { min-height: 240px; }
          .process-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 600px) {
          .page-header { padding: 110px 1.25rem 56px; }
          .section-pad { padding: 56px 1.25rem; }
          .service-content { padding: 1.75rem 1.25rem; }
          .service-image-wrap { min-height: 200px; }
          .process-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
