"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE } from "@/config/alpha-human";
import { IconClose, IconMenu } from "./icons";

const NAV = [
  { href: "/alphahumantraining/trainings", label: "Trainings" },
  { href: "/alphahumantraining/about", label: "About Libni" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the phone menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const active = (href: string) => path?.startsWith(href);

  return (
    <header
      // No backdrop-blur while the phone menu is open: it would trap the fixed menu inside the header.
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        open
          ? "bg-ah-cream shadow-[0_1px_0_#e8e0d2]"
          : scrolled
            ? "bg-ah-cream/95 shadow-[0_1px_0_#e8e0d2] backdrop-blur"
            : "bg-ah-cream"
      }`}
    >
      <div className="ah-wrap flex h-[72px] items-center justify-between gap-6 md:h-[84px]">
        <Link href="/alphahumantraining" aria-label="Alpha Human Training and Coaching, home" onClick={() => setOpen(false)}>
          <Image
            src="/alphahuman/alpha-human-horizontal-color.svg"
            alt="Alpha Human"
            width={716}
            height={210}
            priority
            className="h-[38px] w-auto md:h-[44px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-ah-bronze ${
                active(n.href) ? "text-ah-bronze" : ""
              }`}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={SITE.appUrl}
            className="font-ah-display text-[12px] font-semibold uppercase tracking-[0.2em] text-ah-taupe transition-colors hover:text-ah-ink"
          >
            Student login
          </a>
          <Link href="/alphahumantraining/apply" className="ah-btn ah-btn-ink !min-h-[44px] !px-6">
            Apply
          </Link>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col bg-ah-cream px-5 pt-8 pb-10 md:hidden"
        >
          {[...NAV, { href: "/alphahumantraining/apply", label: "Apply" }].map((n, i) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="ah-rise border-b border-ah-sand py-5 font-ah-display text-[28px] font-light tracking-[-0.01em]"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {n.label}
            </Link>
          ))}
          <a href={SITE.appUrl} className="ah-rise mt-auto ah-btn ah-btn-line w-full" style={{ animationDelay: "200ms" }}>
            Student login
          </a>
        </nav>
      )}
    </header>
  );
}
