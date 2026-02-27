import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import AddToCart from "@/components/AddToCart";
import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return { title: "Product Not Found" };
    return {
        title: product.name,
        description: `${product.description?.slice(0, 150) || product.phrase} — KES ${product.price.toLocaleString()}. Limited pieces. Shop Nimu Apparels streetwear from Nairobi.`,
        openGraph: {
            title: `${product.name} | Nimu Apparels`,
            description: `KES ${product.price.toLocaleString()} — ${product.description?.slice(0, 120) || "Limited drop streetwear."}`,
            images: [{ url: product.imageUrl, alt: product.name }],
        },
    };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const product = await prisma.product.findUnique({
        where: { id }
    });

    if (!product || !product.isAvailable) {
        notFound();
    }

    return (
        <div className="min-h-[calc(100vh-80px)] flex flex-col md:flex-row items-stretch">
            {/* Image Half */}
            <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-full bg-border/20 border-r border-border/50">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />
            </div>

            {/* Content Half */}
            <div className="w-full md:w-1/2 flex flex-col px-6 py-20 md:p-24 justify-center">
                <div className="max-w-md w-full mx-auto space-y-10">
                    {/* Header */}
                    <div className="space-y-4">
                        <p className="text-xs tracking-[0.3em] text-muted uppercase">Concept / {product.phrase}</p>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                            {product.name}
                        </h1>
                        <p className="text-2xl font-light tracking-wide">KES {product.price.toLocaleString()}</p>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-border/50" />

                    {/* Description */}
                    <div className="space-y-4">
                        <h3 className="text-xs tracking-widest uppercase text-muted">Manifesto</h3>
                        <div className="text-sm font-light leading-relaxed whitespace-pre-line tracking-wide text-muted">
                            {product.description || "The artifact speaks for itself."}
                        </div>
                    </div>

                    <AddToCart product={{
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        imageUrl: product.imageUrl,
                        availableSizes: product.sizes.split(",")
                    }} />

                    {/* Delivery info */}
                    <div className="border border-border/40 divide-y divide-border/30">
                        <div className="flex items-center gap-3 px-4 py-3">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                            <span className="text-xs tracking-widest uppercase">
                                <strong className="text-foreground">Nairobi</strong>
                                <span className="text-muted ml-2">— Delivery in 24 hours</span>
                            </span>
                        </div>
                        <div className="flex items-center gap-3 px-4 py-3">
                            <span className="w-2 h-2 rounded-full bg-blue-400 flex-shrink-0" />
                            <span className="text-xs tracking-widest uppercase">
                                <strong className="text-foreground">Across Kenya</strong>
                                <span className="text-muted ml-2">— Delivery within 3 days</span>
                            </span>
                        </div>
                        <Link href="/faq" className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02] transition-colors group">
                            <span className="text-xs tracking-widest text-muted uppercase group-hover:text-foreground transition-colors">
                                Sizing & Returns →
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

