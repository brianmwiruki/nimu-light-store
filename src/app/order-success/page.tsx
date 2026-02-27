import Link from "next/link";
import { Button } from "@/components/Button";

export default async function OrderSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ reference?: string; trxref?: string }>;
}) {
    const params = await searchParams;
    const reference = params.reference || params.trxref || null;

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6">
            <div className="max-w-lg w-full text-center space-y-12">
                {/* Success Icon */}
                <div className="flex justify-center">
                    <div className="w-20 h-20 border-2 border-emerald-500 rounded-full flex items-center justify-center animate-fade-in">
                        <svg
                            className="w-10 h-10 text-emerald-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                {/* Message */}
                <div className="space-y-4 animate-fade-in" style={{ animationDelay: "200ms" }}>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tighter uppercase">
                        Order Confirmed
                    </h1>
                    <p className="text-muted tracking-widest text-xs uppercase">
                        Your payment has been received successfully
                    </p>
                </div>

                {/* Reference */}
                {reference && (
                    <div className="bg-white/5 border border-border/50 p-6 animate-fade-in" style={{ animationDelay: "400ms" }}>
                        <p className="text-xs tracking-widest text-muted uppercase mb-2">
                            Transaction Reference
                        </p>
                        <p className="text-sm font-mono tracking-wider">{reference}</p>
                    </div>
                )}

                {/* Info */}
                <div className="space-y-3 text-xs tracking-widest text-muted uppercase animate-fade-in" style={{ animationDelay: "600ms" }}>
                    <p>A confirmation will be sent to your email</p>
                    <p>We&apos;ll begin processing your order immediately</p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "800ms" }}>
                    {reference && (
                        <Link href={`/track?reference=${reference}`}>
                            <Button variant="outline" className="w-full sm:w-auto">
                                Track Order
                            </Button>
                        </Link>
                    )}
                    <Link href="/drops">
                        <Button variant="outline" className="w-full sm:w-auto">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
