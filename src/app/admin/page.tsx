import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
    const session = await getServerSession();

    if (!session) {
        redirect("/admin/login");
    }

    const productCount = await prisma.product.count();
    const orderCount = await prisma.order.count();

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Operations Command</h1>
                <p className="text-muted tracking-widest text-xs uppercase mt-2">Authenticated as {session.user?.email}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Products Stat */}
                <div className="border border-border/50 p-6 flex flex-col space-y-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-xs tracking-widest uppercase">Total Products</span>
                    <span className="text-4xl font-light tracking-wider">{productCount}</span>
                </div>

                {/* Orders Stat */}
                <div className="border border-border/50 p-6 flex flex-col space-y-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-xs tracking-widest uppercase">Total Orders</span>
                    <span className="text-4xl font-light tracking-wider">{orderCount}</span>
                </div>

                {/* Status Stat */}
                <div className="border border-border/50 p-6 flex flex-col space-y-4 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="text-muted text-xs tracking-widest uppercase">System Status</span>
                    <span className="text-xl font-light tracking-widest text-emerald-500 uppercase mt-auto pb-1">Nominal</span>
                </div>
            </div>

            <div className="border-t border-border/50 pt-12">
                <h2 className="text-xl tracking-[0.2em] uppercase mb-6">Recent Activity</h2>
                <p className="text-muted text-xs tracking-widest uppercase">No recent activity detected.</p>
            </div>
        </div>
    );
}
