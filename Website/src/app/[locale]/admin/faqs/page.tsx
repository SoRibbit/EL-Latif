"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

interface FAQ {
  _id: string;
  question: string;
  answer: string;
  order: number;
}

export default function FAQsPage() {
  const t = useTranslations("admin");
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [form, setForm] = useState({ question: "", answer: "", order: "0" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function fetchFaqs() {
    const res = await fetch("/api/faqs");
    setFaqs(await res.json());
  }

  useEffect(() => {
    fetchFaqs().finally(() => setLoading(false));
  }, []);

  async function handleSave() {
    setSaving(true);
    try {
      const body = {
        question: form.question,
        answer: form.answer,
        order: Number(form.order),
        isActive: true,
      };
      const method = editing ? "PUT" : "POST";
      const url = editing ? `/api/faqs/${editing._id}` : "/api/faqs";
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setDialogOpen(false);
      setEditing(null);
      setForm({ question: "", answer: "", order: "0" });
      await fetchFaqs();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    setDeletingId(id);
    try {
      await fetch(`/api/faqs/${id}`, { method: "DELETE" });
      await fetchFaqs();
    } finally {
      setDeletingId(null);
    }
  }

  function openEdit(faq: FAQ) {
    setEditing(faq);
    setForm({
      question: faq.question,
      answer: faq.answer,
      order: String(faq.order),
    });
    setDialogOpen(true);
  }

  function openAdd() {
    setEditing(null);
    setForm({ question: "", answer: "", order: "0" });
    setDialogOpen(true);
  }

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a]">{t("faqs")}</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={openAdd}
              className="bg-[#1a5fa8] hover:bg-[#0d3d72] rounded-xl"
            >
              <Plus size={16} className="me-2" />
              {t("addFaq")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? t("edit") : t("addFaq")}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label className="mb-2 block">السؤال</Label>
                <Input
                  value={form.question}
                  onChange={(e) =>
                    setForm({ ...form, question: e.target.value })
                  }
                  className="rounded-xl"
                />
              </div>
              <div>
                <Label className="mb-2 block">الإجابة</Label>
                <Textarea
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  className="rounded-xl min-h-[100px]"
                />
              </div>
              <div>
                <Label className="mb-2 block">الترتيب</Label>
                <Input
                  type="text"
                  inputMode="numeric"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: e.target.value.replace(/\D/g, "") })}
                  className="rounded-xl"
                  dir="ltr"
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
                <Skeleton className="h-4 w-48 mb-2" />
                <Skeleton className="h-4 w-8" />
              </div>
            ))
          : faqs.map((faq) => (
              <div key={faq._id} className="bg-white rounded-xl border border-[#e2e8f0] p-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{faq.question}</p>
                  <p className="text-sm text-[#64748b] mt-1">#{faq.order}</p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(faq)}>
                    <Pencil size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(faq._id)}
                    disabled={deletingId === faq._id}
                    className="text-red-500"
                  >
                    {deletingId === faq._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                  </Button>
                </div>
              </div>
            ))}
        {!loading && faqs.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد أسئلة شائعة</div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl border border-[#e2e8f0]">
        <table className="w-full">
          <thead className="bg-[#f8fafc]">
            <tr>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">#</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">السؤال</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4"><Skeleton className="h-4 w-8" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-48" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-8 w-20" /></td>
                  </tr>
                ))
              : faqs.map((faq) => (
                  <tr key={faq._id} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4 text-[#64748b]">{faq.order}</td>
                    <td className="px-6 py-4 font-medium">{faq.question}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(faq)}>
                          <Pencil size={16} />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(faq._id)}
                          disabled={deletingId === faq._id}
                          className="text-red-500"
                        >
                          {deletingId === faq._id ? <Spinner className="text-red-500" /> : <Trash2 size={16} />}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && faqs.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد أسئلة شائعة</div>
        )}
      </div>
    </div>
  );
}
