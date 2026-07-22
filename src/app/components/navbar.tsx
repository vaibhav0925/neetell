"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { px } from "framer-motion";
import { NavButton } from "./NavButton";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Counselling Process" },
  { href: "/testimonials", label: "Success Stories" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/">
          <Image
            src="/logo.webp"
            alt="NEETell"
            style={{ height: 'auto' }}
            width={150}
            height={50}
            priority
          />
        </Link>
        <Link
          href="/"
          className="shrink-0 font-serif text-xl font-bold tracking-tight text-brand-teal"
        >
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 text-sm font-medium text-brand-navy/80 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-brand-teal ${
                pathname === link.href ? "text-brand-teal" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal sm:inline-flex"
          >
            Book Free Counselling
          </Link>

          <button
            className="inline-flex items-center justify-center rounded-md p-2 text-brand-navy md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2 ${
                  pathname === link.href ? "text-brand-teal" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white"
            >
              Book Free Counselling
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
