"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

interface TrackedItem {
    quantity: number;
    product: { name: string; price: number };
}

interface TrackedOrder {
    id: string;
    customerName: string;
    totalAmount: number;
    status: string;
    reference: string | null;
    createdAt: string;
    items: TrackedItem[];
}

function TrackContent() {
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(searchParams.get("reference") || "");
    const [searchType, setSearchType] = useState<"reference" | "email">(
        searchParams.get("reference") ? "reference" : "reference"
    );
    const [orders, setOrders] = useState<TrackedOrder[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setSearched(true);
        try {
            const param = searchType === "reference" ? "reference" : "email";
            const res = await fetch(`/api/orders/track?${param}=${encodeURIComponent(query)}`);
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (error) {
            console.error("Track error:", error);
        } finally {
            setLoading(false);
        }
    };

    const statusStep = (status: string) => {
        switch (status) {
            case "PENDING": return 0;
            case "PAID": return 1;
            case "SHIPPED": return 2;
            default: return 0;
        }
    };

    const steps = ["Order Placed", "Payment Confirmed", "Shipped"];

    return (
        <div className="max-w-2xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Track Order
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">
                    Enter your transaction reference or email
                </p>
            </div>

            <form onSubmit={handleSearch} className="space-y-6">
                <div className="flex gap-4">
                    <button
                        type="button"
                        onClick={() => setSearchType("reference")}
                        className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-colors ${searchType === "reference" ? "border-foreground" : "border-transparent text-muted"}`}
                    >
                        Reference
                    </button>
                    <button
                        type="button"
                        onClick={() => setSearchType("email")}
                        className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-colors ${searchType === "email" ? "border-foreground" : "border-transparent text-muted"}`}
                    >
                        Email
                    </button>
                </div>

                <div className="flex gap-4">
                    <input
                        type={searchType === "email" ? "email" : "text"}
                        required
                        placeholder={searchType === "reference" ? "e.g. 7pnr3yz1ke" : "e.g. you@email.com"}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="flex-1 bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground font-mono"
                    />
                    <Button type="submit" disabled={loading} variant="outline">
                        {loading ? "..." : "Track"}
                    </Button>
                </div>
            </form>

            {/* Results */}
            {searched && !loading && orders.length === 0 && (
                <div className="border border-border/50 p-8 text-center">
                    <p className="text-muted tracking-widest text-xs uppercase">
                        No orders found
                    </p>
                </div>
            )}

            {orders.map((order) => {
                const step = statusStep(order.status);
                return (
                    <div key={order.id} className="border border-border/50 p-8 space-y-8 animate-fade-in">
                        {/* Status Tracker */}
                        <div className="flex items-center justify-between relative">
                            <div className="absolute top-3 left-0 right-0 h-px bg-border/50 z-0" />
                            {steps.map((label, i) => (
                                <div key={label} className="relative z-10 flex flex-col items-center gap-2">
                                    <div
                                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${i <= step
                                                ? "border-emerald-500 bg-emerald-500/20"
                                                : "border-border/50 bg-background"
                                            }`}
                                    >
                                        {i <= step && (
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                        )}
                                    </div>
                                    <span className={`text-[10px] tracking-widest uppercase ${i <= step ? "text-foreground" : "text-muted"}`}>
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Order Info */}
                        <div className="grid grid-cols-2 gap-4 text-xs tracking-wider">
                            <div>
                                <span className="text-muted uppercase block mb-1">Reference</span>
                                <span className="font-mono">{order.reference || "—"}</span>
                            </div>
                            <div>
                                <span className="text-muted uppercase block mb-1">Date</span>
                                <span>
                                    {new Date(order.createdAt).toLocaleDateString("en-KE", {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    })}
                                </span>
                            </div>
                        </div>

                        {/* Items */}
                        <div className="space-y-3 border-t border-border/50 pt-4">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex justify-between text-xs tracking-wider">
                                    <span>{item.quantity}x {item.product.name}</span>
                                    <span className="text-muted">
                                        KES {(item.product.price * item.quantity).toLocaleString()}
                                    </span>
                                </div>
                            ))}
                            <div className="flex justify-between font-bold text-sm tracking-wider pt-3 border-t border-border/50">
                                <span>Total</span>
                                <span>KES {order.totalAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default function TrackPage() {
    return (
        <Suspense fallback={
            <div className="max-w-2xl mx-auto px-6 py-32">
                <p className="text-muted tracking-widest text-xs uppercase animate-pulse">Loading...</p>
            </div>
        }>
            <TrackContent />
        </Suspense>
    );
}
