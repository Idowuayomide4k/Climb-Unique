import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Monitor } from "lucide-react";

const services = [
  { label: "Custom Clearing", href: "/services" },
  { label: "Haulage & Transport", href: "/services" },
  { label: "Ocean Freight", href: "/services" },
  { label: "Air Freight", href: "/services" },
  { label: "Documentation", href: "/services" },
  { label: "Supply Chain", href: "/services" },
];

const company = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                src="/logo.png"
                alt="Climb Unique Global Limited"
                width={170}
                height={94}
                className="footer-logo-image"
              />
            </Link>
            <p className="footer-brand-desc">
              Your trusted partner for clearing, forwarding, and logistics
              services across all Nigerian ports of entry.
            </p>
            <p className="footer-rc">RC No: 7373467 · Clearing & Forwarding Agent</p>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              {company.map((c) => (
                <li key={c.href}>
                  <Link href={c.href}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={14} className="fc-icon" />
                <span>17 Commercial Road, Apapa, Lagos</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={14} className="fc-icon" />
                <div>
                  <div>08032309481</div>
                  <div>08052240228</div>
                  <div>08111156198</div>
                </div>
              </div>
              <div className="footer-contact-item">
                <Mail size={14} className="fc-icon" />
                <a href="mailto:climbuniqueltd@gmail.com">climbuniqueltd@gmail.com</a>
              </div>
              <div className="footer-contact-item">
                <Monitor size={14} className="fc-icon" />
                <span>climbuniqueltd</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Climb Unique Global Limited. All rights reserved.</p>
          <p>Apapa, Lagos, Nigeria · RC No: 7373467</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg2);
          border-top: 1px solid var(--border2);
          padding: 3.5rem 2rem 2rem;
        }
        .footer-inner { max-width: 1200px; margin: 0 auto; }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 2.5rem;
        }
        .footer-logo {
          display: flex; align-items: center;
          margin-bottom: 0.85rem; text-decoration: none;
        }
        .footer-logo-image {
          height: 52px;
          width: auto;
          object-fit: contain;
        }
        .footer-brand-desc {
          font-size: 0.85rem; color: var(--text3); line-height: 1.7;
          font-weight: 300; max-width: 280px; margin-bottom: 0.6rem;
        }
        .footer-rc { font-size: 0.72rem; color: var(--text3); }
        .footer-col h4 {
          font-size: 0.8rem; font-weight: 700; color: var(--text);
          margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.06em;
        }
        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 0.55rem; }
        .footer-col ul li a {
          font-size: 0.85rem; color: var(--text3);
          transition: color 0.2s; text-decoration: none;
        }
        .footer-col ul li a:hover { color: var(--text); }
        .footer-contact-list { display: flex; flex-direction: column; gap: 0.75rem; }
        .footer-contact-item { display: flex; gap: 8px; align-items: flex-start; font-size: 0.8rem; color: var(--text3); }
        .footer-contact-item a { color: var(--text3); transition: color 0.2s; text-decoration: none; }
        .footer-contact-item a:hover { color: var(--text); }
        .fc-icon { color: var(--accent); margin-top: 2px; flex-shrink: 0; }
        .footer-bottom {
          border-top: 1px solid var(--border2); padding-top: 1.5rem;
          display: flex; align-items: center; justify-content: space-between;
          flex-wrap: wrap; gap: 0.5rem;
          font-size: 0.78rem; color: var(--text3);
        }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
          .footer-brand { grid-column: 1 / -1; }
        }
        @media (max-width: 500px) {
          .footer { padding: 2.5rem 1.25rem 1.5rem; }
          .footer-grid { grid-template-columns: 1fr; gap: 1.75rem; }
          .footer-brand { grid-column: auto; }
          .footer-bottom { flex-direction: column; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
