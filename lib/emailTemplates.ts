// lib/emailTemplates.ts — company-branded customer email templates that Eli Eagle
// uses when drafting (estimate / invoice / payment). Each renders a polished HTML
// email with the company logo, the document context, an optional personalized note
// from Eli, and an invitation to leave a review. The file is identical in both
// sites; it adapts to the company automatically via siteConfig.

import { siteConfig } from "@/lib/site";
import { escapeHtml } from "@/lib/email";

export type EmailTemplateKey = "estimate" | "invoice" | "payment" | "receipt" | "scheduled";

export interface EmailTemplateCtx {
  customerName?: string | null;
  documentNumber?: string | null;
  amount?: number | null;
  currency?: string | null;
  /** Scheduling-confirmation context. */
  jobName?: string | null;
  scheduledFor?: string | null; // YYYY-MM-DD
  scheduledEnd?: string | null; // YYYY-MM-DD
  /** Job service/site address — appended to the subject line when present. */
  jobAddress?: string | null;
  /** Optional personalized line(s) from Eli, slotted into the body. */
  note?: string | null;
}

function prettyDate(s: string | null | undefined): string {
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return "";
  try {
    return new Date(`${s}T12:00:00`).toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
  } catch {
    return s;
  }
}

const IS_DC = siteConfig.domain.includes("dcsolarkc");
/** The per-company word for a `job` (DC Solar) / `event` (Mobile Mulligans). */
const SCHED_NOUN = IS_DC ? "job" : "event";
// DC Solar uses the truck-wrap palette (2026-12-08): an evergreen header with the
// cream + gold logo, a sage/gold stripe, a gold review button with dark text and a
// deep-green footer. Mobile Mulligans keeps its own gold scheme.
const BRAND = IS_DC
  ? {
      accent: "#1F4D36", // evergreen: header + links
      accentDark: "#123324", // deep: footer
      stripeTop: "#6E8F58", // sage
      stripeBottom: "#94702C", // antique gold
      buttonBg: "#C9A55C", // gold — carries dark text, never white
      buttonText: "#1F2A24",
      headerText: "#F6F0E1",
      headerSubText: "#D3E0CF",
      pageBg: "#F6F0E1",
      text: "#1F2A24",
      mutedText: "#4A5550",
      footerText: "#D3E0CF",
      footerStrong: "#F6F0E1",
      logoUrl: `${siteConfig.url}/brand/email-logo-cream-gold.png`,
      logoWidth: 200,
      logoHeight: 67,
      reviewUrl: process.env.REVIEW_URL || siteConfig.reviewUrl,
    }
  : {
      accent: "#c9a227",
      accentDark: "#0f1b22",
      stripeTop: "",
      stripeBottom: "",
      buttonBg: "#c9a227",
      buttonText: "#ffffff",
      headerText: "#ffffff",
      headerSubText: "#eaf3f7",
      pageBg: "#f4f6f8",
      text: "#1f2a33",
      mutedText: "#5a6b75",
      footerText: "#9fb2bd",
      footerStrong: "#ffffff",
      logoUrl: `${siteConfig.url}/logo.svg`,
      logoWidth: 0,
      logoHeight: 40,
      reviewUrl: process.env.REVIEW_URL || siteConfig.reviewUrl,
    };

function money(currency: string | null | undefined, n: number | null | undefined): string {
  if (n == null) return "";
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD" }).format(n);
  } catch {
    return `${currency || "USD"} ${n.toFixed(2)}`;
  }
}

interface Copy {
  subject: (ctx: EmailTemplateCtx) => string;
  lead: (ctx: EmailTemplateCtx) => string;
  reviewLine: string;
}

const COPY: Record<EmailTemplateKey, Copy> = {
  estimate: {
    subject: (c) => `Your ${siteConfig.name} estimate${c.documentNumber ? ` ${c.documentNumber}` : ""}`,
    lead: (c) =>
      `Thank you for the opportunity to earn your business. Your estimate${c.documentNumber ? ` <strong>${escapeHtml(c.documentNumber)}</strong>` : ""} is ready` +
      `${c.amount != null ? `, with an estimated total of <strong>${money(c.currency, c.amount)}</strong>` : ""}. ` +
      `We'd love the chance to work with you — just reply with any questions and we'll be glad to help.`,
    reviewLine: "Already worked with us before?",
  },
  invoice: {
    subject: (c) => `Your ${siteConfig.name} invoice${c.documentNumber ? ` ${c.documentNumber}` : ""}`,
    lead: (c) =>
      `Here is your invoice${c.documentNumber ? ` <strong>${escapeHtml(c.documentNumber)}</strong>` : ""}` +
      `${c.amount != null ? `, for <strong>${money(c.currency, c.amount)}</strong>` : ""}. ` +
      `Thank you for choosing ${escapeHtml(siteConfig.name)} — please reply if you have any questions about your invoice or payment options.`,
    reviewLine: "Happy with our work?",
  },
  payment: {
    subject: () => `Thank you for your payment — ${siteConfig.name}`,
    lead: (c) =>
      `Thank you so much for your payment${c.amount != null ? ` of <strong>${money(c.currency, c.amount)}</strong>` : ""}! ` +
      `We truly appreciate your business and the trust you've placed in ${escapeHtml(siteConfig.name)}.`,
    reviewLine: "We'd love your feedback —",
  },
  receipt: {
    subject: (c) => `Your ${siteConfig.name} receipt${c.documentNumber ? ` ${c.documentNumber}` : ""}`,
    lead: (c) =>
      `Thank you for your payment${c.amount != null ? ` of <strong>${money(c.currency, c.amount)}</strong>` : ""} — this confirms we've received it` +
      `${c.documentNumber ? `, receipt <strong>${escapeHtml(c.documentNumber)}</strong>` : ""}. ` +
      `We truly appreciate your business, and your receipt is attached for your records.`,
    reviewLine: "Thanks again for choosing us —",
  },
  scheduled: {
    subject: () => `Your ${siteConfig.name} ${SCHED_NOUN} is scheduled`,
    lead: (c) => {
      const when = prettyDate(c.scheduledFor);
      const end = prettyDate(c.scheduledEnd);
      return (
        `Great news — your ${SCHED_NOUN}${c.jobName ? ` "<strong>${escapeHtml(c.jobName)}</strong>"` : ""} is confirmed` +
        `${when ? ` for <strong>${when}</strong>` : ""}${end && end !== when ? ` through <strong>${end}</strong>` : ""}. ` +
        `We're looking forward to it! Please reply if you need to make any changes or have questions before then.`
      );
    },
    reviewLine: "Worked with us before?",
  },
};

/** Render the branded HTML (and subject) for a template + context. */
export function renderEmail(key: EmailTemplateKey, ctx: EmailTemplateCtx): { subject: string; html: string } {
  const copy = COPY[key];
  const name = (ctx.customerName ?? "").trim() || "there";
  const note = (ctx.note ?? "").trim();
  const addr = (ctx.jobAddress ?? "").trim();
  const subject = copy.subject(ctx) + (addr ? ` — ${addr}` : "");

  const logoSize = BRAND.logoWidth
    ? `width="${BRAND.logoWidth}" height="${BRAND.logoHeight}" style="width:${BRAND.logoWidth}px;height:${BRAND.logoHeight}px;display:block;border:0;"`
    : `height="${BRAND.logoHeight}" style="height:${BRAND.logoHeight}px;max-height:${BRAND.logoHeight}px;display:block;border:0;"`;
  const stripe = BRAND.stripeTop
    ? `<tr><td style="height:4px;line-height:4px;font-size:0;background:${BRAND.stripeTop};">&nbsp;</td></tr>
        <tr><td style="height:6px;line-height:6px;font-size:0;background:${BRAND.stripeBottom};">&nbsp;</td></tr>`
    : "";

  const html = `<!doctype html><html><body style="margin:0;padding:0;background:${BRAND.pageBg};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.pageBg};padding:24px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:${BRAND.text};">
        <tr>
          <td style="background:${BRAND.accent};padding:22px 28px;" align="left">
            <img src="${BRAND.logoUrl}" alt="${escapeHtml(siteConfig.name)}" ${logoSize} />
            <div style="color:${BRAND.headerText};font-size:18px;font-weight:bold;margin-top:10px;">${escapeHtml(siteConfig.name)}</div>
            <div style="color:${BRAND.headerSubText};font-size:12px;margin-top:2px;">${escapeHtml(siteConfig.tagline ?? "")}</div>
          </td>
        </tr>
        ${stripe}
        <tr>
          <td style="padding:28px;">
            <p style="font-size:15px;margin:0 0 14px;">Hi ${escapeHtml(name)},</p>
            <p style="font-size:14px;line-height:1.6;margin:0 0 14px;">${copy.lead(ctx)}</p>
            ${note ? `<p style="font-size:14px;line-height:1.6;margin:0 0 14px;">${escapeHtml(note)}</p>` : ""}
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin:18px 0;">
              <tr><td>
                <a href="${escapeHtml(BRAND.reviewUrl)}" style="background:${BRAND.buttonBg};color:${BRAND.buttonText};text-decoration:none;font-size:14px;font-weight:bold;padding:11px 20px;border-radius:8px;display:inline-block;">★ Leave us a review</a>
              </td></tr>
            </table>
            <p style="font-size:13px;color:${BRAND.mutedText};line-height:1.6;margin:0;">${copy.reviewLine} A quick review helps our small business more than you know — thank you!</p>
            <p style="font-size:14px;line-height:1.6;margin:18px 0 0;">Warm regards,<br/>The ${escapeHtml(siteConfig.name)} team</p>
          </td>
        </tr>
        <tr>
          <td style="background:${BRAND.accentDark};padding:18px 28px;color:${BRAND.footerText};font-size:12px;line-height:1.6;">
            <strong style="color:${BRAND.footerStrong};">${escapeHtml(siteConfig.name)}</strong><br/>
            ${escapeHtml(siteConfig.phone ?? "")} · <a href="mailto:${escapeHtml(siteConfig.email)}" style="color:${BRAND.footerText};">${escapeHtml(siteConfig.email)}</a><br/>
            ${escapeHtml(siteConfig.serviceArea ?? "")}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
  </body></html>`;

  return { subject, html };
}
