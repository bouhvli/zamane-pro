import { createFileRoute, Link } from "@tanstack/react-router";
import { Fill, LegalPage } from "../components/LegalPage.tsx";

/**
 * Terms of use, D73. Plain-language consumer terms for a free service. Nothing here may promise what the app doesn't
 * do (no live sync before Phase 5), and the liability section must keep the carve-outs EU consumer law requires.
 * A draft for legal review: the <Fill> marks are facts only the provider can supply.
 */
export const Route = createFileRoute("/terms")({ component: Terms });

function Terms() {
  return (
    <LegalPage
      route="terms"
      title="Terms of use"
      lede="These terms are the agreement between you and us when you use Zamane. We've kept them short and plain. By creating an account, you agree to them."
    >
      <h2>Who we are</h2>
      <p>
        Zamane is run by <Fill>provider name</Fill>, <Fill>postal address</Fill> (&ldquo;we&rdquo;). You can reach us at{" "}
        <Fill>contact email</Fill>. More details are in the <Link to="/legal">legal notice</Link>.
      </p>

      <h2>What Zamane is</h2>
      <p>
        Zamane is a private space for two people to keep savings goals, trips and a shopping list together. It is free
        to use and has no ads. We may improve or change it over time. We work to keep it running, but we can&apos;t
        promise it will always be available or free of errors.
      </p>

      <h2>Not a bank, not financial advice</h2>
      <p>
        Zamane records the amounts you type in. It doesn&apos;t hold, move or invest money, it isn&apos;t a bank or
        payment service, and nothing in it is financial advice. The totals are only as accurate as what you and your
        partner enter.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>You must be 16 or over.</li>
        <li>One account is for one person. Use your real first name and an email address you can open.</li>
        <li>
          Keep your password to yourself. If you think someone else has it, change it, and sign out your other devices
          from Profile.
        </li>
      </ul>

      <h2>Your space and your partner</h2>
      <ul>
        <li>A space holds exactly two people: the one who creates it, and the one who joins with its code.</li>
        <li>Your partner sees everything in the space, including what you added.</li>
        <li>
          If one of you leaves or deletes their account, the other keeps the space and everything in it. When the last
          person leaves, the space is deleted.
        </li>
      </ul>

      <h2>What you put in</h2>
      <ul>
        <li>
          What you add stays yours. You allow us to store it and show it to you and your partner, only to run Zamane.
        </li>
        <li>
          Only upload photos and text you have the right to share, and nothing illegal. You are responsible for what you
          add.
        </li>
        <li>Keep your own copy of anything that matters to you: you can export your data from Profile at any time.</li>
      </ul>

      <h2>Fair use</h2>
      <p>Don&apos;t:</p>
      <ul>
        <li>break the law or anyone else&apos;s rights through Zamane;</li>
        <li>try to get into accounts or spaces that aren&apos;t yours, or test, overload or attack the service;</li>
        <li>use bots or scripts to access it, or copy, resell or rebuild it.</li>
      </ul>

      <h2>Ending</h2>
      <ul>
        <li>You can delete your account at any time, from Profile.</li>
        <li>
          We may suspend or close an account that seriously or repeatedly breaks these terms. Where we reasonably can,
          we&apos;ll tell you first and say why.
        </li>
        <li>
          If we decide to shut Zamane down, we&apos;ll tell you at least 30 days before, so you can export your data.
        </li>
      </ul>

      <h2>Liability</h2>
      <p>
        Zamane is free, and we provide it as it is. As far as the law allows, we aren&apos;t liable for indirect losses,
        or for losses caused by events outside our reasonable control.
      </p>
      <p>
        Nothing in these terms limits our liability for death or personal injury caused by our negligence, for fraud,
        for harm we cause on purpose or through gross negligence, or any other liability that the law doesn&apos;t allow
        us to limit. Nothing in them takes away your rights as a consumer.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        If we change these terms in a way that matters, we&apos;ll tell you in the app at least 30 days before the
        change applies. If you don&apos;t agree, you can delete your account before then.
      </p>

      <h2>Law and disputes</h2>
      <p>
        These terms are governed by the law of <Fill>country</Fill>. If you live in the EU, you also keep the protection
        of the mandatory consumer law of the country where you live, and you can bring a claim in its courts. If
        something goes wrong, write to us first at <Fill>contact email</Fill>: we&apos;ll try to put it right.
      </p>
    </LegalPage>
  );
}
