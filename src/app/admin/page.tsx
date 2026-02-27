import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
    const session = await getServerSession();

    if (!session) {
        redirect("/admin/login");
    }

    const productCount = await prisma.product.count();
    const orderCount = await prisma.order.count();
    const paidOrders = await prisma.order.count({ where: { status: "PAID" } });
    const products = await prisma.product.findMany({
        select: { id: true, name: true, stock: true, lowStockThreshold: true }
    });
    const lowStockItems = products.filter((p: { id: string; name: string; stock: number; lowStockThreshold: number }) => p.stock <= p.lowStockThreshold);

    const visitorCount = await prisma.analyticsEvent.count({ where: { type: "PAGE_VIEW" } });
    const subscriberCount = await prisma.newsletter.count();

    const recentOrders = await prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            customerName: true,
            totalAmount: true,
            status: true,
            createdAt: true,
        },
    });

    const statusColor = (status: string) => {
        switch (status) {
            case "PAID": return "text-emerald-500";
            case "SHIPPED": return "text-blue-400";
            case "PENDING": return "text-amber-400";
            default: return "text-muted";
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Operations Command</h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">Authenticated as {session.user?.email}</p>
                </div>
                <div className="flex gap-4">
                    <Link href="/admin/products" className="text-xs tracking-widest uppercase px-6 py-3 border border-border/50 hover:bg-white/5 transition-colors">
                        Catalog
                    </Link>
                    <Link href="/admin/orders" className="text-xs tracking-widest uppercase px-6 py-3 border border-border/50 hover:bg-white/5 transition-colors">
                        Orders
                    </Link>
                </div>
            </div>

            {lowStockItems.length > 0 && (
                <div className="bg-red-950/20 border border-red-900/50 p-6 space-y-4 animate-pulse">
                    <div className="flex items-center gap-2 text-red-500">
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        <h2 className="text-xs tracking-[0.2em] font-bold uppercase">Inventory Alert: Low Stock Detected</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {lowStockItems.map((item: { id: string; name: string; stock: number }) => (
                            <div key={item.id} className="text-[10px] tracking-widest uppercase flex justify-between border-l border-red-900/50 pl-4">
                                <span className="text-muted">{item.name}</span>
                                <span className="font-bold text-red-400">{item.stock} left</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="border border-border/50 p-6 flex flex-col space-y-2 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-[10px] tracking-widest uppercase">Inventory</span>
                    <span className="text-3xl font-light tracking-wider">{productCount}</span>
                    <span className="text-[10px] tracking-widest text-muted uppercase">Subjects</span>
                </div>

                <div className="border border-border/50 p-6 flex flex-col space-y-2 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-[10px] tracking-widest uppercase">Commerce</span>
                    <span className="text-3xl font-light tracking-wider">{orderCount}</span>
                    <span className="text-[10px] tracking-widest text-emerald-500 uppercase">{paidOrders} Success</span>
                </div>

                <div className="border border-border/50 p-6 flex flex-col space-y-2 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-[10px] tracking-widest uppercase">Footfall</span>
                    <span className="text-3xl font-light tracking-wider">{visitorCount}</span>
                    <span className="text-[10px] tracking-widest text-muted uppercase">Page Views</span>
                </div>

                <div className="border border-border/50 p-6 flex flex-col space-y-2 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-[10px] tracking-widest uppercase">Network</span>
                    <span className="text-3xl font-light tracking-wider">{subscriberCount}</span>
                    <span className="text-[10px] tracking-widest text-muted uppercase">Subscribers</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="border border-border/50 p-8 space-y-6">
                    <h2 className="text-xs tracking-[0.2em] font-bold uppercase text-muted">Growth & Management</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link href="/admin/coupons" className="p-6 border border-border/30 hover:bg-white/5 transition-all text-center space-y-2 group">
                            <span className="block text-xl font-light tracking-[0.2em] group-hover:text-amber-400 transition-colors">COUPONS</span>
                            <span className="block text-[8px] tracking-widest text-muted uppercase">Control Discounts</span>
                        </Link>
                        <Link href="/admin/newsletter" className="p-6 border border-border/30 hover:bg-white/5 transition-all text-center space-y-2 group">
                            <span className="block text-xl font-light tracking-[0.2em] group-hover:text-blue-400 transition-colors">LISTS</span>
                            <span className="block text-[8px] tracking-widest text-muted uppercase">Export Emails</span>
                        </Link>
                    </div>
                </div>
                {/* Visual placeholder for system health */}
                <div className="border border-border/50 p-8 flex flex-col justify-center items-center space-y-4">
                    <div className="w-16 h-16 rounded-full border border-emerald-500/30 flex items-center justify-center relative">
                        <div className="absolute inset-0 rounded-full border-t border-emerald-500 animate-spin" />
                        <span className="text-[10px] tracking-widest text-emerald-500 uppercase">Active</span>
                    </div>
                    <p className="text-[10px] tracking-[0.4em] text-muted uppercase">Propulsion Systems Standard</p>
                </div>
            </div>


            <div className="border-t border-border/50 pt-12">
                <h2 className="text-xl tracking-[0.2em] uppercase mb-6">Recent Orders</h2>
                {recentOrders.length === 0 ? (
                    <p className="text-muted text-xs tracking-widest uppercase">No orders yet.</p>
                ) : (
                    <div className="space-y-3">
                        {recentOrders.map((order: { id: string; customerName: string; totalAmount: number; status: string; createdAt: Date }) => (
                            <Link
                                key={order.id}
                                href="/admin/orders"
                                className="flex items-center justify-between p-4 border border-border/30 hover:border-border/60 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <span className={`text-[10px] tracking-widest uppercase ${statusColor(order.status)}`}>
                                        {order.status}
                                    </span>
                                    <span className="text-sm tracking-wider">{order.customerName}</span>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="text-sm tracking-wider">KES {order.totalAmount.toLocaleString()}</span>
                                    <span className="text-[10px] text-muted tracking-widest">
                                        {new Date(order.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short" })}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

