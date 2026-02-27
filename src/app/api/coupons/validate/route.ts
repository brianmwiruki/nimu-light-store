import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
    // Rate limit per IP to prevent coupon guessing
    const ip = request.headers.get("x-forwarded-for") || "anonymous";
    const limitResult = rateLimit(`coupon_val_${ip}`, {
        limit: 10,
        windowMs: 60 * 1000 // 1 minute
    });

    if (limitResult.success === false) {
        return NextResponse.json({ error: "Too many attempts. Please wait a minute." }, { status: 429 });
    }

    try {
        const { code } = await request.json();

        if (!code) return NextResponse.json({ error: "Code is required" }, { status: 400 });

        const coupon = await prisma.coupon.findUnique({
            where: { code: code.toUpperCase() }
        });

        if (!coupon) {
            return NextResponse.json({ error: "Invalid coupon code" }, { status: 404 });
        }

        if (!coupon.isActive) {
            return NextResponse.json({ error: "This coupon is no longer active" }, { status: 400 });
        }

        if (coupon.expiresAt && new Date() > new Date(coupon.expiresAt)) {
            return NextResponse.json({ error: "This coupon has expired" }, { status: 400 });
        }

        if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
            return NextResponse.json({ error: "This coupon has reached its usage limit" }, { status: 400 });
        }

        return NextResponse.json({
            success: true,
            discount: coupon.discount,
            code: coupon.code
        });
    } catch (error) {
        console.error("COUPON_VALIDATE_ERROR:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
