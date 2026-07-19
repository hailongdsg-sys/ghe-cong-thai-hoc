import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s()]{8,20}$/),
  email: z.string().trim().email().max(160).optional().or(z.literal("")),
  product: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
