import { createFileRoute, Link } from "@tanstack/react-router";
import { Fact, LegalPage } from "../components/LegalPage.tsx";

/**
 * Privacy notice (GDPR art. 13), D73. Every statement here must stay true of the code: what the tables hold
 * (src/worker/db/schema.ts), what leaving and deleting do (services/account.ts), the processors (ARCHITECTURE §1).
 * Change this page in the same commit as any change to what is collected, kept or shared.
 * A draft for legal review: the facts only the provider can supply are in lib/legal-facts.ts.
 */
export const Route = createFileRoute("/privacy")({ component: Privacy });

function Privacy() {
  return (
    <LegalPage
      route="privacy"
      title="How we handle your data"
      lede="Zamane is a private space for two people. What you put in it is for you and your partner. We keep only what we need to run it, we don't show ads, and we don't sell or share your data for anyone's marketing."
    >
      <h2>Who is responsible</h2>
      <p>
        Zamane is run by <Fact of="name" />, <Fact of="address" />. We are the controller of your personal data. For
        anything about your data, write to <Fact of="email" />.
      </p>

      <h2>What we collect</h2>
      <h3>Your account</h3>
      <ul>
        <li>Your first name, as the app shows it to your partner.</li>
        <li>Your email address, to sign you in and to send you password-reset and email-change messages.</li>
        <li>Your password, stored only as a one-way hash. We can&apos;t read it.</li>
      </ul>
      <h3>Your space</h3>
      <ul>
        <li>The space&apos;s name, currency, time zone and invite code.</li>
        <li>
          Everything you two add: goals and the amounts you put toward them, notes, trips (dates, places, plans,
          checklists, budgets), shopping items, and photos you upload.
        </li>
        <li>Who added, ticked or completed each thing, so you can both see it.</li>
      </ul>
      <h3>Keeping you signed in and safe</h3>
      <ul>
        <li>
          For each device you sign in on: a sign-in cookie, plus the IP address and a description of the browser and
          device. This lets you stay signed in and sign out other devices.
        </li>
        <li>
          Counters that limit repeated tries at signing in, signing up, resetting a password and joining a space. They
          are stored as one-way hashes. Each lasts an hour at most, and is deleted the next time anyone makes such a
          try.
        </li>
        <li>
          Technical logs kept by our hosting provider (such as IP address, time and the page or request), for running
          and securing the service. They are kept for <Fact of="logs" />.
        </li>
      </ul>
      <h3>On your device only</h3>
      <p>
        Your theme and logo choice, a copy of your space and its photos so you can read it offline, forms you
        haven&apos;t finished, and changes waiting to be sent. When you sign out, everything but the theme and logo
        choice is deleted from the device.
      </p>
      <h3>What we don&apos;t do</h3>
      <p>
        No ads, no analytics or tracking tools, no selling your data, and no profiling. We don&apos;t read your space
        except when you ask us for help or the law requires it.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>
          <strong>To provide Zamane to you</strong> (your account, your space, the emails you ask for). The legal basis
          is the contract between us: the <Link to="/terms">Terms</Link> (GDPR article 6(1)(b)).
        </li>
        <li>
          <strong>To keep the service secure</strong> (sign-in records, rate limits, technical logs). The legal basis is
          our legitimate interest in protecting your account and the service from abuse (article 6(1)(f)).
        </li>
        <li>
          <strong>To meet legal obligations</strong>, when the law requires us to keep or disclose something (article
          6(1)(c)).
        </li>
      </ul>

      <h2>Your partner</h2>
      <p>
        Your partner sees your first name and everything in your shared space, including what you added. That is the
        point of Zamane. Your email address and password are never shown to them.
      </p>

      <h2>Who helps us run it</h2>
      <p>These providers process data for us, only on our instructions, under data processing agreements:</p>
      <ul>
        <li>
          <strong>Vercel</strong> hosts the app and its server (server region: Frankfurt, Germany).
        </li>
        <li>
          <strong>Neon</strong> stores the database, on Amazon Web Services servers in Frankfurt, Germany.
        </li>
        <li>
          <strong>Cloudinary</strong> stores and delivers the photos you upload.
        </li>
        <li>
          <strong>Resend</strong> sends the password-reset and email-change emails.
        </li>
      </ul>
      <p>
        Some of these companies are based in the United States or use servers outside the European Economic Area. Where
        data leaves the EEA, it is protected by the EU-US Data Privacy Framework or the European Commission&apos;s
        standard contractual clauses.
      </p>
      <p>We don&apos;t share your data with anyone else, unless the law requires it.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Your account and your space: for as long as you have them.</li>
        <li>A sign-in on a device: until you sign out, or after 7 days without use.</li>
        <li>
          <strong>If you delete your account:</strong> your account and sign-ins are deleted straight away. If your
          partner stays, the space stays with them, and what you added is kept there under &ldquo;Former partner&rdquo;.
          If you were the last one in the space, the space and everything in it are deleted, photos included.
        </li>
        <li>
          <strong>If you leave a space</strong> and your partner stays, the same applies: the space and what you added
          stay with them. Your account stays.
        </li>
        <li>
          Our database host keeps backups for <Fact of="backups" />; deleted data disappears from them after that.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>You can do most of this yourself, in the app, on Profile:</p>
      <ul>
        <li>
          <strong>Get a copy of your data</strong> (access and portability): Your data, Export.
        </li>
        <li>
          <strong>Correct it</strong>: change your name and email on Profile, and edit anything in your space.
        </li>
        <li>
          <strong>Delete it</strong>: Your data, Delete your account.
        </li>
      </ul>
      <p>
        You can also object to how we use your data, or ask us to restrict it, by writing to <Fact of="email" />. We
        answer within one month.
      </p>
      <p>
        If you think we have handled your data wrongly, you can complain to a data protection authority: ours is{" "}
        <Fact of="authority" />, or the one where you live.
      </p>

      <h2>Cookies</h2>
      <p>
        Zamane uses only the cookies it needs to keep you signed in. They aren&apos;t used for tracking, so we
        don&apos;t ask for consent. There are no third-party cookies.
      </p>

      <h2>Age</h2>
      <p>Zamane is for people aged 16 and over. Don&apos;t create an account if you are younger.</p>

      <h2>Security</h2>
      <p>
        Connections are encrypted, passwords are hashed, each space&apos;s data is kept apart from every other
        space&apos;s, and a password reset signs you out everywhere. If a breach puts your data at risk, we will tell
        the authority and, where the law requires, you.
      </p>

      <h2>Changes to this notice</h2>
      <p>
        If we change how we handle your data in a way that matters, we&apos;ll tell you in the app before it applies.
        The date at the top shows when this page last changed.
      </p>
    </LegalPage>
  );
}
