import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import FAQ from "@/models/FAQ";
import { faqSchema } from "@/lib/validations/faq";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    await connectDB();
    const faqs = await FAQ.find({ isActive: true }).sort({ order: 1 });
    return NextResponse.json(faqs);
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
    const parsed = faqSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues },
        { status: 400 }
      );
    }

    await connectDB();
    const faq = await FAQ.create(parsed.data);
    return NextResponse.json(faq, { status: 201 });
  } catch {
    return NextResponse.json({ error: "حدث خطأ في الخادم" }, { status: 500 });
  }
}
