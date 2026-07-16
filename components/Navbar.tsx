"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/about", label: "Our Story" },
  { href: "/products", label: "Honey" },
  { href: "/health-benefits", label: "Health Benefits" },
  { href: "/where-to-buy", label: "Where to Buy" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-ivory/95 backdrop-blur">
      <div className="container-narrow flex h-20 items-center justify-between">
        <Link
          href="/"
          className="font-serif text-2xl tracking-wide text-ink"
          onClick={() => setOpen(false)}
        >
          King Mauri <span className="text-gold-dark">Honey</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-widest2 text-ink/80 transition-colors hover:text-gold-dark"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="flex h-11 w-11 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-ink" />
            <span className="block h-px w-6 bg-ink" />
            <span className="block h-px w-6 bg-ink" />
          </div>
        </button>
      </div>

      {open && (
        <nav className="border-t border-gold/20 bg-ivory md:hidden">
          <div className="container-narrow flex flex-col py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-sm uppercase tracking-widest2 text-ink/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
