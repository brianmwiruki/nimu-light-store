import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

export default async function AdminProducts() {
    const session = await getServerSession();

    if (!session) {
        redirect("/admin/login");
    }

    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Product Catalog</h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">Manage Storefront Inventory</p>
                </div>
                <Link href="/admin/products/new" className="px-6 py-3 border border-border/50 hover:bg-white/5 transition-colors text-xs tracking-widest uppercase">
                    Add Product
                </Link>
            </div>

            {products.length === 0 ? (
                <div className="border border-border/50 border-dashed p-12 text-center text-muted tracking-widest text-xs uppercase">
                    No products found in the database.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product: { id: string; name: string; imageUrl: string; price: number; isAvailable: boolean }) => (
                        <Link key={product.id} href={`/admin/products/${product.id}/edit`} className="group">
                            <div className="border border-border/50 p-4 flex flex-col space-y-4 hover:border-foreground/40 transition-colors">
                                <div className="relative aspect-square w-full bg-border/20">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="tracking-widest text-xs uppercase font-bold">{product.name}</h3>
                                    <p className="text-muted tracking-wide text-xs">KES {product.price}</p>
                                </div>
                                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                    <span className={`text-[10px] tracking-widest uppercase ${product.isAvailable ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {product.isAvailable ? 'Available' : 'Draft'}
                                    </span>
                                    <span className="text-xs tracking-widest uppercase text-muted group-hover:text-foreground transition-colors">
                                        Edit
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
