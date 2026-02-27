import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
    try {
        const { type, path, metadata } = await request.json();

        if (!type) return NextResponse.json({ error: "Missing type" }, { status: 400 });

        await prisma.analyticsEvent.create({
            data: {
                type,
                path,
                metadata: metadata ? metadata : undefined,
            },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Failed to log" }, { status: 500 });
    }
}

export async function GET() {
    // Basic stats for the admin
    try {
        const events = await prisma.analyticsEvent.findMany({
            orderBy: { createdAt: "desc" },
            take: 100,
        });

        const totalViews = await prisma.analyticsEvent.count({
            where: { type: "PAGE_VIEW" }
        });

        return NextResponse.json({ events, totalViews });
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
    }
}
