import { z } from "zod";

// Shared by the form (browser) and the server function, so both apply the same rules.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email")
    .max(255, "Email is too long")
    .email("Please enter a valid email address"),
  company: z.string().trim().max(150, "Company name is too long"),
  service: z.string().trim().min(1, "Please choose a service").max(100),
  projectDescription: z
    .string()
    .trim()
    .min(1, "Please describe your project")
    .max(2000, "Please keep this under 2000 characters"),
  budget: z.string().trim().max(200, "Please keep this under 200 characters"),
  message: z.string().trim().max(2000, "Please keep this under 2000 characters"),
  /** Hidden field real visitors never fill in. */
  website: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
