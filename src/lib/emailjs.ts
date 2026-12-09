import type { ContactInput } from "./contact.schema";

// EmailJS identifiers are public by design: the browser sends them with every email request.
export const emailjsConfig = {
  serviceId: "service_fgm751w",
  templateId: "template_6m8hled",
  publicKey: "fyc_hfYF88xqQ5aZC",
} as const;

const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

/**
 * Variables available to the EmailJS template. `message` carries every answer, so a template
 * that only prints {{message}} still shows the full enquiry.
 */
export function buildTemplateParams(data: ContactInput, sentAt: Date): Record<string, string> {
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    ...(data.company ? [`Company/Organization: ${data.company}`] : []),
    `Service Required: ${data.service}`,
    ...(data.budget ? [`Budget/Project Scope: ${data.budget}`] : []),
    "",
    "Project Description:",
    data.projectDescription,
    ...(data.message ? ["", "Message:", data.message] : []),
  ];
  return {
    name: data.name,
    from_name: data.name,
    email: data.email,
    from_email: data.email,
    reply_to: data.email,
    company: data.company,
    service: data.service,
    title: data.service,
    project_description: data.projectDescription,
    budget: data.budget,
    additional_message: data.message,
    message: lines.join("\n"),
    time: sentAt.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
  };
}

/** Sends the enquiry by email through EmailJS. Runs in the browser only. */
export async function sendContactEmail(data: ContactInput): Promise<void> {
  const response = await fetch(EMAILJS_SEND_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: emailjsConfig.serviceId,
      template_id: emailjsConfig.templateId,
      user_id: emailjsConfig.publicKey,
      template_params: buildTemplateParams(data, new Date()),
    }),
  });
  if (!response.ok) {
    throw new Error(`EmailJS request failed [${response.status}]: ${await response.text()}`);
  }
}

/**
 * Runs both deliveries (saving the enquiry and emailing it). The enquiry counts as sent when
 * at least one of them worked, so one channel failing never loses a visitor's message.
 */
export async function deliverContact(
  save: () => Promise<unknown>,
  email: () => Promise<unknown>,
): Promise<{ saved: boolean; emailed: boolean }> {
  const [saved, emailed] = await Promise.allSettled([save(), email()]);
  if (saved.status === "rejected") console.error("Saving the enquiry failed", saved.reason);
  if (emailed.status === "rejected") console.error("Emailing the enquiry failed", emailed.reason);
  const result = { saved: saved.status === "fulfilled", emailed: emailed.status === "fulfilled" };
  if (!result.saved && !result.emailed) throw new Error("Could not send your message");
  return result;
}
