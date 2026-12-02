import Link from "next/link";
import { Logo } from "./Logo";
import { SUPPORT_EMAIL, SUPPORT_MAILTO_URL } from "@/lib/contact";

const links = [
  { label: "Explore stays", href: "/search" },
  { label: "Flight + stay (coming soon)", href: "/bundle" },
  { label: "Manage booking", href: "/bookings" },
  { label: "List your property", href: "/host" },
  { label: "Help centre", href: "/help" },
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

export function Footer() {
  return (
    <footer className="mt-16 bg-plum-800 pb-24 text-white xl:pb-0">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1.2fr_0.9fr] lg:gap-16">
          <div>
            <Logo tone="light" />
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-md border border-white/15 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white/70">
                Paystack secured
              </span>
              <span className="rounded-md border border-white/15 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-white/70">
                Verified stays
              </span>
            </div>
          </div>

          <div className="lg:pt-2">
            <p className="max-w-sm text-[15px] leading-relaxed text-white/80">
              Hotels, shortlets and local stays in Jos, made simpler for Nigerian
              travellers.
            </p>
            <a
              href={SUPPORT_MAILTO_URL}
              className="mt-3 inline-block text-[13px] text-white/70 transition hover:text-gold-300"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          <nav className="space-y-3 lg:pt-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-[14px] text-white/80 transition hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-6 text-[12px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 JosStay Premium. All rights reserved.</p>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
