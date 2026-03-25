import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import TransportRate from "@/models/TransportRate";
import Material from "@/models/Material";
import { rateSchema } from "@/lib/validations/rate";
import { auth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    // Ensure Material model is registered for populate
    Material;

    const { searchParams } = new URL(request.url);
    const materialId = searchParams.get("materialId");
    const region = searchParams.get("region");

    const filter: Record<string, unknown> = { isActive: true };
    if (materialId) filter.materialId = materialId;
    if (region) filter.region = region;

    const rates = await TransportRate.find(filter)
      .populate("materialId", "name icon")
      .sort({ createdAt: -1 });

    const lastUpdated = rates.reduce((latest, rate) => {
      const d = new Date(rate.updatedAt);
      return d > latest ? d : latest;
    }, new Date(0));

    return NextResponse.json({
      rates,
      lastUpdated: rates.length > 0 ? lastUpdated.toISOString() : null,
    });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.role || session.user.role !== "admin") {
      return NextResponse.json({ error: "غير مصرح" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = rateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues },
        { status: 400 }
      );
    }

    await connectDB();
    const rate = await TransportRate.create(parsed.data);
    return NextResponse.json(rate, { status: 201 });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}
