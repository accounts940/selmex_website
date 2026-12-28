import { company, siteUrl, telHref, waHref } from "@/lib/content";

/**
 * Enquiry emails, sent through Resend (https://resend.com — free tier: 3,000 emails/month).
 *
 * .env.local / Vercel environment variables:
 *   RESEND_API_KEY      re_xxx…                          (required for any email)
 *   ENQUIRY_ALERT_TO    optional, comma separated        (who gets the new-enquiry alert; default: company.enquiryEmails in lib/content.ts)
 *   ENQUIRY_FROM        Selmex Website <enquiry@foamtapes.in>   (must be on a domain verified in Resend)
 *   ENQUIRY_AUTOREPLY   true                             (send the customer a thank-you email)
 */

export type Lead = {
  name: string;
  company?: string | null;
  /** a customer gives an email, a phone number or both; the missing one is "" */
  email: string;
  phone: string;
  buyer_type?: string | null;
  product?: string | null;
  industry?: string | null;
  country?: string | null;
  quantity?: string | null;
  message?: string | null;
  source_page?: string | null;
  lead_source?: string | null;
};

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const NAVY = "#2e3192";
const RED = "#e1232b";

function shell(inner: string, preheader: string) {
  return `<!doctype html><html><body style="margin:0;background:#f5f6f9;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#0e1330">
<span style="display:none;max-height:0;overflow:hidden">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f6f9;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e3e6ee">
<tr><td style="background:linear-gradient(135deg,#10124a,#191c68 55%,${NAVY});background-color:#191c68;padding:22px 28px">
<img src="${siteUrl}/images/og/logo.png" width="150" alt="Selmex" style="display:block;background:#fff;border-radius:8px;padding:6px 10px">
</td></tr>
<tr><td style="height:4px;background:${RED}"></td></tr>
${inner}
<tr><td style="padding:18px 28px;background:#f5f6f9;color:#586079;font-size:12px;line-height:1.6">
${esc(company.name)} · ${esc(company.offices[0].address)}<br>Plant: ${esc(company.offices[1].address)}
</td></tr>
</table></td></tr></table></body></html>`;
}

function row(label: string, value: unknown) {
  if (!value) return "";
  return `<tr><td style="padding:9px 0;color:#586079;font-size:13px;width:150px;vertical-align:top">${esc(label)}</td>
<td style="padding:9px 0;font-size:15px;color:#0e1330">${esc(value).replace(/\n/g, "<br>")}</td></tr>`;
}

function button(href: string, text: string, bg: string) {
  return `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:#fff;text-decoration:none;font-weight:600;font-size:14px;padding:11px 18px;border-radius:7px;margin:4px 8px 4px 0">${esc(text)}</a>`;
}

/** Alert to the Selmex sales team */
export function alertEmail(l: Lead) {
  const digits = l.phone.replace(/[^\d]/g, "");
  const wa = digits.length >= 10 ? `https://wa.me/${digits.length === 10 ? "91" + digits : digits}` : "";
  const source = (() => {
    try {
      const s = l.lead_source ? (JSON.parse(l.lead_source) as Record<string, string>) : {};
      return Object.entries(s).map(([k, v]) => `${k}: ${v}`).join(" · ");
    } catch {
      return l.lead_source || "";
    }
  })();

  const subject = `New enquiry: ${l.product || "General"} — ${l.name}${l.company ? ` (${l.company})` : ""}`;
  const html = shell(
    `<tr><td style="padding:26px 28px 6px">
<div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${RED};font-weight:700">New website enquiry</div>
<div style="font-size:22px;font-weight:700;color:#10124a;margin-top:6px">${esc(l.name)}${l.company ? ` · ${esc(l.company)}` : ""}</div>
<div style="margin-top:16px">
${l.email ? button(`mailto:${l.email}?subject=${encodeURIComponent("Re: your enquiry — Selmex Industries")}`, "Reply by email", NAVY) : ""}
${wa ? button(wa, "WhatsApp", "#25D366") : ""}
${l.phone ? button(`tel:${l.phone.replace(/[^\d+]/g, "")}`, "Call", "#10124a") : ""}
</div></td></tr>
<tr><td style="padding:10px 28px 22px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e3e6ee">
${row("Product", l.product)}${row("Quantity", l.quantity)}${row("Industry", l.industry)}${row("Buyer type", l.buyer_type)}
${row("Email", l.email)}${row("Phone", l.phone)}${row("City / Country", l.country)}${row("Requirement", l.message)}
${row("Sent from page", l.source_page ? siteUrl + l.source_page : "")}${row("Came from", source)}
</table></td></tr>`,
    `${l.product || "Enquiry"} · ${l.quantity || ""} · ${l.country || ""}`,
  );
  const text = [
    "New website enquiry",
    `Name: ${l.name}`,
    l.company && `Company: ${l.company}`,
    l.email && `Email: ${l.email}`,
    l.phone && `Phone: ${l.phone}`,
    l.product && `Product: ${l.product}`,
    l.quantity && `Quantity: ${l.quantity}`,
    l.industry && `Industry: ${l.industry}`,
    l.buyer_type && `Buyer type: ${l.buyer_type}`,
    l.country && `City/Country: ${l.country}`,
    l.message && `Requirement: ${l.message}`,
    l.source_page && `Page: ${siteUrl}${l.source_page}`,
    source && `Came from: ${source}`,
  ]
    .filter(Boolean)
    .join("\n");
  return { subject, html, text };
}

/** Thank-you email to the customer */
export function autoReplyEmail(l: Lead) {
  const first = l.name.split(/\s+/)[0];
  const subject = "We've received your enquiry — Selmex Industries";
  const html = shell(
    `<tr><td style="padding:28px 28px 8px">
<div style="font-size:22px;font-weight:700;color:#10124a">Thank you, ${esc(first)}.</div>
<p style="font-size:15px;line-height:1.65;color:#36405a;margin:14px 0 0">We've received your enquiry${l.product ? ` for <strong>${esc(l.product)}</strong>` : ""}. Our sales team will review your requirement and get back to you with pricing, usually within one business day.</p>
<p style="font-size:15px;line-height:1.65;color:#36405a;margin:14px 0 0">Need it faster? Reach us directly:</p>
<div style="margin-top:14px">
${button(waHref(`Hello Selmex, I just sent an enquiry${l.product ? ` for ${l.product}` : ""}.`), "WhatsApp us", "#25D366")}
${button(telHref(company.phone), `Call ${company.phone}`, NAVY)}
</div></td></tr>
<tr><td style="padding:14px 28px 24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e3e6ee">
<tr><td colspan="2" style="padding:12px 0 2px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#586079;font-weight:700">Your enquiry</td></tr>
${row("Product", l.product)}${row("Quantity", l.quantity)}${row("Requirement", l.message)}
</table>
<p style="margin:18px 0 0">${button(`${siteUrl}/selmex-catalogue.pdf`, "Download our catalogue", RED)}</p>
</td></tr>`,
    "Our sales team will get back to you shortly.",
  );
  const text = `Thank you, ${first}.\n\nWe've received your enquiry${l.product ? ` for ${l.product}` : ""}. Our sales team will get back to you with pricing, usually within one business day.\n\nWhatsApp: ${waHref("Hello Selmex")}\nPhone: ${company.phone}\nCatalogue: ${siteUrl}/selmex-catalogue.pdf\n\n${company.name}`;
  return { subject, html, text };
}

async function send(to: string[], mail: { subject: string; html: string; text: string }, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM || "Selmex Website <onboarding@resend.dev>";
  if (!key || to.length === 0) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject: mail.subject, html: mail.html, text: mail.text, reply_to: replyTo }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) console.error("[enquiry] email failed", res.status, await res.text().catch(() => ""));
  return res.ok;
}

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY);

/** Sends the team alert (+ optional customer thank-you). Never throws. Returns true if the alert went out. */
export async function sendEnquiryEmails(l: Lead) {
  const to = (process.env.ENQUIRY_ALERT_TO || company.enquiryEmails.join(","))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  try {
    const [alert] = await Promise.all([
      send(to, alertEmail(l), l.email || undefined),
      process.env.ENQUIRY_AUTOREPLY === "true" && l.email ? send([l.email], autoReplyEmail(l), to[0]) : Promise.resolve(false),
    ]);
    return alert;
  } catch (e) {
    console.error("[enquiry] email error", e);
    return false;
  }
}
