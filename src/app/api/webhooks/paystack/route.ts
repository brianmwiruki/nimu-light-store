import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";
import { sendOrderNotification } from "@/lib/telegram";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
    try {
        const secret = process.env.PAYSTACK_SECRET_KEY;
        if (!secret) {
            console.error("PAYSTACK_SECRET_KEY not configured");
            return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
        }

        // Read the raw body for signature verification
        const body = await request.text();
        const signature = request.headers.get("x-paystack-signature");

        // Verify HMAC SHA-512 signature
        const hash = crypto
            .createHmac("sha512", secret)
            .update(body)
            .digest("hex");

        if (hash !== signature) {
            console.error("Invalid Paystack webhook signature");
            return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
        }

        const event = JSON.parse(body);

        // Only process successful charges
        if (event.event !== "charge.success") {
            return NextResponse.json({ received: true });
        }

        const data = event.data;
        const reference = data.reference;
        const orderId = data.metadata?.orderId;

        if (!orderId) {
            console.error("No orderId in Paystack metadata", { reference });
            return NextResponse.json({ received: true });
        }

        // Update the order to PAID and decrement stock
        const order = await prisma.$transaction(async (tx) => {
            const updatedOrder = await tx.order.update({
                where: { id: orderId },
                data: {
                    status: "PAID",
                    reference,
                },
                include: {
                    items: {
                        include: {
                            product: true,
                        },
                    },
                },
            });

            // Decrement stock for each item
            for (const item of updatedOrder.items) {
                await tx.product.update({
                    where: { id: item.productId },
                    data: {
                        stock: {
                            decrement: item.quantity,
                        },
                    },
                });
            }

            return updatedOrder;
        });

        // Send Telegram notification
        await sendOrderNotification({
            orderId: order.id,
            customerName: order.customerName,
            customerEmail: order.customerEmail,
            customerPhone: order.customerPhone,
            address: order.address,
            totalAmount: order.totalAmount,
            reference: reference,
            items: order.items.map((item: { product: { name: string }; quantity: number }) => ({
                name: item.product.name,
                quantity: item.quantity,
            })),
        });

        return NextResponse.json({ received: true, orderId: order.id });
    } catch (error) {
        console.error("Webhook processing error:", error);
        // Always return 200 to Paystack to prevent retries on processing errors
        return NextResponse.json({ received: true });
    }
}
