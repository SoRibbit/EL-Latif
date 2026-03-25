import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import TransportRate from "@/models/TransportRate";
import { rateSchema } from "@/lib/validations/rate";
import { auth } from "@/lib/auth";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.role || session.user.role !== "admin") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const parsed = rateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues },
        { status: 400 }
      );
    }

    await connectDB();
    const existing = await TransportRate.findById(id);
    if (!existing) {
      return NextResponse.json(
        { error: "التعريفة غير موجودة" },
        { status: 404 }
      );
    }

    // Auto-calculate trend when price changes
    const updateData: Record<string, unknown> = { ...parsed.data };
    const newPrice = parsed.data.pricePerTon;
    const oldPrice = existing.pricePerTon;

    if (newPrice !== oldPrice) {
      updateData.previousPrice = oldPrice;
      const pct = Math.abs(((newPrice - oldPrice) / oldPrice) * 100).toFixed(0) + "%";
      updateData.trend = {
        type: newPrice > oldPrice ? "up" : "down",
        percentage: pct,
      };
    } else {
      updateData.trend = { type: "stable" };
    }

    const rate = await TransportRate.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    return NextResponse.json(rate);
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.role || session.user.role !== "admin") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
    }

    const { id } = await params;
    await connectDB();
    await TransportRate.findByIdAndDelete(id);
    return NextResponse.json({ message: "تم الحذف بنجاح" });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}
