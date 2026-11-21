"use client";

import { useEffect, useState } from "react";
import { BbbSeal } from "@/components/BbbSeal";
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
          ? "bg-tan/95 shadow-md backdrop-blur"
          : "bg-tan/80 backdrop-blur-sm"
      }`}
    >
      <div className="container-px flex h-16 items-center justify-between sm:h-[4.5rem]">
        <div className="flex items-center gap-3 sm:gap-4">
          <a href="#top" className="flex shrink-0 items-center" aria-label={`${siteConfig.name} home`}>
            <Logo priority className="h-8 sm:h-9" />
          </a>
          <BbbSeal />
        </div>

        <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/75 transition-colors hover:text-ocean"
            >
              {link.label}
            </a>
          ))}
          <a href={telHref} className="inline-flex items-center gap-2 text-sm font-semibold text-ink" aria-label={`Call ${siteConfig.phone}`}>
            <PhoneIcon className="h-4 w-4 text-ocean" />
            {/* Icon-only: the BBB seal took the room the number used. */}
            <span className="sr-only">{siteConfig.phone}</span>
          </a>
          <a
            href="/login"
            className="inline-flex items-center rounded-full border border-ocean/50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-ocean transition-colors hover:bg-ocean hover:text-white"
          >
            Employee Login
          </a>
          <a href="#contact" className="btn-primary">
            Free Quote
          </a>
        </nav>

        <button
          type="button"
          className="text-ink xl:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`xl:hidden ${open ? "block" : "hidden"} border-t border-ink/10 bg-tan`}>
        <nav className="container-px flex flex-col gap-1 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-ink/90 transition-colors hover:bg-cream hover:text-ocean"
            >
              {link.label}
            </a>
          ))}
          <a href={telHref} className="rounded-lg px-3 py-3 text-base font-semibold text-ink">
            Call {siteConfig.phone}
          </a>
          <a
            href="/login"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-lg border border-ocean/40 px-3 py-3 text-base font-semibold text-ocean transition-colors hover:bg-sky-soft"
          >
            Employee Login
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">
            Free Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
