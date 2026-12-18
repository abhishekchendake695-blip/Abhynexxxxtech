import { SITE_EMAIL, WHATSAPP } from "../components/ui";

/** Optional: a form endpoint such as Formspree. When set, forms are POSTed as JSON and no email app is needed. */
const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();

export type Sent =
  | { mode: "sent"; reference: string }
  | { mode: "manual"; reference: string; subject: string; body: string; mailto: string; whatsapp: string | null };

const newRef = () => `ABX-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;

/**
 * Sends an enquiry without any backend of our own.
 * With VITE_FORM_ENDPOINT it is delivered to your inbox automatically.
 * Without it the visitor gets a ready-written email and WhatsApp message to send themselves.
 */
export async function sendEnquiry(kind: "quote" | "contact", fields: Record<string, string>): Promise<Sent> {
  const reference = newRef();
  const subject = kind === "quote" ? `Quote request ${reference}: ${fields.title ?? ""}`.trim() : `Website message ${reference}`;
  const body = [`Reference: ${reference}`, ...Object.entries(fields).filter(([, v]) => v && v !== "false").map(([k, v]) => `${k.replace(/_/g, " ")}: ${v}`)].join("\n");
  if (ENDPOINT) {
    const res = await fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ reference, subject, ...fields }) });
    if (!res.ok) throw new Error("Could not send right now. Please email us directly.");
    return { mode: "sent", reference };
  }
  const mailto = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsapp = WHATSAPP ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`${subject}\n\n${body}`)}` : null;
  return { mode: "manual", reference, subject, body, mailto, whatsapp };
}
