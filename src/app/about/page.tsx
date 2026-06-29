"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Shield, Clock, CheckCircle, TrendingUp } from "lucide-react";
import { TEAM, VALUES, CLIENTS } from "@/lib/data";

export default function AboutPage() {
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
      {/* ── PAGE HEADER ── */}
      <section style={{ paddingTop: 140, paddingBottom: 80, paddingLeft: "2rem", paddingRight: "2rem", background: "var(--bg2)", borderBottom: "1px solid var(--border2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1rem", fontSize: "0.85rem", color: "var(--text3)" }}>
              <Link href="/" style={{ color: "var(--text3)" }}>Home</Link>
              <span>/</span>
              <span style={{ color: "var(--text)" }}>About</span>
            </div>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Our Story</p>
            <h1 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2.4rem, 4vw, 3.5rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1rem" }}>
              About Climb Unique Global Limited
            </h1>
            <p style={{ fontSize: "1.05rem", color: "var(--text2)", fontWeight: 300, maxWidth: 640, lineHeight: 1.7 }}>
              An indigenous Nigerian logistics company built from the ground up — from a single truck to a preferred partner for multinationals, with safety, professionalism, and customer satisfaction at our core.
            </p>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section style={{ padding: "96px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="two-col">
          <div className="fade-up">
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Background</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1.25rem" }}>
              From One Truck to Nigeria&apos;s Preferred Haulage Partner
            </h2>
            <p style={{ fontSize: "0.95rem", color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1rem" }}>
              Climb Unique Global Limited was founded in 2020 with a simple vision — to be the haulage company of choice in Nigeria. We started as a single freight forwarder before transitioning to owning our first truck, then growing our fleet and team to over 20 professionals.
            </p>
            <p style={{ fontSize: "0.95rem", color: "var(--text2)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1rem" }}>
              Today we are a fully licensed Clearing and Forwarding Agent (RC No: 7373467), headquartered in Apapa, Lagos — the heartbeat of Nigerian port operations. We serve leading companies and multinationals with end-to-end solutions covering import/export clearing, ocean and air freight, and dedicated truck haulage.
            </p>
            <p style={{ fontSize: "0.95rem", color: "var(--text2)", lineHeight: 1.8, fontWeight: 300 }}>
              Our deep knowledge of Nigeria Customs Service procedures, NAFDAC and SON requirements, and Nigeria&apos;s tariff framework (CCCN) allows us to protect our clients&apos; licenses and keep cargo moving without delays.
            </p>
          </div>
          <div className="fade-up" style={{ transitionDelay: "0.1s" }}>
            {/* Performance metrics */}
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
              <div style={{ background: "var(--accent)", padding: "1.5rem 1.75rem", color: "white" }}>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1rem", fontWeight: 700, opacity: 0.9, marginBottom: "0.25rem" }}>Operations Performance</h3>
                <p style={{ fontSize: "0.8rem", opacity: 0.7 }}>Climb Unique Global Limited — 2024</p>
              </div>
              {[
                { label: "On-Time Delivery Rate", value: "94%", pct: 94 },
                { label: "Customs Clearance Success", value: "100%", pct: 100 },
                { label: "Fleet Utilization", value: "88%", pct: 88 },
                { label: "Client Retention", value: "96%", pct: 96 },
                { label: "Demurrage Incidents Avoided", value: "91%", pct: 91 },
              ].map((m) => (
                <div key={m.label} style={{ padding: "1.25rem 1.75rem", borderBottom: "1px solid var(--border2)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: "0.875rem", color: "var(--text2)" }}>{m.label}</span>
                    <span style={{ fontFamily: "var(--font-syne)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)" }}>{m.value}</span>
                  </div>
                  <div style={{ height: 4, background: "var(--bg3)", borderRadius: 2 }}>
                    <div style={{ height: "100%", width: `${m.pct}%`, background: "var(--accent)", borderRadius: 2 }} />
                  </div>
                </div>
              ))}
              <div style={{ padding: "1rem 1.75rem", background: "var(--accent-soft)" }}>
                <p style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: 500 }}>RC No: 7373467 · Licensed Clearing & Forwarding Agent</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MISSION / VISION ── */}
      <section style={{ padding: "96px 2rem", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>What Drives Us</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "var(--text)" }}>Mission, Vision & Values</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.5rem" }} className="three-col">
            {[
              {
                label: "Mission",
                icon: <Shield size={22} style={{ color: "var(--accent)" }} />,
                bg: "var(--accent-soft)",
                text: "We provide efficient and reliable service in the field of transportation, ensuring safety and the best experience to our customers at every step of the journey.",
              },
              {
                label: "Vision",
                icon: <TrendingUp size={22} style={{ color: "var(--cyan)" }} />,
                bg: "var(--cyan-soft)",
                text: "To be the haulage provider of choice in Nigeria — recognised for safety, professionalism, and a relentless commitment to delivering on our promises.",
              },
              {
                label: "Core Values",
                icon: <CheckCircle size={22} style={{ color: "var(--gold)" }} />,
                bg: "var(--gold-soft)",
                text: "Safety. Professionalism. Customer Satisfaction. Integrity. Innovation. Accountability. Teamwork.",
              },
            ].map((item, i) => (
              <div
                key={item.label}
                className="fade-up"
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "2rem",
                }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.25rem" }}>
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>{item.label}</h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CORE VALUES ── */}
      <section style={{ padding: "96px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Our Principles</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "var(--text)", marginBottom: "0.75rem" }}>What We Stand For</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {VALUES.map((v, i) => (
              <div key={v.title} className="fade-up" style={{ transitionDelay: `${i * 0.06}s`, display: "flex", gap: "1rem", padding: "1.25rem", background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border2)", alignItems: "flex-start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--accent)", marginTop: 6, flexShrink: 0 }} />
                <div>
                  <h4 style={{ fontFamily: "var(--font-syne)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{v.title}</h4>
                  <p style={{ fontSize: "0.825rem", color: "var(--text3)", lineHeight: 1.6, fontWeight: 300 }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section style={{ padding: "96px 2rem", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: "3rem" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Leadership</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2rem, 3.5vw, 2.8rem)", fontWeight: 800, color: "var(--text)", marginBottom: "0.75rem" }}>Meet the Team</h2>
            <p style={{ fontSize: "1rem", color: "var(--text2)", fontWeight: 300, maxWidth: 560, lineHeight: 1.7 }}>Over 32 combined years of experience across the world&apos;s leading logistics companies.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {TEAM.map((member, i) => (
              <div
                key={member.name}
                className="fade-up team-row"
                style={{
                  transitionDelay: `${i * 0.08}s`,
                  display: "grid",
                  gridTemplateColumns: "auto 1fr auto",
                  gap: "2rem",
                  alignItems: "center",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-lg)",
                  padding: "2rem",
                }}
              >
                <div style={{ width: 72, height: 72, borderRadius: 16, background: member.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-syne)", fontWeight: 800, color: "white", fontSize: "1.3rem", flexShrink: 0 }}>
                  {member.initials}
                </div>
                <div>
                  <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.15rem", fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{member.name}</h3>
                  <div style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 500, marginBottom: 6 }}>{member.role}</div>
                  <p style={{ fontSize: "0.875rem", color: "var(--text2)", lineHeight: 1.7, fontWeight: 300 }}>{member.bio}</p>
                </div>
                <div style={{ minWidth: 180, flexShrink: 0 }}>
                  <div style={{ fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text3)", marginBottom: "0.6rem" }}>Credentials</div>
                  {member.credentials.map((c) => (
                    <div key={c} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <CheckCircle size={12} style={{ color: "var(--accent)", flexShrink: 0 }} />
                      <span style={{ fontSize: "0.775rem", color: "var(--text2)" }}>{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS ── */}
      <section style={{ padding: "80px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: "2.5rem", textAlign: "center" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Our Network</p>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "var(--text)" }}>Partners & Clients</h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            {CLIENTS.map((c, i) => (
              <div key={c} className="fade-up" style={{ transitionDelay: `${i * 0.04}s`, padding: "10px 20px", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 100, fontSize: "0.875rem", fontWeight: 500, color: "var(--text2)", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", opacity: 0.5, display: "inline-block" }} />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: "80px 2rem", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }} className="fade-up">
          <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(1.8rem, 3vw, 2.4rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1rem" }}>Work With Us</h2>
          <p style={{ fontSize: "1rem", color: "var(--text2)", fontWeight: 300, lineHeight: 1.7, marginBottom: "2rem" }}>Join the growing list of companies that trust Climb Unique Global Limited with their logistics needs.</p>
          <Link href="/contact">
            <button style={{ padding: "14px 32px", background: "var(--accent)", color: "white", borderRadius: 10, fontSize: "1rem", fontWeight: 500, border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 8, fontFamily: "var(--font-dm-sans)" }}>
              Get in Touch <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr !important; }
          .three-col { grid-template-columns: 1fr !important; }
          .team-row { grid-template-columns: auto 1fr !important; }
          .team-row > :last-child { grid-column: 1 / -1; }
        }
      `}</style>
    </div>
  );
}
