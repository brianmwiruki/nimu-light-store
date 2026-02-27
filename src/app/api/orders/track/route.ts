import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const reference = searchParams.get("reference");
    const email = searchParams.get("email");

    if (!reference && !email) {
        return NextResponse.json(
            { error: "Provide a reference or email" },
            { status: 400 }
        );
    }

    const orders = await prisma.order.findMany({
        where: {
            ...(reference ? { reference } : {}),
            ...(email ? { customerEmail: email } : {}),
        },
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            customerName: true,
            totalAmount: true,
            status: true,
            reference: true,
            createdAt: true,
            items: {
                select: {
                    quantity: true,
                    product: {
                        select: {
                            name: true,
                            price: true,
                        },
                    },
                },
            },
        },
    });

    return NextResponse.json(orders);
}
