"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const sections = ["hero", ...links.map((link) => link.href.slice(1))];

      for (const id of [...sections].reverse()) {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= 120
        ) {
          setActiveSection(id);
          break;
        }
      }
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled || open
          ? "bg-deep3/95 backdrop-blur-xl border-b border-line"
          : "bg-transparent border-b border-transparent"
        }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-6xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between"
      >
        {/* Brand Identity */}
        <a
          href="#hero"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
        >
          <span className="w-10 h-10 rounded-xl border border-teal/30 bg-teal/5 flex items-center justify-center font-display font-semibold text-sm text-teal transition-all duration-300 group-hover:bg-teal group-hover:text-deep3">
            UA
          </span>

          <div className="flex flex-col">
            <span className="font-display font-medium text-ink text-[15px]">
              Uneeb Ahmed
            </span>

            <span className="text-[10px] text-muted2 tracking-wide">
              Flutter Developer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-7 text-[13px]">
          {links.map((link) => {
            const isActive =
              activeSection === link.href.slice(1);

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 transition-colors duration-300 ${isActive
                      ? "text-teal"
                      : "text-muted2 hover:text-ink"
                    }`}
                >
                  {link.label}

                  <span
                    className={`absolute bottom-0 left-0 h-px bg-teal transition-all duration-300 ${isActive ? "w-full" : "w-0"
                      }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 bg-teal text-deep3 font-medium text-[13px] rounded-lg px-5 py-2.5 transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_25px_rgba(95,227,196,0.2)]"
        >
          Let&apos;s Work Together

          <ArrowUpRight
            className="w-4 h-4"
            strokeWidth={1.8}
          />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((previous) => !previous)}
          className="lg:hidden w-10 h-10 rounded-lg border border-line flex items-center justify-center text-ink hover:border-teal hover:text-teal transition-colors"
        >
          {open ? (
            <X className="w-5 h-5" strokeWidth={1.8} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.8} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-deep3/95 backdrop-blur-xl border-t border-line px-6 pt-4 pb-6"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => {
              const isActive =
                activeSection === link.href.slice(1);

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={
                      isActive ? "location" : undefined
                    }
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-sm transition-all duration-300 ${isActive
                        ? "bg-teal/10 text-teal"
                        : "text-muted2 hover:bg-surface hover:text-teal"
                      }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-teal px-5 py-3 text-sm font-medium text-deep3 transition-all hover:brightness-110"
          >
            Let&apos;s Work Together

            <ArrowUpRight
              className="w-4 h-4"
              strokeWidth={1.8}
            />
          </a>
        </div>
      )}
    </header>
  );
}