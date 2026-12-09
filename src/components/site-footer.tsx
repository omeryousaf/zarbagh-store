import Link from "next/link";
import type { ReactNode } from "react";

import { shopWhatsAppDigits } from "@/lib/order";

const EMAIL = "info@zarbaghpk.com";
const INSTAGRAM_HREF = "https://www.instagram.com/zarbaghfarms/";
const FACEBOOK_HREF = "https://www.facebook.com/zarbaghfarms";
const SOCIAL_HANDLE = "@zarbaghfarms";

const EXPLORE_LINKS = [
  { href: "#", label: "Our Story" },
  { href: "/shop", label: "Shop" },
  { href: "#", label: "Recipes" },
  { href: "/shipping", label: "Shipping & Returns" },
  { href: "#", label: "Contact Us" },
] as const;

const linkClass =
  "text-sm tracking-wide text-orchard transition-colors hover:text-kinnow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orchard";

function formatPkPhone(digits: string): string {
  if (digits.startsWith("92") && digits.length >= 12) {
    const local = `0${digits.slice(2)}`;
    return `${local.slice(0, 4)} ${local.slice(4)}`;
  }
  return digits;
}

function FooterNavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  if (href === "#") {
    return (
      <a href="#" className={linkClass}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {children}
    </Link>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.35" cy="6.65" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <path
        fill="currentColor"
        stroke="none"
        d="M13.4 19.4v-6.6h2.15l.32-2.45H13.4V8.7c0-.66.18-1.1 1.16-1.1h1.24V5.4A14.6 14.6 0 0 0 13.6 5.2c-2.06 0-3.47 1.22-3.47 3.47v1.68H8.3v2.45h1.83v6.6H13.4Z"
      />
    </svg>
  );
}

export function SiteFooter() {
  const whatsapp = shopWhatsAppDigits();
  const phoneDisplay = whatsapp ? formatPkPhone(whatsapp) : null;

  return (
    <footer
      id="site-footer"
      className="border-t border-border/80 bg-background text-orchard"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              aria-label="Zarbagh home"
              className="flex w-fit flex-col gap-0.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orchard"
            >
              <span className="font-display text-[1.35rem] leading-none font-semibold tracking-[0.22em] sm:text-[1.55rem]">
                ZARBAGH
              </span>
              <span className="text-[0.62rem] leading-none font-medium tracking-[0.34em] text-leaf uppercase">
                Since 1980 · Bhalwal
              </span>
            </Link>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase">
              Explore
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterNavLink href={link.href}>{link.label}</FooterNavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase">
              Get in touch
            </h2>
            <address className="mt-4 flex flex-col gap-2.5 text-sm not-italic tracking-wide text-orchard">
              <p>Qudratabad, Bhalwal, Punjab, Pakistan</p>
              {whatsapp && phoneDisplay ? (
                <p>
                  <a href={`tel:+${whatsapp}`} className={linkClass}>
                    Call
                  </a>
                  {" / "}
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  :{" "}
                  <a
                    href={`https://wa.me/${whatsapp}`}
                    className={linkClass}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {phoneDisplay}
                  </a>
                </p>
              ) : null}
              <p>
                Email:{" "}
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-[0.7rem] font-medium tracking-[0.28em] text-leaf uppercase">
              Follow
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={INSTAGRAM_HREF}
                  className={`${linkClass} inline-flex items-center gap-2`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zarbagh on Instagram"
                >
                  <InstagramIcon className="size-5" />
                  <span>{SOCIAL_HANDLE}</span>
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_HREF}
                  className={`${linkClass} inline-flex items-center gap-2`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zarbagh on Facebook"
                >
                  <FacebookIcon className="size-5" />
                  <span>{SOCIAL_HANDLE}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-border/80 pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Zarbagh Orchard & Produce. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
