import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = {
  name: "Ada Obi",
  email: "ada@example.com",
  company: "",
  service: "Data Analytics",
  projectDescription: "Monthly sales reporting",
  budget: "",
  message: "",
  website: "",
};

describe("contact form rules", () => {
  it("accepts a message with only the required fields", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a missing name, service or project description", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, service: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, projectDescription: "" }).success).toBe(false);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects over-long input", () => {
    expect(contactSchema.safeParse({ ...valid, message: "x".repeat(2001) }).success).toBe(false);
  });
});
