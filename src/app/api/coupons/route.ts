import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const coupons = await prisma.coupon.findMany({
            orderBy: { createdAt: "desc" }
        });
        return NextResponse.json(coupons);
    } catch (error) {
        console.error("COUPON_GET_ERROR:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { code, discount, isActive, expiresAt, usageLimit, referralName } = await request.json();

        if (!code || isNaN(discount)) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const coupon = await prisma.coupon.create({
            data: {
                code: code.toUpperCase(),
                discount,
                isActive: isActive !== undefined ? isActive : true,
                referralName: referralName || null,
                expiresAt: expiresAt ? new Date(expiresAt) : null,
                usageLimit: usageLimit ? parseInt(usageLimit) : null,
            }
        });

        return NextResponse.json(coupon);
    } catch (error) {
        console.error("COUPON_CREATE_V3_ERROR:", error);
        return NextResponse.json({
            error: "Failed to create coupon",
            message: error instanceof Error ? error.message : "Unknown error",
            stack: error instanceof Error ? error.stack : undefined
        }, { status: 500 });
    }
}
