import { z } from "zod/v4";

export const faqSchema = z.object({
  question: z.string().min(1, "السؤال مطلوب"),
  answer: z.string().min(1, "الإجابة مطلوبة"),
  order: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type FAQInput = z.infer<typeof faqSchema>;
