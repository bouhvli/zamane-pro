/**
 * The facts on the legal pages that only the provider can supply (D73). Fill each in once, here: /privacy, /terms and
 * /legal all read it, and show a highlighted [placeholder] while it is null. Set LEGAL_UPDATED (LegalPage.tsx) too.
 */
interface LegalFacts {
  /** A person's name, or the company name with its legal form. */
  name: string | null;
  address: string | null;
  email: string | null;
  /** Company or VAT number. `false` when Zamane isn't run by a business: the row then goes away. */
  companyNumber: string | false | null;
  /** The country whose law governs the terms, as in "the law of …". */
  country: string | null;
  /** The authority that supervises the provider. */
  authority: string | null;
  /** Neon's history window: 6 hours on Free, 1 day by default on paid plans (project settings show it). */
  backups: string | null;
  /** Vercel's runtime logs: 1 hour on Hobby (D56), 1 day on Pro. Change it with the plan. */
  logs: string | null;
}

export const LEGAL: LegalFacts = {
  name: null,
  address: "Center Ounagha, 44000 Essaouira, Morocco",
  email: "Bouhali.hamza.2@gmail.com",
  companyNumber: false,
  country: "Morocco",
  authority:
    "Morocco's CNDP (Commission nationale de contrôle de la protection des données à caractère personnel, www.cndp.ma)",
  backups: "6 hours",
  logs: "1 hour",
};
