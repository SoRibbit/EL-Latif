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
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

interface Material {
  _id: string;
  name: string;
  icon: string;
  isActive: boolean;
}

export default function MaterialsPage() {
  const t = useTranslations("admin");
  const [materials, setMaterials] = useState<Material[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Material | null>(null);
  const [form, setForm] = useState({ name: "", icon: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchMaterials() {
    const res = await fetch("/api/materials");
    setMaterials(await res.json());
  }

  useEffect(() => {
    fetchMaterials().finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setError("");
    if (!form.name.trim() || !form.icon.trim()) {
      setError("يجب ملء جميع الحقول");
      return;
    }
    setSaving(true);
    try {
      const method = editing ? "PUT" : "POST";
      const url = editing ? `/api/materials/${editing._id}` : "/api/materials";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name.trim(), icon: form.icon.trim(), isActive: true }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ? JSON.stringify(data.error) : `خطأ ${res.status}`);
        return;
      }
      setDialogOpen(false);
      setEditing(null);
      setForm({ name: "", icon: "" });
      await fetchMaterials();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    setDeletingId(id);
    try {
      await fetch(`/api/materials/${id}`, { method: "DELETE" });
      await fetchMaterials();
    } finally {
      setDeletingId(null);
    }
  }

  function openEdit(m: Material) {
    setEditing(m);
    setForm({ name: m.name, icon: m.icon });
    setDialogOpen(true);
  }

  function openAdd() {
    setEditing(null);
    setForm({ name: "", icon: "" });
    setError("");
    setDialogOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a]">{t("materials")}</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openAdd}
              className="bg-[#1a5fa8] hover:bg-[#0d3d72] rounded-xl"
            >
              <Plus size={16} className="me-2" />
              {t("addMaterial")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? t("edit") : t("addMaterial")}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="mb-2 block">اسم المادة</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label className="mb-2 block">الاسم بالإنجليزية</Label>
                <Input
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="rounded-xl"
                  placeholder="phosphate, cement, sand..."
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
                <Skeleton className="h-4 w-20" />
              </div>
            ))
          : materials.map((m) => (
              <div key={m._id} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium truncate">{m.name}</p>
                  <p className="text-[#64748b] text-sm">{m.icon}</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(m)}>
                    <Pencil size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(m._id)}
                    disabled={deletingId === m._id}
                    className="text-red-500"
                  >
                    {deletingId === m._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                  </Button>
                </div>
              </div>
            ))}
        {!loading && materials.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد مواد</div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl border border-[#e2e8f0] overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#f8fafc]">
            <tr>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">الاسم</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">الاسم بالإنجليزية</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-8 w-20" /></td>
                  </tr>
                ))
              : materials.map((m) => (
                  <tr key={m._id} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4 font-medium">{m.name}</td>
                    <td className="px-6 py-4 text-[#64748b] text-sm">{m.icon}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(m)}>
                          <Pencil size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(m._id)}
                          disabled={deletingId === m._id}
                          className="text-red-500"
                        >
                          {deletingId === m._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && materials.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد مواد</div>
        )}
      </div>
    </div>
  );
}
