import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Material from "@/models/Material";
import TransportRate from "@/models/TransportRate";

export async function GET() {
  try {
    await connectDB();
    const [materialsCount, routesCount] = await Promise.all([
      Material.countDocuments({ isActive: true }),
      TransportRate.countDocuments({ isActive: true }),
    ]);
    return NextResponse.json({ materialsCount, routesCount });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}
