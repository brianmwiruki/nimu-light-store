import Link from "next/link";
import { getServerSession } from "next-auth";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession();

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            {session && (
                <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-50">
                    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                        <Link href="/admin" className="tracking-[0.2em] font-bold text-sm uppercase flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            NIMU Admin
                        </Link>
                        <nav className="flex space-x-6 text-xs tracking-widest uppercase text-muted">
                            <Link href="/admin/products" className="hover:text-foreground transition-colors">Products</Link>
                            <Link href="/admin/orders" className="hover:text-foreground transition-colors">Orders</Link>
                            <Link href="/api/auth/signout" className="hover:text-foreground transition-colors">Sign Out</Link>
                        </nav>
                    </div>
                </header>
            )}

            <main className="flex-grow">
                {children}
            </main>
        </div>
    );
}
