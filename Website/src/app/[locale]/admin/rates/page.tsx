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
}

interface Rate {
  _id: string;
  materialId: Material;
  route: { from: string; to: string };
  pricePerTon: number;
  region: string;
  whatsappMessage: string;
}

export default function RatesPage() {
  const t = useTranslations("admin");
  const [rates, setRates] = useState<Rate[]>([]);
  const [materials, setMaterials] = useState<Material[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Rate | null>(null);
  const [form, setForm] = useState({
    materialId: "",
    routeFrom: "",
    routeTo: "",
    pricePerTon: "",
    region: "",
    whatsappMessage: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchData() {
    const [rRes, mRes] = await Promise.all([
      fetch("/api/rates"),
      fetch("/api/materials"),
    ]);
    const rData = await rRes.json();
    setRates(rData.rates ?? []);
    setMaterials(await mRes.json());
  }

  useEffect(() => {
    fetchData().finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      const body = {
        materialId: form.materialId,
        route: { from: form.routeFrom, to: form.routeTo },
        pricePerTon: Number(form.pricePerTon),
        region: form.region,
        whatsappMessage: form.whatsappMessage,
        isActive: true,
      };
      const method = editing ? "PUT" : "POST";
      const url = editing ? `/api/rates/${editing._id}` : "/api/rates";
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setDialogOpen(false);
      setEditing(null);
      resetForm();
      await fetchData();
    } finally {
      setSaving(false);
    }
  }

  function resetForm() {
    setForm({
      materialId: "",
      routeFrom: "",
      routeTo: "",
      pricePerTon: "",
      region: "",
      whatsappMessage: "",
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    setDeletingId(id);
    try {
      await fetch(`/api/rates/${id}`, { method: "DELETE" });
      await fetchData();
    } finally {
      setDeletingId(null);
    }
  }

  function openEdit(r: Rate) {
    setEditing(r);
    setForm({
      materialId: r.materialId._id,
      routeFrom: r.route.from,
      routeTo: r.route.to,
      pricePerTon: String(r.pricePerTon),
      region: r.region,
      whatsappMessage: r.whatsappMessage,
    });
    setDialogOpen(true);
  }

  function openAdd() {
    setEditing(null);
    resetForm();
    setDialogOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a]">{t("rates")}</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openAdd}
              className="bg-[#1a5fa8] hover:bg-[#0d3d72] rounded-xl"
            >
              <Plus size={16} className="me-2" />
              {t("addRate")}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editing ? t("edit") : t("addRate")}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="mb-2 block">المادة</Label>
                <select
                  value={form.materialId}
                  onChange={(e) =>
                    setForm({ ...form, materialId: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#e2e8f0] h-10 px-3 text-sm"
                >
                  <option value="">اختر المادة</option>
                  {materials.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="mb-2 block">من</Label>
                  <Input
                    value={form.routeFrom}
                    onChange={(e) =>
                      setForm({ ...form, routeFrom: e.target.value })
                    }
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">إلى</Label>
                  <Input
                    value={form.routeTo}
                    onChange={(e) =>
                      setForm({ ...form, routeTo: e.target.value })
                    }
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="mb-2 block">السعر للطن</Label>
                  <Input
                    type="text"
                    inputMode="numeric"
                    value={form.pricePerTon}
                    onChange={(e) =>
                      setForm({ ...form, pricePerTon: e.target.value.replace(/\D/g, "") })
                    }
                    className="rounded-xl"
                    dir="ltr"
                  />
                </div>
                <div>
                  <Label className="mb-2 block">المنطقة</Label>
                  <Input
                    value={form.region}
                    onChange={(e) =>
                      setForm({ ...form, region: e.target.value })
                    }
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div>
                <Label className="mb-2 block">رسالة واتساب</Label>
                <Input
                  value={form.whatsappMessage}
                  onChange={(e) =>
                    setForm({ ...form, whatsappMessage: e.target.value })
                  }
                  className="rounded-xl"
                />
              </div>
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
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))
          : rates.map((r) => (
              <div key={r._id} className="bg-white rounded-xl border border-[#e2e8f0] p-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="font-medium">{r.materialId?.name}</p>
                    <p className="text-sm text-[#64748b]">{r.route.from} → {r.route.to}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(r)}>
                      <Pencil size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(r._id)}
                      disabled={deletingId === r._id}
                      className="text-red-500"
                    >
                      {deletingId === r._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#1a5fa8]">{r.pricePerTon} ج.م</span>
                  <span className="text-sm text-[#64748b]">{r.region}</span>
                </div>
              </div>
            ))}
        {!loading && rates.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد تعريفات</div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl border border-[#e2e8f0] overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#f8fafc]">
            <tr>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">المادة</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">المسار</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">السعر</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">المنطقة</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-32" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-16" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-8 w-20" /></td>
                  </tr>
                ))
              : rates.map((r) => (
                  <tr key={r._id} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4 font-medium">{r.materialId?.name}</td>
                    <td className="px-6 py-4 text-sm">{r.route.from} → {r.route.to}</td>
                    <td className="px-6 py-4 font-bold text-[#1a5fa8]">{r.pricePerTon} ج.م</td>
                    <td className="px-6 py-4 text-[#64748b] text-sm">{r.region}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(r)}>
                          <Pencil size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(r._id)}
                          disabled={deletingId === r._id}
                          className="text-red-500"
                        >
                          {deletingId === r._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && rates.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد تعريفات</div>
        )}
      </div>
    </div>
  );
}
