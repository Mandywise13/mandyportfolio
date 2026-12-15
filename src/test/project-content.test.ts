import { describe, expect, it } from "vitest";

import { projects } from "@/content/site";
import linkedinJobs from "@/assets/linkedin-job-workflow.jpg.asset.json";
import telegramCalendar from "@/assets/telegram-calendar-workflow.jpg.asset.json";
import whatsappSupport from "@/assets/whatsapp-support-workflow.png.asset.json";
import customerFeedback from "@/assets/customer-feedback-workflow.jpg.asset.json";

describe("Supplied portfolio projects", () => {
  const matches = [
    {
      title: "AI-Powered LinkedIn Job Scraper and Resume Generator",
      image: linkedinJobs.url,
      count: 12,
      technology: "Apify",
    },
    {
      title: "Telegram AI Calendar Assistant",
      image: telegramCalendar.url,
      count: 13,
      technology: "Google Calendar",
    },
    {
      title: "WhatsApp AI Customer Support Agent",
      image: whatsappSupport.url,
      count: 5,
      technology: "WhatsApp",
    },
    {
      title: "AI-Powered Customer Feedback Analysis and Email Notification",
      image: customerFeedback.url,
      count: 4,
      technology: "Zapier",
    },
  ];

  for (const match of matches) {
    it(`matches the supplied workflow and picture for ${match.title}`, () => {
      const project = projects.find((entry) => entry.title === match.title);
      expect(project?.image?.url).toBe(match.image);
      expect(project?.workflow).toHaveLength(match.count);
      expect(project?.technologies).toContain(match.technology);
    });
  }

  it("keeps the emergency rescue project featured alongside the four additions", () => {
    expect(projects).toHaveLength(5);
    expect(
      projects.find((entry) => entry.slug === "emergency-rescue-notification-system")?.featured,
    ).toBe(true);
    expect(new Set(projects.map((entry) => entry.slug)).size).toBe(5);
  });
});
