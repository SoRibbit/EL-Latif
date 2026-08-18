"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { licenseGradeLabels } from "@/lib/validations/application";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

interface Application {
  _id: string;
  fullName: string;
  phone: string;
  licenseGrade: string;
  address: { governorate: string; city: string; area: string };
  status: "pending" | "reviewed" | "accepted" | "rejected";
  notes: string;
  createdAt: string;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  reviewed: "bg-blue-100 text-blue-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

export default function ApplicationsPage() {
  const t = useTranslations("admin");
  const [applications, setApplications] = useState<Application[]>([]);
  const [selected, setSelected] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  async function fetchApplications() {
    const res = await fetch("/api/applications");
    if (res.ok) {
      setApplications(await res.json());
    }
  }

  useEffect(() => {
    fetchApplications().finally(() => setLoading(false));
  }, []);

  async function updateStatus(id: string, status: string) {
    setUpdatingStatus(status);
    try {
      await fetch(`/api/applications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      await fetchApplications();
      if (selected?._id === id) {
        setSelected({ ...selected, status: status as Application["status"] });
      }
    } finally {
      setUpdatingStatus(null);
    }
  }

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-bold text-[#0f172a] mb-6">
        {t("applications")}
      </h1>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-[#e2e8f0] p-4">
                <Skeleton className="h-4 w-28 mb-2" />
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            ))
          : applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-xl border border-[#e2e8f0] p-4 cursor-pointer active:bg-[#f8fafc]"
                onClick={() => setSelected(app)}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="font-medium">{app.fullName}</p>
                  <Badge variant="secondary" className={statusColors[app.status]}>
                    {t(app.status)}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm text-[#64748b]">
                  <span dir="ltr">{app.phone}</span>
                  <span>{new Date(app.createdAt).toLocaleDateString("ar-EG")}</span>
                </div>
                <p className="text-sm text-[#64748b] mt-1">
                  {licenseGradeLabels[app.licenseGrade as keyof typeof licenseGradeLabels] || app.licenseGrade}
                </p>
              </div>
            ))}
        {!loading && applications.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد طلبات</div>
        )}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block bg-white rounded-xl border border-[#e2e8f0] overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#f8fafc]">
            <tr>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">الاسم</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">الهاتف</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">الرخصة</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("status")}</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">التاريخ</th>
              <th className="text-start px-6 py-3 text-sm font-medium text-[#64748b]">{t("actions")}</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4"><Skeleton className="h-4 w-28" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-24" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-16" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-6 w-16 rounded-full" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-4 w-20" /></td>
                    <td className="px-6 py-4"><Skeleton className="h-8 w-12" /></td>
                  </tr>
                ))
              : applications.map((app) => (
                  <tr key={app._id} className="border-t border-[#e2e8f0]">
                    <td className="px-6 py-4 font-medium">{app.fullName}</td>
                    <td className="px-6 py-4 text-sm" dir="ltr">{app.phone}</td>
                    <td className="px-6 py-4 text-sm">
                      {licenseGradeLabels[app.licenseGrade as keyof typeof licenseGradeLabels] || app.licenseGrade}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="secondary" className={statusColors[app.status]}>{t(app.status)}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#64748b]">
                      {new Date(app.createdAt).toLocaleDateString("ar-EG")}
                    </td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm" onClick={() => setSelected(app)} className="text-[#1a5fa8]">
                        عرض
                      </Button>
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
        {!loading && applications.length === 0 && (
          <div className="text-center py-8 text-[#94a3b8]">لا توجد طلبات</div>
        )}
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>تفاصيل الطلب</DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-4 mt-4">
              <div>
                <p className="text-sm text-[#64748b]">الاسم</p>
                <p className="font-medium">{selected.fullName}</p>
              </div>
              <div>
                <p className="text-sm text-[#64748b]">الهاتف</p>
                <p className="font-medium" dir="ltr">
                  {selected.phone}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#64748b]">الرخصة</p>
                <p className="font-medium">
                  {licenseGradeLabels[
                    selected.licenseGrade as keyof typeof licenseGradeLabels
                  ]}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#64748b]">العنوان</p>
                <p className="font-medium">
                  {selected.address.governorate}
                  {selected.address.city && `, ${selected.address.city}`}
                  {selected.address.area && `, ${selected.address.area}`}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#64748b] mb-2">تغيير الحالة</p>
                <div className="flex flex-wrap gap-2">
                  {(
                    ["pending", "reviewed", "accepted", "rejected"] as const
                  ).map((status) => (
                    <Button
                      key={status}
                      size="sm"
                      variant={
                        selected.status === status ? "default" : "outline"
                      }
                      onClick={() => updateStatus(selected._id, status)}
                      disabled={updatingStatus !== null}
                      className="rounded-lg"
                    >
                      {updatingStatus === status && (
                        <Spinner className="me-2" />
                      )}
                      {t(status)}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
