import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Drops — Shop All Streetwear",
    description:
        "Browse all available Nimu Apparels pieces. Limited drops, oversized fits, handcrafted in Nairobi. Delivery in 24hrs within Nairobi, 3 days across Kenya.",
};


export default async function DropsPage() {
    // Fetch available products from the database
    const products = await prisma.product.findMany({
        where: { isAvailable: true },
        orderBy: { createdAt: "asc" }
    });

    return (
        <div className="min-h-screen py-20 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Drops Header */}
                <header className="mb-32 md:mb-48 flex flex-col md:flex-row md:items-end justify-between border-b border-border pb-12">
                    <div className="animate-fade-in">
                        <h1 className="text-5xl md:text-8xl tracking-tighter uppercase font-bold leading-none mix-blend-difference mb-4">
                            DROP <span className="text-muted ml-8 md:ml-12">01</span>
                        </h1>
                        <p className="text-muted tracking-widest uppercase text-sm">
                            The Genesis Collection
                        </p>
                    </div>
                    <div className="mt-12 md:mt-0 text-sm tracking-widest uppercase animate-fade-in" style={{ animationDelay: '200ms' }}>
                        <p className="mb-2">{products.length} Pieces</p>
                        <p className="text-muted">Available Now</p>
                    </div>
                </header>

                {/* Products Grid */}
                {products.length === 0 ? (
                    <div className="text-center text-muted tracking-widest text-xs uppercase py-24">
                        NO VISUALS AVAILABLE. CHECK BACK SOON.
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-32">
                        {products.map((product: { id: string; name: string; imageUrl: string; price: number; phrase: string; sizes: string; description: string | null; isAvailable: boolean; createdAt: Date; updatedAt: Date }, index: number) => (
                            <Link href={`/product/${product.id}`} key={product.id}>
                                <div className="animate-fade-in" style={{ animationDelay: `${(index % 3) * 200 + 400}ms` }}>
                                    <ProductCard {...product} index={index + 1} />
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}
