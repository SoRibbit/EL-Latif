import { z } from "zod/v4";

export const materialSchema = z.object({
  name: z.string().min(1, "اسم المادة مطلوب"),
  icon: z.string().min(1, "الأيقونة مطلوبة"),
  isActive: z.boolean().default(true),
});

export type MaterialInput = z.infer<typeof materialSchema>;
