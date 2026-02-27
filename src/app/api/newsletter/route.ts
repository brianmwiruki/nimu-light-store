import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (!email || !email.includes("@")) {
            return NextResponse.json({ error: "Invalid email" }, { status: 400 });
        }

        await prisma.newsletter.create({
            data: { email }
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        if (error.code === 'P2002') {
            return NextResponse.json({ error: "Already subscribed" }, { status: 400 });
        }
        return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
    }
}

export async function GET() {
    // Admin list of subscribers
    try {
        const subscribers = await prisma.newsletter.findMany({
            orderBy: { createdAt: "desc" }
        });
        return NextResponse.json(subscribers);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
    }
}
