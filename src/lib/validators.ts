import { z } from "zod";

export const leadFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long.")
    .max(90, "Name must be under 90 characters."),
  email: z
    .string()
    .email("Please enter a valid business email address.")
    .max(120, "Email must be under 120 characters."),
  company: z
    .string()
    .min(2, "Company name is required.")
    .max(120, "Company must be under 120 characters."),
  phone: z
    .string()
    .min(7, "Phone number is required.")
    .max(24, "Phone number looks too long."),
  volume: z
    .string()
    .transform((val) => Number(val))
    .refine((val) => !Number.isNaN(val) && val >= 100, {
      message: "Monthly call volume must be 100 or more.",
    }),
  message: z
    .string()
    .min(10, "Tell us a little about your use case.")
    .max(600, "Message must stay under 600 characters."),
});

export type LeadFormInput = z.infer<typeof leadFormSchema>;
