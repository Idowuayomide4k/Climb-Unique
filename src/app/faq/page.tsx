"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Send, MessageCircle } from "lucide-react";

const faqs = [
  {
    category: "General",
    items: [
      {
        q: "What services does Climb Unique Global Limited offer?",
        a: "We offer end-to-end logistics solutions including customs clearing (import & export), ocean freight, air freight, road haulage, bulk cargo transport, and full customs documentation support. We serve businesses of all sizes — from SMEs to multinational corporations operating in Nigeria.",
      },
      {
        q: "Where are you located and which ports do you cover?",
        a: "Our headquarters is at No. 17 Commercial Road, Apapa, Lagos. We operate across all major Nigerian ports of entry including Apapa, Tincan Island, Onne, and Calabar, as well as Murtala Muhammed International Airport (MMIA) for air freight.",
      },
      {
        q: "How long has Climb Unique been in operation?",
        a: "Climb Unique Global Limited was founded in 2020, initially as a single freight forwarder. We have since grown to own a fleet of 10 trucks and employ over 20 logistics professionals. We are fully registered with RC No: 7373467.",
      },
    ],
  },
  {
    category: "Customs Clearing",
    items: [
      {
        q: "What documents are needed for customs clearing?",
        a: "Key documents typically required include: Bill of Lading (or Airway Bill), Commercial Invoice, Packing List, Form M (for imports), Pre-Arrival Assessment Report (PAAR), Combined Certificate of Value and Origin, and any applicable NAFDAC or SON certificates. We guide our clients through every requirement.",
      },
      {
        q: "How do you prevent demurrage charges?",
        a: "We start collecting and processing all required documents before your vessel arrives at port. This pre-arrival documentation approach means we begin customs assessment the moment the ship docks, dramatically reducing time cargo sits at the terminal. Most clients see zero demurrage costs when working with us.",
      },
      {
        q: "Do you handle fast-track and bond shipments?",
        a: "Yes. We handle normal, fast-track, and bond (warehousing) shipments. Fast-track processing is available for time-sensitive cargo and we manage all bonded warehouse documentation and movements in full compliance with Nigeria Customs Service (NCS) requirements.",
      },
      {
        q: "How do you stay compliant with Nigerian import regulations?",
        a: "Our team continuously monitors the NCS prohibited and restricted imports list, NAFDAC and SON requirements, and ECOWAS tariff frameworks. We proactively advise clients on compliance to protect their import licenses and avoid seizures or penalties.",
      },
    ],
  },
  {
    category: "Haulage & Transport",
    items: [
      {
        q: "Is my cargo insured during transport?",
        a: "Absolutely. All cargo transported by Climb Unique is covered under Goods-in-Transit (GIT) insurance. This protects your shipment against loss or damage during road transport from port to destination. All trucks carry complete and valid vehicle particulars.",
      },
      {
        q: "How do you ensure driver safety and competence?",
        a: "Every driver goes through a rigorous recruitment program including theoretical and practical assessments backed by a medical fitness test. We conduct intensive driver training at least three times per quarter, covering road safety, terminal operations, and cargo handling protocols.",
      },
      {
        q: "Can I track my cargo in real time?",
        a: "Yes. All trucks are monitored on a GPS tracking platform. We conduct route assessments before each journey and stick to pre-approved corridors. Our Journey Management System logs every movement and our operations team provides real-time updates.",
      },
      {
        q: "What truck sizes and capacity do you have?",
        a: "We operate a fleet of 10 trucks of varying tonnage, suitable for standard 20ft and 40ft containers as well as bulk cargo. We also work with vetted trucking partners carrying GIT insurance to scale capacity for larger volumes or specialized cargo.",
      },
    ],
  },
  {
    category: "Pricing & Process",
    items: [
      {
        q: "How do I get a quote?",
        a: "Fill out our contact form or call any of our lines — 08032309481, 08052240228, or 08111156198. You can also email us at climbuniqueltd@gmail.com. Share your cargo details and we will send a comprehensive, all-inclusive quote within 24 hours.",
      },
      {
        q: "What information do you need to prepare a quote?",
        a: "To give you an accurate quote we need: the type and nature of goods, estimated weight or container size (20ft/40ft), port of origin and destination, intended port of entry in Nigeria, and any special requirements (e.g. NAFDAC, cold chain, hazardous goods).",
      },
      {
        q: "Are there hidden charges?",
        a: "No. We believe in transparent pricing. Our quotes cover all foreseeable costs including customs duties, terminal charges, transportation, and documentation fees. If unexpected regulatory costs arise, we notify you immediately before proceeding.",
      },
      {
        q: "Do you work with both individuals and companies?",
        a: "We primarily serve registered businesses, multinationals, and established companies that require regular logistics support. We can provide dedicated fleet arrangements and service level agreements for high-volume clients.",
      },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`accordion-item ${open ? "open" : ""}`}>
      <button className="accordion-trigger" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <ChevronDown size={17} className="accordion-icon" />
      </button>
      <div className="accordion-body" style={{ maxHeight: open ? 400 : 0 }}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    pageRef.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef}>
      {/* ── HEADER ── */}
      <section className="faq-header">
        <div className="faq-container">
          <div className="fade-up">
            <div className="breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span className="bc-active">FAQ</span>
            </div>
            <p className="eyebrow">Got Questions?</p>
            <h1 className="page-title">Frequently Asked Questions</h1>
            <p className="page-sub">
              Everything you need to know about our customs clearing, freight
              forwarding, and haulage services in Nigeria.
            </p>
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="faq-content-section">
        <div className="faq-container faq-layout">
          {/* All groups, no filter UI */}
          <div className="faq-groups">
            {faqs.map((group, i) => (
              <div
                key={group.category}
                className="fade-up faq-group"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <div className="group-badge">{group.category}</div>
                <div className="accordion-card">
                  {group.items.map((item) => (
                    <AccordionItem key={item.q} q={item.q} a={item.a} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar — sticky help card */}
          <aside className="faq-sidebar fade-up">
            <div className="sidebar-cta">
              <div className="sidebar-cta-icon">
                <MessageCircle size={20} style={{ color: "var(--accent)" }} />
              </div>
              <p className="sidebar-cta-title">Still have questions?</p>
              <p className="sidebar-cta-sub">Our team responds within 24 hours.</p>
              <Link href="/contact">
                <button className="sidebar-cta-btn">
                  <Send size={13} /> Contact Us
                </button>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="faq-cta-section">
        <div className="faq-container">
          <div className="fade-up faq-cta-box">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-sub">Get a tailored logistics quote for your cargo within 24 hours.</p>
            <div className="cta-actions">
              <Link href="/contact">
                <button className="btn-solid">
                  <Send size={15} /> Get a Quote
                </button>
              </Link>
              <Link href="/services">
                <button className="btn-outline">View Services</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* Layout */
        .faq-header {
          padding: 130px 2rem 72px;
          background: var(--bg2);
          border-bottom: 1px solid var(--border2);
        }
        .faq-container { max-width: 1200px; margin: 0 auto; }

        .faq-content-section { padding: 80px 2rem; }
        .faq-layout { display: grid; grid-template-columns: 1fr 260px; gap: 3.5rem; align-items: start; }

        /* Sidebar */
        .faq-sidebar { position: sticky; top: 88px; }
        .sidebar-cta {
          padding: 1.5rem;
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-lg);
        }
        .sidebar-cta-icon {
          width: 44px; height: 44px; background: var(--accent-soft);
          border-radius: 11px; display: flex; align-items: center;
          justify-content: center; margin-bottom: 0.85rem;
        }
        .sidebar-cta-title { font-size: 0.95rem; font-weight: 700; font-family: var(--font-syne); color: var(--text); margin-bottom: 0.35rem; }
        .sidebar-cta-sub { font-size: 0.82rem; color: var(--text3); line-height: 1.55; margin-bottom: 1.1rem; }
        .sidebar-cta-btn {
          width: 100%; padding: 10px 14px; background: var(--accent); color: white;
          border-radius: 8px; font-size: 0.85rem; font-weight: 500; border: none;
          cursor: pointer; font-family: var(--font-dm-sans);
          display: flex; align-items: center; justify-content: center; gap: 6px;
          transition: opacity 0.2s;
        }
        .sidebar-cta-btn:hover { opacity: 0.88; }

        /* Accordion groups */
        .faq-groups { display: flex; flex-direction: column; gap: 2.75rem; }
        .group-badge {
          display: inline-flex; align-items: center;
          padding: 5px 13px; border-radius: 100px;
          background: var(--accent-soft); color: var(--accent);
          font-size: 0.75rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: 0.07em;
          margin-bottom: 1rem;
        }
        .accordion-card {
          background: var(--surface); border: 1px solid var(--border);
          border-radius: var(--radius-lg); padding: 0 1.75rem;
        }
        .accordion-item { border-bottom: 1px solid var(--border2); }
        .accordion-item:last-child { border-bottom: none; }
        .accordion-trigger {
          width: 100%; display: flex; align-items: center; justify-content: space-between;
          gap: 1rem; padding: 1.2rem 0; background: transparent; border: none;
          cursor: pointer; text-align: left; color: var(--text);
          font-family: var(--font-syne); font-size: 0.95rem; font-weight: 600;
        }
        .accordion-icon {
          color: var(--accent); flex-shrink: 0;
          transition: transform 0.25s ease;
        }
        .accordion-item.open .accordion-icon { transform: rotate(180deg); }
        .accordion-body {
          overflow: hidden; transition: max-height 0.3s ease;
        }
        .accordion-body p {
          font-size: 0.9rem; color: var(--text2); line-height: 1.78;
          font-weight: 300; padding-bottom: 1.25rem;
        }

        /* Common */
        .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text3); margin-bottom: 1rem; }
        .breadcrumb a { color: var(--text3); transition: color 0.2s; }
        .breadcrumb a:hover { color: var(--text); }
        .bc-active { color: var(--text); }
        .eyebrow { font-size: 0.78rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent); margin-bottom: 0.6rem; }
        .page-title { font-family: var(--font-syne); font-size: clamp(2.2rem, 5vw, 3.5rem); font-weight: 800; color: var(--text); margin-bottom: 1rem; }
        .page-sub { font-size: 1rem; color: var(--text2); font-weight: 300; max-width: 580px; line-height: 1.75; }

        .faq-cta-section { padding: 80px 2rem; background: var(--bg2); }
        .faq-cta-box { text-align: center; max-width: 640px; margin: 0 auto; }
        .cta-title { font-family: var(--font-syne); font-size: clamp(1.8rem, 3.5vw, 2.5rem); font-weight: 800; color: var(--text); margin-bottom: 0.85rem; }
        .cta-sub { font-size: 1rem; color: var(--text2); font-weight: 300; line-height: 1.75; margin-bottom: 2rem; }
        .cta-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        .btn-solid {
          padding: 13px 28px; background: var(--accent); color: white;
          border-radius: 10px; font-size: 0.95rem; font-weight: 500;
          border: none; cursor: pointer; font-family: var(--font-dm-sans);
          display: inline-flex; align-items: center; gap: 7px; transition: opacity 0.2s;
        }
        .btn-solid:hover { opacity: 0.88; }
        .btn-outline {
          padding: 13px 28px; background: transparent; color: var(--text);
          border-radius: 10px; font-size: 0.95rem; font-weight: 500;
          border: 1.5px solid var(--border); cursor: pointer;
          font-family: var(--font-dm-sans); transition: all 0.2s;
        }
        .btn-outline:hover { border-color: var(--text3); }

        /* ── RESPONSIVE ── */
        @media (max-width: 820px) {
          .faq-layout { grid-template-columns: 1fr !important; }
          .faq-sidebar { position: static; }
          .faq-content-section { padding: 48px 1.25rem; }
          .faq-header { padding: 110px 1.25rem 56px; }
          .accordion-card { padding: 0 1.25rem; }
        }
        @media (max-width: 500px) {
          .faq-cta-section { padding: 56px 1.25rem; }
        }
      `}</style>
    </div>
  );
}
