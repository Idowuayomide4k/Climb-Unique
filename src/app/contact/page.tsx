"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Monitor, Send, CheckCircle } from "lucide-react";
import { COMPANY, SERVICES, LOCATIONS } from "@/lib/data";

export default function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    pageRef.current?.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);

    try {
      const res = await fetch("https://formspree.io/f/xwvdeeee", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          service: form.service,
          message: form.message,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "11px 14px",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    color: "var(--text)",
    fontFamily: "var(--font-dm-sans)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 500,
    color: "var(--text2)",
    marginBottom: 6,
  };

  return (
    <div ref={pageRef}>
      {/* ── PAGE HEADER ── */}
      <section style={{ paddingTop: 140, paddingBottom: 80, paddingLeft: "2rem", paddingRight: "2rem", background: "var(--bg2)", borderBottom: "1px solid var(--border2)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1rem", fontSize: "0.85rem", color: "var(--text3)" }}>
              <Link href="/" style={{ color: "var(--text3)" }}>Home</Link>
              <span>/</span>
              <span style={{ color: "var(--text)" }}>Contact</span>
            </div>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent)", marginBottom: "0.75rem" }}>Get in Touch</p>
            <h1 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(2.4rem, 4vw, 3.5rem)", fontWeight: 800, color: "var(--text)", marginBottom: "1rem" }}>
              Ready to Move Your Cargo?
            </h1>
            <p style={{ fontSize: "1.05rem", color: "var(--text2)", fontWeight: 300, maxWidth: 600, lineHeight: 1.7 }}>
              Tell us about your shipment and we&apos;ll get back to you with a competitive, all-inclusive quote within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT GRID ── */}
      <section style={{ padding: "96px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "4rem", alignItems: "start" }} className="contact-grid">

          {/* Left — info */}
          <div className="fade-up">
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Contact Information</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--text2)", lineHeight: 1.7, fontWeight: 300, marginBottom: "2rem" }}>
              Reach our operations team directly for enquiries, quotes, or general information about our services.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginBottom: "2.5rem" }}>
              {[
                {
                  icon: <MapPin size={18} style={{ color: "var(--accent)" }} />,
                  label: "Address",
                  value: COMPANY.address,
                },
                {
                  icon: <Phone size={18} style={{ color: "var(--accent)" }} />,
                  label: "Phone",
                  value: COMPANY.phones.join(" · "),
                },
                {
                  icon: <Mail size={18} style={{ color: "var(--accent)" }} />,
                  label: "Email",
                  value: COMPANY.email,
                },
                {
                  icon: <Monitor size={18} style={{ color: "var(--accent)" }} />,
                  label: "Social",
                  value: COMPANY.social,
                },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--accent-soft)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text3)", marginBottom: 3 }}>{item.label}</div>
                    <div style={{ fontSize: "0.9rem", color: "var(--text)", fontWeight: 500 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick info cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {[
                { title: "Response Time", desc: "We respond to all quotes within 24 hours." },
                { title: "Operating Hours", desc: "Mon–Sat: 8:00 AM – 6:00 PM WAT" },
                { title: "RC Number", desc: "RC No: 7373467 — Licensed by CAC Nigeria" },
              ].map((item) => (
                <div key={item.title} style={{ padding: "1rem 1.25rem", background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: "var(--radius)", display: "flex", gap: 10 }}>
                  <CheckCircle size={16} style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{item.title}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text3)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="fade-up" style={{ transitionDelay: "0.1s" }}>
            {submitted ? (
              <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)", padding: "3rem 2rem", textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--accent-soft)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <CheckCircle size={28} style={{ color: "var(--accent)" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.4rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Enquiry Received!</h3>
                <p style={{ fontSize: "0.95rem", color: "var(--text2)", fontWeight: 300, lineHeight: 1.7, marginBottom: "2rem" }}>
                  Thank you for reaching out. Our team will review your requirements and get back to you within 24 hours with a tailored quote.
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "" }); }} style={{ padding: "11px 24px", background: "transparent", color: "var(--accent)", borderRadius: 8, fontSize: "0.9rem", fontWeight: 500, border: "1.5px solid var(--accent)", cursor: "pointer", fontFamily: "var(--font-dm-sans)" }}>
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: "var(--bg2)", borderRadius: "var(--radius-lg)", padding: "2rem", border: "1px solid var(--border)" }}>
                <h3 style={{ fontFamily: "var(--font-syne)", fontSize: "1.2rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.5rem" }}>Send an Enquiry</h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                  <div>
                    <label htmlFor="firstName" style={labelStyle}>First Name</label>
                    <input id="firstName" name="firstName" type="text" placeholder="John" value={form.firstName} onChange={handleChange} style={inputStyle} required />
                  </div>
                  <div>
                    <label htmlFor="lastName" style={labelStyle}>Last Name</label>
                    <input id="lastName" name="lastName" type="text" placeholder="Doe" value={form.lastName} onChange={handleChange} style={inputStyle} required />
                  </div>
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="email" style={labelStyle}>Email Address</label>
                  <input id="email" name="email" type="email" placeholder="john@company.com" value={form.email} onChange={handleChange} style={inputStyle} required />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="phone" style={labelStyle}>Phone Number</label>
                  <input id="phone" name="phone" type="tel" placeholder="+234 800 0000 000" value={form.phone} onChange={handleChange} style={inputStyle} />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="service" style={labelStyle}>Service Required</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }}>
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: "1.5rem" }}>
                  <label htmlFor="message" style={labelStyle}>Message / Cargo Details</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Describe your cargo type, port of entry, destination, timeline, and any special requirements..."
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    style={{ ...inputStyle, resize: "none" }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "14px",
                    background: loading ? "var(--text3)" : "var(--accent)",
                    color: "white",
                    borderRadius: 10,
                    fontSize: "1rem",
                    fontWeight: 500,
                    border: "none",
                    cursor: loading ? "not-allowed" : "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontFamily: "var(--font-dm-sans)",
                    transition: "all 0.2s",
                  }}
                >
                  {loading ? (
                    <>Sending...</>
                  ) : (
                    <><Send size={16} /> Send Enquiry</>
                  )}
                </button>

                {error && (
                  <p
                    style={{
                      marginTop: "0.85rem",
                      fontSize: "0.825rem",
                      color: "#dc2626",
                      textAlign: "center",
                    }}
                  >
                    Something went wrong sending your enquiry. Please try again, or call us directly at {COMPANY.phones[0]}.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── LOCATIONS ── */}
      <section style={{ padding: "0 2rem 96px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="fade-up" style={{ marginBottom: "1.75rem" }}>
            <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "1.3rem", fontWeight: 700, color: "var(--text)" }}>Our Locations</h2>
          </div>
          <div className="locations-grid">
            {LOCATIONS.map((loc, i) => (
              <div
                key={loc.id}
                className="fade-up location-card"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="location-icon">
                  <MapPin size={22} style={{ color: "var(--accent)" }} />
                </div>
                <div style={{ textAlign: "center" }}>
                  <p className="location-city">{loc.city}</p>
                  <p className="location-address">{loc.address}</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/${loc.mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-link"
                >
                  Open in Google Maps
                </a>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .locations-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.5rem;
          }
          .location-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            padding: 2rem 1.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            text-align: center;
          }
          .location-icon {
            width: 52px; height: 52px; border-radius: 50%;
            background: var(--accent-soft);
            display: flex; align-items: center; justify-content: center;
          }
          .location-city {
            font-family: var(--font-syne); font-weight: 700;
            color: var(--text); margin-bottom: 4px; font-size: 1rem;
          }
          .location-address {
            font-size: 0.875rem; color: var(--text3); line-height: 1.5;
          }
          .location-link {
            padding: 9px 20px; background: var(--accent); color: white;
            border-radius: 8px; font-size: 0.85rem; font-weight: 500;
            display: inline-flex; align-items: center; gap: 6px;
            text-decoration: none; transition: opacity 0.2s;
          }
          .location-link:hover { opacity: 0.88; }
          @media (max-width: 600px) {
            .locations-grid { grid-template-columns: 1fr; }
          }
        `}</style>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
