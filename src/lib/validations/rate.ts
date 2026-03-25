import { z } from "zod/v4";

export const rateSchema = z.object({
  materialId: z.string().min(1, "المادة مطلوبة"),
  route: z.object({
    from: z.string().min(1, "نقطة الانطلاق مطلوبة"),
    to: z.string().min(1, "نقطة الوصول مطلوبة"),
  }),
  pricePerTon: z.number().positive("السعر يجب أن يكون أكبر من صفر"),
  currency: z.string().default("EGP"),
  region: z.string().min(1, "المنطقة مطلوبة"),
  whatsappMessage: z.string().default(""),
  isActive: z.boolean().default(true),
});

export type RateInput = z.infer<typeof rateSchema>;
