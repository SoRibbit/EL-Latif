"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  personalInfoSchema,
  type PersonalInfoInput,
  licenseGrades,
  licenseGradeLabels,
} from "@/lib/validations/application";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Check } from "lucide-react";
import { getGovernorateOptions, getCityOptions } from "@/lib/locations";

export default function ApplicationForm() {
  const t = useTranslations("join");
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PersonalInfoInput>({
    resolver: zodResolver(personalInfoSchema),
    mode: "onBlur",
  });

  const selectedGovernorate = watch("address.governorate");

  const governorateOptions = useMemo(() => getGovernorateOptions(), []);
  const cityOptions = useMemo(
    () => (selectedGovernorate ? getCityOptions(selectedGovernorate) : []),
    [selectedGovernorate],
  );

  useEffect(() => {
    setValue("address.city", "", { shouldValidate: false });
  }, [selectedGovernorate, setValue]);

  async function onSubmit(data: PersonalInfoInput) {
    if (step === 1) {
      setStep(2);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, truckData: {} }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Submission failed:", err);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-[#f1f5f9] shadow-[0px_17px_22px_-4px_rgba(0,0,0,0.1),0px_7px_9px_-5px_rgba(0,0,0,0.1)] p-8 sm:p-12 text-center">
        <div className="w-16 h-16 bg-[#f0fdf4] rounded-full flex items-center justify-center mx-auto mb-4">
          <Check size={32} className="text-[#22c55e]" />
        </div>
        <h2 className="text-2xl font-bold text-[#0f172a] mb-2">
          {t("successTitle")}
        </h2>
        <p className="text-[#64748b]">{t("successMessage")}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#f1f5f9] shadow-[0px_17px_22px_-4px_rgba(0,0,0,0.1),0px_7px_9px_-5px_rgba(0,0,0,0.1)] overflow-hidden h-full">
      {/* Step indicator header */}
      <div className="bg-[#f8fafc] border-b border-[#f1f5f9] px-5 py-4">
        <div className="flex items-center justify-center gap-3.5">
          {/* Step 1 */}
          <div className="flex items-center gap-3.5">
            <span
              className={`text-xs font-bold ${
                step >= 1 ? "text-[#0d3d72]" : "text-[#94a3b8]"
              }`}
            >
              {t("step1")}
            </span>
            <div
              className={`w-[35px] h-[35px] rounded-full flex items-center justify-center text-sm font-bold ${
                step >= 1
                  ? "bg-[#1a5fa8] text-white"
                  : "bg-[#e2e8f0] text-[#64748b]"
              }`}
            >
              1
            </div>
          </div>

          {/* Divider */}
          <div className="w-20 sm:w-32 h-px bg-[#cbd5e1]" />

          {/* Step 2 */}
          <div className="flex items-center gap-3.5">
            <span
              className={`text-xs font-bold ${
                step >= 2 ? "text-[#0d3d72]" : "text-[#94a3b8]"
              }`}
            >
              {t("step2")}
            </span>
            <div
              className={`w-[35px] h-[35px] rounded-full flex items-center justify-center text-sm font-bold ${
                step >= 2
                  ? "bg-[#1a5fa8] text-white"
                  : "bg-[#e2e8f0] text-[#64748b]"
              }`}
            >
              2
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 1 && (
            <div className="space-y-5">
              {/* Name + Phone row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                    {t("fullName")}
                  </Label>
                  <Input
                    {...register("fullName")}
                    placeholder={t("fullNamePlaceholder")}
                    className="rounded-lg border-[#cbd5e1] h-8 text-xs"
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-[10px] mt-1">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                    {t("phone")}
                  </Label>
                  <Input
                    {...register("phone")}
                    placeholder={t("phonePlaceholder")}
                    className="rounded-lg border-[#cbd5e1] h-8 text-xs"
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-[10px] mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              {/* License Grade */}
              <div>
                <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                  {t("licenseGrade")}
                </Label>
                <Select
                  dir="rtl"
                  onValueChange={(value) => setValue("licenseGrade", value as PersonalInfoInput["licenseGrade"], { shouldValidate: true })}
                >
                  <SelectTrigger className="w-full rounded-lg border-[#cbd5e1] h-9 text-xs">
                    <SelectValue placeholder={t("licenseGradePlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {licenseGrades.map((grade) => (
                      <SelectItem key={grade} value={grade}>
                        {licenseGradeLabels[grade]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.licenseGrade && (
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.licenseGrade.message}
                  </p>
                )}
              </div>

              {/* Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                    {t("governorate")}
                  </Label>
                  <Select
                    dir="rtl"
                    onValueChange={(value) =>
                      setValue("address.governorate", value, { shouldValidate: true })
                    }
                  >
                    <SelectTrigger className="w-full rounded-lg border-[#cbd5e1] h-9 text-xs">
                      <SelectValue placeholder={t("governoratePlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      {governorateOptions.map((gov) => (
                        <SelectItem key={gov.value} value={gov.value}>
                          {gov.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.address?.governorate && (
                    <p className="text-red-500 text-[10px] mt-1">
                      {errors.address.governorate.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                    {t("city")}
                  </Label>
                  <Select
                    dir="rtl"
                    key={selectedGovernorate}
                    disabled={!selectedGovernorate}
                    onValueChange={(value) =>
                      setValue("address.city", value, { shouldValidate: true })
                    }
                  >
                    <SelectTrigger className="w-full rounded-lg border-[#cbd5e1] h-9 text-xs">
                      <SelectValue placeholder={t("cityPlaceholder")} />
                    </SelectTrigger>
                    <SelectContent>
                      {cityOptions.map((city) => (
                        <SelectItem key={city.value} value={city.value}>
                          {city.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.address?.city && (
                    <p className="text-red-500 text-[10px] mt-1">
                      {errors.address.city.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Area (optional) */}
              <div>
                <Label className="text-xs font-bold text-[#0f172a] mb-1.5 block">
                  {t("area")}
                </Label>
                <Input
                  {...register("address.area")}
                  placeholder={t("areaPlaceholder")}
                  className="rounded-lg border-[#cbd5e1] h-8 text-xs"
                />
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  className="bg-[#1a5fa8] hover:bg-[#0d3d72] text-white rounded-[10px] h-[42px] px-7 flex items-center gap-2 text-sm font-bold transition-colors"
                >
                  <span>{t("nextStep")}</span>
                  <ArrowLeft size={14} className="text-white" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-8 text-center">
                <p className="text-[#94a3b8] text-sm">
                  بيانات الشاحنة — سيتم إضافة الحقول قريباً
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="rounded-[10px] h-[42px] px-6 border border-[#e2e8f0] text-sm font-bold text-[#0f172a] hover:bg-[#f8fafc] transition-colors"
                >
                  {t("previousStep")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#1a5fa8] hover:bg-[#0d3d72] text-white rounded-[10px] h-[42px] px-8 text-sm font-bold transition-colors disabled:opacity-50"
                >
                  {submitting ? "..." : t("submitApplication")}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
