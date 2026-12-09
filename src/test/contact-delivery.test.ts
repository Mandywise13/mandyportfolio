import { describe, expect, it, vi } from "vitest";

import { buildTemplateParams, deliverContact } from "@/lib/emailjs";

const ok = () => Promise.resolve();
const fail = () => Promise.reject(new Error("down"));

describe("contact delivery", () => {
  it("counts the message as sent when either saving or emailing works", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await deliverContact(ok, ok)).toEqual({ saved: true, emailed: true });
    expect(await deliverContact(ok, fail)).toEqual({ saved: true, emailed: false });
    expect(await deliverContact(fail, ok)).toEqual({ saved: false, emailed: true });
  });

  it("fails when neither saving nor emailing works", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(deliverContact(fail, fail)).rejects.toThrow();
  });

  it("puts every answer in the email", () => {
    const params = buildTemplateParams(
      {
        name: "Ada Obi",
        email: "ada@example.com",
        company: "Obi Foods",
        service: "Data Analytics",
        projectDescription: "Monthly sales reporting",
        budget: "Small",
        message: "Call me",
        website: "",
      },
      new Date("2026-12-09T09:00:00Z"),
    );
    for (const answer of [
      "Ada Obi",
      "ada@example.com",
      "Obi Foods",
      "Data Analytics",
      "Monthly sales reporting",
      "Small",
      "Call me",
    ]) {
      expect(params["message"]).toContain(answer);
    }
    expect(params["reply_to"]).toBe("ada@example.com");
  });
});
