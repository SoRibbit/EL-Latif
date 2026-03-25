"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const t = useTranslations("admin");
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    if (result?.error) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
      setLoading(false);
    } else {
      router.push("/ar/admin");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#e2e8f0] p-8">
        <div className="text-center mb-8">
          <Image
            src="/images/logo.svg"
            alt="اللطيف"
            width={56}
            height={56}
            className="mx-auto mb-4 h-auto"
          />
          <h1 className="text-2xl font-bold text-[#0f172a]">{t("login")}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label className="text-sm mb-2 block">{t("email")}</Label>
            <Input
              name="email"
              type="email"
              required
              className="rounded-xl h-12"
              dir="ltr"
            />
          </div>
          <div>
            <Label className="text-sm mb-2 block">{t("password")}</Label>
            <Input
              name="password"
              type="password"
              required
              className="rounded-xl h-12"
              dir="ltr"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1a5fa8] hover:bg-[#0d3d72] rounded-xl h-12"
          >
            {loading ? "..." : t("loginButton")}
          </Button>
        </form>

      </div>
    </div>
  );
}
