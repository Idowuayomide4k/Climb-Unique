"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { Send, ArrowRight, Truck, CheckCircle, Clock, Shield } from "lucide-react";
import { CLIENTS, SERVICES, TEAM } from "@/lib/data";

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    pageRef.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef}>
      {/* ── HERO ── */}
      <section
        style={{
          paddingTop: 140,
          paddingBottom: 100,
          paddingLeft: "2rem",
          paddingRight: "2rem",
          maxWidth: 1200,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          minHeight: "90vh",
        }}
        className="hero-grid"
      >
        <div className="fade-up">
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              background: "var(--accent-soft)",
              color: "var(--accent)",
              borderRadius: 100,
              fontSize: "0.8rem",
              fontWeight: 500,
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "var(--accent)",
                display: "inline-block",
              }}
              className="animate-pulse-dot"
            />
            Lagos Port Operations — Active
          </div>
          <h1
            style={{
              fontFamily: "var(--font-syne)",
              fontSize: "clamp(2rem, 5vw, 4.2rem)",
              fontWeight: 800,
              color: "var(--text)",
              marginBottom: "1.25rem",
              lineHeight: 1.1,
            }}
          >
            Nigeria&apos;s Trusted{" "}
            <span style={{ color: "var(--accent)" }}>Logistics</span>
            {" "}& Freight Partner
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text2)",
              lineHeight: 1.7,
              marginBottom: "2.5rem",
              fontWeight: 300,
              maxWidth: 480,
            }}
          >
            End-to-end customs clearing, freight forwarding, and haulage
            solutions connecting ports to warehouses across Nigeria. Serving
            multinationals and leading companies since 2022.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/contact">
              <button
                style={{
                  padding: "14px 28px",
                  background: "var(--accent)",
                  color: "white",
                  borderRadius: 10,
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "all 0.2s",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                <Send size={15} /> Request a Quote
              </button>
            </Link>
            <Link href="/services">
              <button
                style={{
                  padding: "14px 28px",
                  background: "transparent",
                  color: "var(--text)",
                  borderRadius: 10,
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  border: "1.5px solid var(--border)",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "var(--font-dm-sans)",
                }}
              >
                Explore Services
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid var(--border2)",
              flexWrap: "wrap",
            }}
          >
            {[
              { value: "10+", label: "Fleet Trucks" },
              { value: "20+", label: "Team Members" },
              { value: "2022", label: "Founded" },
              { value: "100%", label: "GIT Insured" },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: "var(--font-syne)", fontSize: "1.8rem", fontWeight: 800, color: "var(--text)" }}>{s.value}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipment tracker card */}
        <div className="fade-up hero-visual" style={{ transitionDelay: "0.15s", position: "relative" }}>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "2rem", boxShadow: "var(--shadow-md)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--text3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Live Shipment Tracking</span>
              <span style={{ padding: "4px 10px", borderRadius: 100, fontSize: "0.75rem", fontWeight: 500, background: "var(--cyan-soft)", color: "var(--cyan)" }}>● 3 Active</span>
            </div>
            {[
              { id: "CLB-2024-07", route: "Apapa Port → Ikeja Warehouse", status: "In Transit", statusColor: "#16a34a", statusBg: "#e8f5e9", icon: <Truck size={16} />, iconBg: "var(--accent-soft)", iconColor: "var(--accent)" },
              { id: "AFR-089", route: "MMIA → Client Warehouse", status: "Clearing", statusColor: "#d97706", statusBg: "#fff8e1", icon: <Clock size={16} />, iconBg: "var(--cyan-soft)", iconColor: "var(--cyan)" },
              { id: "BLK-441", route: "Tincan Port → Delivered", status: "Delivered", statusColor: "var(--accent)", statusBg: "var(--accent-soft)", icon: <CheckCircle size={16} />, iconBg: "var(--gold-soft)", iconColor: "var(--gold)" },
            ].map((row) => (
              <div key={row.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--border2)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: row.iconBg, color: row.iconColor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{row.icon}</div>
                  <div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--text)", fontFamily: "var(--font-syne)" }}>#{row.id}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text3)" }}>{row.route}</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.7rem", padding: "3px 8px", borderRadius: 4, fontWeight: 500, background: row.statusBg, color: row.statusColor }}>{row.status}</span>
              </div>
            ))}
          </div>
          {/* Float card */}
          <div style={{ position: "absolute", bottom: -20, right: -20, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "1rem 1.25rem", boxShadow: "var(--shadow-md)", display: "flex", alignItems: "center", gap: 12, minWidth: 200 }}>
            <div style={{ width: 40, height: 40, background: "var(--accent)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Shield size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", fontFamily: "var(--font-syne)" }}>GIT Insured</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text3)" }}>All cargo protected</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE DO — VISUAL SHOWCASE ── */}
      <section style={{ padding: "80px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            className="fade-up showcase-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: "3rem",
              alignItems: "center",
            }}
          >
            {/* Image collage */}
            <div className="showcase-collage">
              <div className="showcase-img-main">
                <Image
                  src="https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1000&q=80"
                  alt="Container ship being loaded at Lagos port"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="showcase-img-sub">
                <Image
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80"
                  alt="Logistics truck on a haulage route"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 30vw"
                />
              </div>
              <div className="showcase-badge-float">
                <div className="badge-float-icon">
                  <Truck size={18} color="white" />
                </div>
                <div>
                  <div className="badge-float-title">Port to Door</div>
                  <div className="badge-float-sub">End-to-end coverage</div>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div>
              <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.6rem" }}>
                What We Do
              </p>
              <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.4rem, 3.5vw, 2.6rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1.1rem" }}>
                Moving Your Cargo, From Port to Final Destination
              </h2>
              <p style={{ fontSize: "0.95rem", color: "var(--text2)", fontWeight: 300, lineHeight: 1.8, marginBottom: "1.75rem" }}>
                We manage the entire journey of your goods — clearing customs at Nigerian ports, coordinating ocean and air freight, and delivering safely to your warehouse door on our own insured fleet. One partner, every step covered.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                {[
                  { icon: <CheckCircle size={16} />, text: "Licensed customs clearing at every Nigerian port of entry" },
                  { icon: <CheckCircle size={16} />, text: "GIT-insured trucks with real-time GPS tracking" },
                  { icon: <CheckCircle size={16} />, text: "Pre-vessel documentation to avoid demurrage costs" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }}>{item.icon}</span>
                    <span style={{ fontSize: "0.9rem", color: "var(--text2)", fontWeight: 400 }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section style={{ padding: "96px 2rem", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up">
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>What We Do</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "var(--text)", marginBottom: "0.75rem" }}>Comprehensive Logistics Solutions</h2>
            <p style={{ fontSize: "1rem", color: "var(--text2)", fontWeight: 300, maxWidth: 560, lineHeight: 1.7 }}>From customs documentation at every Nigerian port of entry to last-mile delivery — we handle it all.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem", marginTop: "3rem" }}>
            {SERVICES.slice(0, 3).map((s, i) => (
              <div
                key={s.id}
                className="fade-up"
                style={{
                  transitionDelay: `${i * 0.07}s`,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "1.75rem",
                  transition: "all 0.25s",
                }}
              >
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.05rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.5rem" }}>{s.title}</h3>
                <p style={{ fontSize: "0.875rem", color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{s.short}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link href="/services">
              <button style={{ padding: "12px 28px", background: "var(--accent)", color: "white", borderRadius: 10, fontSize: "0.9rem", fontWeight: 500, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-dm-sans)" }}>
                View All Services <ArrowRight size={15} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TEAM PREVIEW ── */}
      <section style={{ padding: "96px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up">
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Our People</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "var(--text)", marginBottom: "0.75rem" }}>Experienced Leadership</h2>
            <p style={{ fontSize: "1rem", color: "var(--text2)", fontWeight: 300, maxWidth: 560, lineHeight: 1.7 }}>Over 32 combined years of experience across Maersk, Kerildbert, Medlog, and more.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
            {TEAM.map((member, i) => (
              <div key={member.name} className="fade-up" style={{ transitionDelay: `${i * 0.07}s`, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "1.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1rem" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: member.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-syne)", fontWeight: 800, color: "white", fontSize: "1rem", flexShrink: 0 }}>{member.initials}</div>
                  <div>
                    <div style={{ fontFamily: "var(--font-syne)", fontWeight: 700, color: "var(--text)", fontSize: "0.95rem" }}>{member.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 500 }}>{member.role}</div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text3)", marginTop: 2 }}>{member.experience}</div>
                  </div>
                </div>
                <p style={{ fontSize: "0.85rem", color: "var(--text2)", lineHeight: 1.65, fontWeight: 300 }}>{member.bio.slice(0, 120)}...</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link href="/about">
              <button style={{ padding: "12px 28px", background: "transparent", color: "var(--text)", borderRadius: 10, fontSize: "0.9rem", fontWeight: 500, border: "1.5px solid var(--border)", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-dm-sans)" }}>
                Learn About Us <ArrowRight size={15} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CLIENTS MARQUEE ── */}
      <section style={{ padding: "80px 0", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 2rem", textAlign: "center", marginBottom: "2.5rem" }} className="fade-up">
          <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Trusted By</p>
          <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "var(--text)" }}>Our Partners & Clients</h2>
        </div>
        <div style={{ overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 80, background: "linear-gradient(to right, var(--bg2), transparent)", zIndex: 2 }} />
          <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 80, background: "linear-gradient(to left, var(--bg2), transparent)", zIndex: 2 }} />
          <div style={{ display: "flex", gap: "1.5rem", width: "max-content" }} className="animate-marquee">
            {[...CLIENTS, ...CLIENTS].map((c, i) => (
              <div key={i} style={{ flexShrink: 0, padding: "10px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 100, fontSize: "0.85rem", fontWeight: 500, color: "var(--text2)", display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", opacity: 0.5, display: "inline-block" }} />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ PREVIEW ── */}
      <section style={{ padding: "80px 2rem", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
            <div>
              <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.6rem" }}>Common Questions</p>
              <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 800, color: "var(--text)" }}>Frequently Asked Questions</h2>
            </div>
            <Link href="/faq">
              <button style={{ padding: "10px 22px", background: "transparent", color: "var(--text)", borderRadius: 9, fontSize: "0.875rem", fontWeight: 500, border: "1.5px solid var(--border)", cursor: "pointer", fontFamily: "var(--font-dm-sans)", display: "inline-flex", alignItems: "center", gap: 7, whiteSpace: "nowrap" }}>
                View All FAQs <ArrowRight size={14} />
              </button>
            </Link>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1rem" }}>
            {[
              { q: "What documents are needed for customs clearing?", a: "Key documents include: Bill of Lading, Commercial Invoice, Packing List, Form M, PAAR, and any NAFDAC/SON certificates. We guide clients through every requirement." },
              { q: "Is my cargo insured during transport?", a: "Yes — all cargo transported by Climb Unique is covered under Goods-in-Transit (GIT) insurance from port to final destination." },
              { q: "How do you prevent demurrage charges?", a: "We start processing all documents before your vessel arrives. Pre-arrival documentation means we begin customs assessment the moment the ship docks." },
              { q: "How quickly can I get a quote?", a: "Share your cargo details and we'll send a comprehensive, all-inclusive quote within 24 hours. Call us or use the contact form." },
            ].map((item, i) => (
              <div key={i} className="fade-up" style={{ transitionDelay: `${i * 0.06}s`, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "1.5rem" }}>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.65rem", lineHeight: 1.35 }}>{item.q}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 2rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }} className="fade-up">
          <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1.25rem" }}>Ready to Move Your Cargo?</h2>
          <p style={{ fontSize: "1.05rem", color: "var(--text2)", fontWeight: 300, lineHeight: 1.7, marginBottom: "2rem" }}>Get a competitive quote within 24 hours. Our team is ready to handle your customs, freight, and haulage needs.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact">
              <button style={{ padding: "14px 32px", background: "var(--accent)", color: "white", borderRadius: 10, fontSize: "1rem", fontWeight: 500, border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-dm-sans)" }}>
                <Send size={16} /> Get a Quote
              </button>
            </Link>
            <Link href="/services">
              <button style={{ padding: "14px 32px", background: "transparent", color: "var(--text)", borderRadius: 10, fontSize: "1rem", fontWeight: 500, border: "1.5px solid var(--border)", cursor: "pointer", fontFamily: "var(--font-dm-sans)" }}>
                View Services
              </button>
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .showcase-collage {
          position: relative;
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 12px;
          height: 420px;
        }
        .showcase-img-main {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--bg3);
          height: 100%;
        }
        .showcase-img-sub {
          position: relative;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: var(--bg3);
          height: 100%;
        }
        .showcase-badge-float {
          position: absolute;
          bottom: 18px;
          left: 18px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 0.85rem 1.1rem;
          box-shadow: var(--shadow-md);
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 3;
        }
        .badge-float-icon {
          width: 38px; height: 38px; background: var(--accent);
          border-radius: 9px; display: flex; align-items: center;
          justify-content: center; flex-shrink: 0;
        }
        .badge-float-title { font-family: var(--font-syne); font-size: 0.85rem; font-weight: 700; color: var(--text); }
        .badge-float-sub { font-size: 0.72rem; color: var(--text3); }

        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; min-height: auto !important; padding-top: 100px !important; }
          .hero-visual { display: none !important; }
          .showcase-grid { grid-template-columns: 1fr !important; }
          .showcase-collage { height: 320px; order: -1; }
        }
        @media (max-width: 600px) {
          .hero-grid { padding-left: 1.25rem !important; padding-right: 1.25rem !important; padding-bottom: 60px !important; }
          .showcase-collage { height: 260px; grid-template-columns: 1.2fr 1fr; gap: 8px; }
          .showcase-badge-float { left: 10px; bottom: 10px; padding: 0.65rem 0.85rem; gap: 8px; }
          .badge-float-icon { width: 32px; height: 32px; }
          .badge-float-title { font-size: 0.75rem; }
          .badge-float-sub { font-size: 0.65rem; }
          /* Prevent any heading or long word from overflowing on small screens */
          h1, h2, h3 {
            overflow-wrap: break-word;
            word-break: break-word;
            hyphens: auto;
          }
          /* Tighten section padding on mobile */
          section {
            padding-left: 1.25rem !important;
            padding-right: 1.25rem !important;
          }
        }
        @media (max-width: 380px) {
          .showcase-collage { grid-template-columns: 1fr; height: 220px; }
          .showcase-img-sub { display: none; }
          h1 { font-size: 1.65rem !important; }
          h2 { font-size: 1.3rem !important; }
        }
      `}</style>
    </div>
  );
}
