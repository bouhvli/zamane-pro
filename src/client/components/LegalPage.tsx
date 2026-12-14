import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { setTitle } from "../lib/announce.ts";
import { focusHeading, useArrival } from "../lib/nav.ts";
import { AuthShell, PageHead } from "./AuthShell.tsx";

/**
 * The frame of the three legal pages (Privacy, Terms, Legal notice, D73): the signed-out header with the lockup, a
 * wider reading column (legal.css), the date it was last changed, and links between the three at the end.
 * Open to everyone, signed in or not: Create account, Profile and the landing page all link here.
 */

/** When the texts last changed. Change it with the texts, and tell people in the app before a significant change. */
export const LEGAL_UPDATED = { iso: "2026-12-14", label: "14 December 2026" };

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

/**
 * A fact only the provider can supply (name, address, country…). Shown highlighted so it can't ship unnoticed;
 * `grep -rn "<Fill"` lists them all.
 */
export function Fill({ children }: { children: ReactNode }) {
  return <mark className="legal-fill">[{children}]</mark>;
}
