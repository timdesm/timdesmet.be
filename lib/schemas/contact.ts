import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Invalid email address"),
  challenge: z.string().min(20, "Please share a bit more context"),
  timing: z.string().optional(),
  engagement: z.string().optional(),
});

export type ContactForm = z.infer<typeof contactSchema>;
