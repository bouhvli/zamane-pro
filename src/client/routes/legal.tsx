import { createFileRoute, Link } from "@tanstack/react-router";
import { Fill, LegalPage } from "../components/LegalPage.tsx";

/**
 * Legal notice (the provider identification the EU e-commerce rules require of any online service, free ones
 * included), D73. A draft for legal review: the <Fill> marks are facts only the provider can supply.
 */
export const Route = createFileRoute("/legal")({ component: LegalNotice });

function LegalNotice() {
  return (
    <LegalPage route="notice" title="Legal notice" lede="Who runs Zamane, and how to reach us.">
      <h2>Provider</h2>
      <dl>
        <div>
          <dt>Name</dt>
          <dd>
            <Fill>provider name, or company name and legal form</Fill>
          </dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>
            <Fill>postal address</Fill>
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <Fill>contact email</Fill>
          </dd>
        </div>
        <div>
          <dt>Company number</dt>
          <dd>
            <Fill>company or VAT number, if Zamane is run by a business; otherwise remove this row</Fill>
          </dd>
        </div>
      </dl>

      <h2>Hosting</h2>
      <p>
        The app is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States, on servers in
        Frankfurt, Germany.
      </p>

      <h2>Your data</h2>
      <p>
        How we handle personal data is explained in <Link to="/privacy">How we handle your data</Link>. The rules for
        using Zamane are in the <Link to="/terms">Terms of use</Link>.
      </p>

      <h2>Credits</h2>
      <p>
        Type: Young Serif and Figtree, both under the SIL Open Font License, served from our own servers. The star
        pattern is drawn from traditional Moroccan zellige.
      </p>
    </LegalPage>
  );
}
