import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { setTitle } from "../lib/announce.ts";
import { LEGAL } from "../lib/legal-facts.ts";
import { focusHeading, useArrival } from "../lib/nav.ts";
import { AuthShell, PageHead } from "./AuthShell.tsx";

/**
 * The frame of the three legal pages (Privacy, Terms, Legal notice, D73): the signed-out header with the lockup, a
 * wider reading column (legal.css), the date it was last changed, and links between the three at the end.
 * Open to everyone, signed in or not: Create account, Profile and the landing page all link here.
 */

/** When the texts last changed. Change it with the texts, and tell people in the app before a significant change. */
export const LEGAL_UPDATED = { iso: "2026-12-24", label: "24 December 2026" };

const PAGES = [
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/legal", label: "Legal notice" },
] as const;

export function LegalPage({
  route,
  title,
  lede,
  children,
}: {
  route: "privacy" | "terms" | "notice";
  title: string;
  lede: ReactNode;
  children: ReactNode;
}) {
  useArrival((first) => {
    setTitle(title);
    if (!first) focusHeading();
  });
  const here = `/${route === "notice" ? "legal" : route}`;
  return (
    <AuthShell route={`legal-${route}`}>
      <article className="legal">
        <PageHead title={title} className="has-lede" />
        <p className="legal-updated">
          Last updated <time dateTime={LEGAL_UPDATED.iso}>{LEGAL_UPDATED.label}</time>
        </p>
        <p className="lede">{lede}</p>
        {children}
      </article>
      <nav className="legal-nav" aria-label="Legal">
        <ul>
          {PAGES.map((p) => (
            <li key={p.to}>
              <Link to={p.to} aria-current={p.to === here ? "page" : undefined}>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link className="legal-home" to="/">
          Back to Zamane
        </Link>
      </nav>
    </AuthShell>
  );
}

const MISSING: Record<keyof typeof LEGAL, string> = {
  name: "provider name",
  address: "postal address",
  email: "contact email",
  companyNumber: "company or VAT number",
  country: "country",
  authority: "data protection authority",
  backups: "backup retention period",
  logs: "log retention period",
};

/** A fact from lib/legal-facts.ts. While it is missing it shows highlighted, so it can't ship unnoticed. */
export function Fact({ of }: { of: keyof typeof LEGAL }) {
  const value = LEGAL[of];
  if (!value) return <mark className="legal-fill">[{MISSING[of]}]</mark>;
  return of === "email" ? <a href={`mailto:${value}`}>{value}</a> : <>{value}</>;
}
