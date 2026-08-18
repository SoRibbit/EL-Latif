"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

interface Admin {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

export default function AdminsPage() {
  const t = useTranslations("admin");
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchAdmins() {
    const res = await fetch("/api/admins");
    if (res.ok) setAdmins(await res.json());
  }

  useEffect(() => {
    fetchAdmins().finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError("يجب ملء جميع الحقول");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ? (typeof data.error === "string" ? data.error : JSON.stringify(data.error)) : `خطأ ${res.status}`);
        return;
      }
      setDialogOpen(false);
      setForm({ name: "", email: "", password: "" });
      await fetchAdmins();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من حذف هذا المسؤول؟")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admins/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        alert(data?.error || `خطأ ${res.status}`);
        return;
      }
      await fetchAdmins();
    } finally {
      setDeletingId(null);
    }
  }

  function openAdd() {
    setForm({ name: "", email: "", password: "" });
    setError("");
    setDialogOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a]">{t("admins")}</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openAdd}
              className="bg-[#1a5fa8] hover:bg-[#0d3d72] rounded-xl"
            >
              <Plus size={16} className="me-2" />
              {t("addAdmin")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("addAdmin")}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="mb-2 block">{t("name")}</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label className="mb-2 block">{t("email")}</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="rounded-xl"
                  dir="ltr"
                />
              </div>
              <div>
                <Label className="mb-2 block">{t("password")}</Label>
                <Input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="rounded-xl"
                  dir="ltr"
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}
              <Button
                onClick={handleSave}
                disabled={saving}
                className="w-full bg-[#1a5fa8] rounded-xl"
              >
                {saving && <Spinner className="me-2" />}
                {t("save")}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#e2e8f0] p-4">
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-4 w-36" />
              </div>
            ))
          : admins.map((admin) => (
              <div key={admin._id} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{admin.name}</p>
                  <p className="text-sm text-[#64748b] truncate" dir="ltr">{admin.email}</p>
                  <p className="text-xs text-[#94a3b8] mt-1">{new Date(admin.createdAt).toLocaleDateString("ar-EG")}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(admin._id)}
                  disabled={admins.length <= 1 || deletingId === admin._id}
                  className="text-red-500 shrink-0"
                >
                  {deletingId === admin._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                </Button>
              </div>
            ))}
        {!loading && admins.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا يوجد مسؤولين</div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl border border-[#e2e8f0]">
        <table className="w-full">
          <thead className="bg-[#f8fafc]">
            <tr>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("name")}</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("email")}</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">تاريخ الإنشاء</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-36" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-8 w-10" /></td>
                  </tr>
                ))
              : admins.map((admin) => (
                  <tr key={admin._id} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4 font-medium">{admin.name}</td>
                    <td className="px-6 py-4 text-[#64748b] text-sm" dir="ltr">{admin.email}</td>
                    <td className="px-6 py-4 text-[#64748b] text-sm">
                      {new Date(admin.createdAt).toLocaleDateString("ar-EG")}
                    </td>
                    <td className="px-6 py-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(admin._id)}
                        disabled={admins.length <= 1 || deletingId === admin._id}
                        className="text-red-500"
                      >
                        {deletingId === admin._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                      </Button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && admins.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا يوجد مسؤولين</div>
        )}
      </div>
    </div>
  );
}
