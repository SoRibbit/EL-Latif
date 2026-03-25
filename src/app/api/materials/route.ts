import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Material from "@/models/Material";
import { materialSchema } from "@/lib/validations/material";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const materials = await Material.find({ isActive: true }).sort({
      name: 1,
    });
    return NextResponse.json(materials);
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
    const parsed = materialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues },
        { status: 400 }
      );
    }

    await connectDB();
    const material = await Material.create(parsed.data);
    return NextResponse.json(material, { status: 201 });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}
