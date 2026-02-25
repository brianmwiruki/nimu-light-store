import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { customerName, customerEmail, customerPhone, address, totalAmount, items } = body;

        if (!customerName || !customerEmail || !customerPhone || !address || totalAmount === undefined || !items || items.length === 0) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const order = await prisma.order.create({
            data: {
                customerName,
                customerEmail,
                customerPhone,
                address,
                totalAmount,
                status: "PENDING",
                items: {
                    create: items.map((item: { productId: string; quantity: number }) => ({
                        product: { connect: { id: item.productId } },
                        quantity: item.quantity
                    }))
                }
            },
            include: {
                items: true
            }
        });

        return NextResponse.json(order);
    } catch (error) {
        console.error("Order creation error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
