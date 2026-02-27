"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface OrderItem {
    id: string;
    quantity: number;
    product: {
        name: string;
        price: number;
        imageUrl: string;
    };
}

interface Order {
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    address: string;
    totalAmount: number;
    status: string;
    reference: string | null;
    createdAt: string;
    items: OrderItem[];
}

export default function AdminOrdersPage() {
    const { data: session, status: authStatus } = useSession();
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        if (authStatus === "unauthenticated") {
            router.push("/admin/login");
        }
    }, [authStatus, router]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await fetch("/api/orders?all=true");
            if (res.ok) {
                const data = await res.json();
                setOrders(data);
            }
        } catch (error) {
            console.error("Failed to fetch orders:", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleExpand = async (orderId: string) => {
        if (expandedOrder === orderId) {
            setExpandedOrder(null);
            return;
        }

        // Fetch order details if items aren't loaded
        const order = orders.find((o) => o.id === orderId);
        if (order && (!order.items || order.items.length === 0)) {
            try {
                const res = await fetch(`/api/orders/${orderId}`);
                if (res.ok) {
                    const detailed = await res.json();
                    setOrders((prev) =>
                        prev.map((o) => (o.id === orderId ? detailed : o))
                    );
                }
            } catch (error) {
                console.error("Failed to fetch order details:", error);
            }
        }
        setExpandedOrder(orderId);
    };

    const updateStatus = async (orderId: string, newStatus: string) => {
        setUpdatingId(orderId);
        try {
            const res = await fetch(`/api/orders/${orderId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                setOrders((prev) =>
                    prev.map((o) =>
                        o.id === orderId ? { ...o, status: newStatus } : o
                    )
                );
            }
        } catch (error) {
            console.error("Failed to update order status:", error);
        } finally {
            setUpdatingId(null);
        }
    };

    const statusColor = (status: string) => {
        switch (status) {
            case "PAID":
                return "text-emerald-500 border-emerald-500/30";
            case "SHIPPED":
                return "text-blue-400 border-blue-400/30";
            case "PENDING":
                return "text-amber-400 border-amber-400/30";
            default:
                return "text-muted border-border/50";
        }
    };

    if (authStatus === "loading" || loading) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-20 flex items-center justify-center min-h-[50vh]">
                <p className="text-muted tracking-widest text-xs uppercase animate-pulse">
                    Loading orders...
                </p>
            </div>
        );
    }

    if (!session) return null;

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">
                        Orders
                    </h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">
                        {orders.length} total orders
                    </p>
                </div>
                <button
                    onClick={() => router.push("/admin")}
                    className="text-xs tracking-widest uppercase text-muted hover:text-foreground transition-colors border-b border-border pb-1 w-fit"
                >
                    ← Back to Dashboard
                </button>
            </div>

            {orders.length === 0 ? (
                <div className="border border-border/50 p-12 text-center">
                    <p className="text-muted tracking-widest text-xs uppercase">
                        No orders yet
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="border border-border/50 transition-colors hover:border-border/80"
                        >
                            {/* Order Header */}
                            <button
                                onClick={() => toggleExpand(order.id)}
                                className="w-full p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left"
                            >
                                <div className="flex flex-col md:flex-row md:items-center gap-4">
                                    <span
                                        className={`text-[10px] tracking-widest uppercase px-3 py-1 border ${statusColor(order.status)} w-fit`}
                                    >
                                        {order.status}
                                    </span>
                                    <div>
                                        <p className="text-sm tracking-wider font-bold">
                                            {order.customerName}
                                        </p>
                                        <p className="text-xs text-muted tracking-wider">
                                            {order.customerEmail}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8">
                                    <div className="text-right">
                                        <p className="text-sm tracking-wider font-bold">
                                            KES {order.totalAmount.toLocaleString()}
                                        </p>
                                        <p className="text-[10px] text-muted tracking-widest uppercase">
                                            {new Date(order.createdAt).toLocaleDateString("en-KE", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </p>
                                    </div>
                                    <span className="text-muted text-lg">
                                        {expandedOrder === order.id ? "−" : "+"}
                                    </span>
                                </div>
                            </button>

                            {/* Expanded Order Details */}
                            {expandedOrder === order.id && (
                                <div className="border-t border-border/50 p-6 space-y-6 animate-fade-in">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs tracking-wider">
                                        <div>
                                            <span className="text-muted uppercase block mb-1">Phone</span>
                                            <span>{order.customerPhone}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted uppercase block mb-1">Address</span>
                                            <span>{order.address}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted uppercase block mb-1">Reference</span>
                                            <span className="font-mono">{order.reference || "—"}</span>
                                        </div>
                                    </div>

                                    {/* Order Items */}
                                    {order.items && order.items.length > 0 && (
                                        <div className="space-y-3">
                                            <span className="text-xs text-muted tracking-widest uppercase">
                                                Items
                                            </span>
                                            {order.items.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="flex items-center justify-between py-2 border-b border-border/30 last:border-0"
                                                >
                                                    <span className="text-sm tracking-wider">
                                                        {item.quantity}x {item.product.name}
                                                    </span>
                                                    <span className="text-sm tracking-wider text-muted">
                                                        KES {(item.product.price * item.quantity).toLocaleString()}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex gap-3 pt-2">
                                        {order.status === "PAID" && (
                                            <button
                                                onClick={() => updateStatus(order.id, "SHIPPED")}
                                                disabled={updatingId === order.id}
                                                className="text-xs tracking-widest uppercase px-4 py-2 border border-blue-400/30 text-blue-400 hover:bg-blue-400/10 transition-colors disabled:opacity-50"
                                            >
                                                {updatingId === order.id ? "Updating..." : "Mark as Shipped"}
                                            </button>
                                        )}
                                        {order.status === "PENDING" && (
                                            <button
                                                onClick={() => updateStatus(order.id, "PAID")}
                                                disabled={updatingId === order.id}
                                                className="text-xs tracking-widest uppercase px-4 py-2 border border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10 transition-colors disabled:opacity-50"
                                            >
                                                {updatingId === order.id ? "Updating..." : "Mark as Paid"}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
