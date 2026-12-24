import type { Email } from "./email.ts";

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
}

interface Message {
  to: string;
  name: string;
  appUrl: string;
  subject: string;
  intro: string;
  button: { label: string; url: string };
  /** After the button: what happens next. */
  after: string;
  /** The last line. */
  close: string;
}

/** Both messages of a change of email. Same look as the reset email (light only, inline styles). */
function message(o: Message): Email {
  const name = o.name.trim() || "there";
  const text = [`Hi ${name},`, "", o.intro, "", o.button.url, "", o.after, "", o.close].join("\n");
  const logo = `${o.appUrl.replace(/\/$/, "")}/email/zamane-logo.png`;
  const url = esc(o.button.url);
  const html = `<!doctype html>
<html lang="en" dir="ltr" style="margin:0;padding:0;background:#f8f3ea;">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(o.subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f8f3ea;color:#1d2230;font-family:Figtree,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:24px;">
  <main style="display:block;max-width:560px;margin:0 auto;padding:32px 16px 48px;">
    <header style="margin:0 0 24px;"><img src="${esc(logo)}" alt="Zamane" width="139" height="40" style="display:block;height:40px;width:auto;border:0;"></header>
    <article style="background:#fffdf8;border:1px solid #e3d8c5;border-radius:20px;padding:32px 24px;">
      <p style="margin:0 0 16px;">Hi ${esc(name)},</p>
      <p style="margin:0 0 24px;">${esc(o.intro)}</p>
      <p style="margin:0 0 24px;"><a href="${url}" style="display:inline-block;min-height:24px;padding:14px 24px;background:#1d4e89;border:1px solid #1d4e89;border-radius:12px;color:#ffffff;font-weight:600;font-size:16px;line-height:24px;text-decoration:none;">${esc(o.button.label)}</a></p>
      <p style="margin:0 0 24px;">${esc(o.after)}</p>
      <p style="margin:0 0 8px;color:#5a5f6d;font-size:14px;line-height:20px;">Button not working? Copy this link into your browser:</p>
      <p dir="ltr" style="margin:0 0 24px;padding:12px;background:#efe6d6;border-radius:6px;color:#1d2230;font-family:ui-monospace,Consolas,'Courier New',monospace;font-size:13px;line-height:20px;overflow-wrap:anywhere;word-break:break-all;">${url}</p>
      <p style="margin:0;">${esc(o.close)}</p>
    </article>
  </main>
</body>
</html>`;
  return { to: o.to, subject: o.subject, text, html };
}

/** The confirmation sent to the NEW address. The address on the account changes only when this link is opened. */
export function changeEmailEmail(o: { to: string; name: string; url: string; appUrl: string }): Email {
  return message({
    ...o,
    subject: "Confirm your new Zamane email",
    intro: "Someone asked to use this address for a Zamane account. Open the link below to confirm the change.",
    button: { label: "Confirm new email", url: o.url },
    after: "Until you do, your account keeps its current email. The link expires in 1 hour.",
    close: "Didn't ask for this? Ignore this email. Nothing changes.",
  });
}

/**
 * The warning sent to the CURRENT address at the same moment. It goes out before the change, because afterwards a
 * password reset no longer reaches this address. It says the same whether or not the new address is free (D70).
 */
export function changeEmailNotice(o: { to: string; name: string; appUrl: string }): Email {
  return message({
    ...o,
    subject: "Your Zamane email is about to change",
    intro:
      "Someone signed in to your Zamane account asked to change its email address. If that was you, there's nothing to do here: open the link we sent to the new address. If it wasn't you, someone knows your password. Choose a new one now, with the link below.",
    button: { label: "Choose a new password", url: `${o.appUrl.replace(/\/$/, "")}/forgot-password` },
    after:
      "A new password signs everyone out of your account. Do it soon: once the change is confirmed, this address no longer works for your account.",
    close: "You're getting this because this address is used for a Zamane account.",
  });
}
