"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        {/* Logo */}
        <Link href="/" className="nav-logo">
          <Image
            src="/logo.png"
            alt="Climb Unique Global Limited"
            width={180}
            height={100}
            className="logo-image"
            priority
          />
        </Link>

        {/* Desktop links */}
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`nav-link ${pathname === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="nav-right">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="theme-btn"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}
          <Link href="/contact" className="nav-cta-wrap">
            <button className="nav-cta">Get a Quote</button>
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mobile-drawer">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`mobile-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact">
            <button className="mobile-cta">Get a Quote</button>
          </Link>
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: var(--bg);
          border-bottom: 1px solid var(--border2);
          transition: background 0.3s, box-shadow 0.3s;
        }
        .navbar.scrolled { box-shadow: var(--shadow); }
        .nav-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 2rem;
          height: 80px; display: flex; align-items: center;
          justify-content: space-between; gap: 1.5rem;
        }
        .nav-logo {
          display: flex; align-items: center;
          flex-shrink: 0; text-decoration: none;
        }
        .logo-image {
          height: 54px;
          width: auto;
          object-fit: contain;
        }
        .nav-links {
          display: flex; align-items: center; gap: 0.25rem;
          list-style: none; margin: 0; padding: 0;
        }
        .nav-link {
          font-size: 0.875rem; font-weight: 500; color: var(--text2);
          padding: 6px 12px; border-radius: 6px;
          transition: all 0.2s; text-decoration: none;
          border-bottom: 2px solid transparent;
        }
        .nav-link:hover { color: var(--text); background: var(--bg3); }
        .nav-link.active { color: var(--accent); background: var(--accent-soft); border-bottom-color: transparent; }
        .nav-right { display: flex; align-items: center; gap: 0.6rem; }
        .theme-btn {
          width: 38px; height: 38px; border-radius: 50%;
          border: 1px solid var(--border); background: var(--surface);
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          color: var(--text2); transition: all 0.2s; flex-shrink: 0;
        }
        .theme-btn:hover { background: var(--bg3); color: var(--text); }
        .nav-cta {
          padding: 9px 20px; background: var(--accent); color: white;
          border-radius: 8px; font-size: 0.85rem; font-weight: 500;
          border: none; cursor: pointer; font-family: var(--font-dm-sans);
          white-space: nowrap; transition: all 0.2s;
        }
        .nav-cta:hover { opacity: 0.88; }
        .mobile-toggle {
          width: 38px; height: 38px; border: 1px solid var(--border);
          border-radius: 8px; background: transparent; cursor: pointer;
          display: none; align-items: center; justify-content: center;
          color: var(--text);
        }
        .mobile-drawer {
          background: var(--surface); border-top: 1px solid var(--border2);
          padding: 1rem 1.5rem 1.5rem; display: flex; flex-direction: column;
        }
        .mobile-link {
          display: block; padding: 0.85rem 0; font-size: 1rem; font-weight: 500;
          color: var(--text2); border-bottom: 1px solid var(--border2);
          text-decoration: none; transition: color 0.2s;
        }
        .mobile-link:hover, .mobile-link.active { color: var(--accent); }
        .mobile-cta {
          margin-top: 1.25rem; width: 100%; padding: 13px;
          background: var(--accent); color: white; border-radius: 8px;
          font-size: 0.95rem; font-weight: 500; border: none; cursor: pointer;
          font-family: var(--font-dm-sans);
        }
        @media (max-width: 820px) {
          .nav-links, .nav-cta-wrap { display: none; }
          .mobile-toggle { display: flex; }
          .nav-inner { padding: 0 1.25rem; }
        }
        @media (max-width: 400px) {
          .logo-image { height: 32px; }
        }
      `}</style>
    </nav>
  );
}
