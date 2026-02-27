import { NextResponse } from 'next/server';

// Paystack API integration stub
// To use, add PAYSTACK_SECRET_KEY to your .env.local file.
// e.g. PAYSTACK_SECRET_KEY=sk_test_1234567890

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, amount, metadata, orderId } = body;

        // Validate core checkout requirements
        if (!email || amount === undefined) {
            return NextResponse.json({ error: 'Email and amount are required' }, { status: 400 });
        }

        // 1. Generate Paystack payment link
        const paystackSecret = process.env.PAYSTACK_SECRET_KEY;

        if (!paystackSecret) {
            console.warn("PAYSTACK_SECRET_KEY is not set. Simulating a successful payment link generation.");
            return NextResponse.json({
                success: true,
                message: 'Payment link generated successfully (Mock)',
                authorization_url: '/checkout?success=true', // Mock redirect to success state
                reference: `mock_ref_${Date.now()}`
            });
        }

        // Actual Paystack API call
        const response = await fetch('https://api.paystack.co/transaction/initialize', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${paystackSecret}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                // Paystack expects amount in the lowest currency unit (e.g., kobo for NGN, cents for USD). Assuming KES here, we multiply by 100.
                amount: amount * 100,
                currency: 'KES',
                metadata: {
                    ...metadata,
                    orderId,
                },
                callback_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/order-success`,
            })
        });

        const data = await response.json();

        if (!data.status) {
            throw new Error(data.message || 'Failed to initialize transaction');
        }

        return NextResponse.json({
            success: true,
            authorization_url: data.data.authorization_url,
            reference: data.data.reference
        });

    } catch (error: unknown) {
        console.error("Payment Error:", error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal Server Error' },
            { status: 500 }
        );
    }
}
