"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { MenuIcon, CloseIcon, PhoneIcon } from "@/components/icons";
import { navLinks, siteConfig } from "@/lib/site";

const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-evergreen/95 shadow-md shadow-deep/30 backdrop-blur"
          : "bg-evergreen/85 backdrop-blur-sm"
      }`}
    >
      <div className="container-px flex h-16 items-center justify-between sm:h-[4.5rem]">
        <a href="/#top" className="flex items-center" aria-label={`${siteConfig.name} home`}>
          <Logo priority onDark variant="wordmark" className="h-8 sm:h-9" />
        </a>

        <nav className="hidden items-center gap-6 whitespace-nowrap xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-cream/80 transition-colors hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
          <a href={telHref} className="inline-flex items-center gap-2 text-sm font-semibold text-cream">
            <PhoneIcon className="h-4 w-4 text-gold-light" />
            {siteConfig.phone}
          </a>
          <a
            href="/login"
            className="inline-flex items-center rounded-full border border-cream/35 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:border-cream hover:bg-cream hover:text-evergreen"
          >
            Employee Login
          </a>
          <a href="/#contact" className="btn-gold">
            Free Quote
          </a>
        </nav>

        <button
          type="button"
          className="text-cream xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`xl:hidden ${open ? "block" : "hidden"} border-t border-cream/15 bg-evergreen`}>
        <nav className="container-px flex flex-col gap-1 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-cream/90 transition-colors hover:bg-cream/10 hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
          <a href={telHref} className="rounded-lg px-3 py-3 text-base font-semibold text-cream">
            Call {siteConfig.phone}
          </a>
          <a
            href="/login"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-lg border border-cream/30 px-3 py-3 text-base font-semibold text-cream transition-colors hover:bg-cream/10"
          >
            Employee Login
          </a>
          <a href="/#contact" onClick={() => setOpen(false)} className="btn-gold mt-2 w-full">
            Free Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
