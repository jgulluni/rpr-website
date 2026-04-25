"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Portada", href: "#portada" },
  { label: "Radio", href: "#radio" },
];

const COLOR = "#9A8B4F";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-end">
        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="font-sans text-sm tracking-widest uppercase hover:opacity-70 transition-opacity"
              style={{ color: COLOR }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          <span className={`block w-6 h-px transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} style={{ background: COLOR }} />
          <span className={`block w-6 h-px transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} style={{ background: COLOR }} />
          <span className={`block w-6 h-px transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} style={{ background: COLOR }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-bg/95 backdrop-blur-md border-t border-border">
          <nav className="flex flex-col px-6 py-6 gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="font-sans text-sm tracking-widest uppercase text-left hover:opacity-70 transition-opacity"
                style={{ color: COLOR }}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
