import { z } from "zod/v4";

export const licenseGrades = ["first", "second", "third", "private"] as const;

export const licenseGradeLabels: Record<(typeof licenseGrades)[number], string> = {
  first: "رخصة درجة أولى",
  second: "رخصة درجة ثانية",
  third: "رخصة درجة ثالثة",
  private: "رخصة خاصة",
};

export const personalInfoSchema = z.object({
  fullName: z.string().min(3, "الاسم الكامل مطلوب (3 أحرف على الأقل)"),
  phone: z
    .string()
    .regex(/^01[0-9]{9}$/, "رقم الهاتف يجب أن يكون بصيغة 01XXXXXXXXX"),
  licenseGrade: z.enum(licenseGrades, {
    error: "يرجى اختيار درجة الرخصة",
  }),
  address: z.object({
    governorate: z.string().min(1, "المحافظة مطلوبة"),
    city: z.string().min(1, "المدينة مطلوبة"),
    area: z.string(),
  }),
});

export const truckInfoSchema = z.object({
  truckData: z.record(z.string(), z.string()).default({}),
});

export const applicationSchema = personalInfoSchema.merge(truckInfoSchema);

export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type TruckInfoInput = z.infer<typeof truckInfoSchema>;
export type ApplicationInput = z.infer<typeof applicationSchema>;
