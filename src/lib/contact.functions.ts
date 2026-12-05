import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    // Bots fill the hidden field; accept silently without storing anything.
    if (data.website !== "") return { ok: true as const };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      company: data.company || null,
      service: data.service,
      project_description: data.projectDescription,
      budget: data.budget || null,
      message: data.message || null,
    });
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      throw new Error("Could not save your message");
    }
    return { ok: true as const };
  });
