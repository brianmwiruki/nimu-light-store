import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import AddToCart from "@/components/AddToCart";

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
                <div className="max-w-md w-full mx-auto space-y-12">
                    {/* Header */}
                    <div className="space-y-4">
                        <p className="text-xs tracking-[0.3em] text-muted uppercase">Concept / {product.phrase}</p>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                            {product.name}
                        </h1>
                        <p className="text-xl font-light tracking-wide text-muted">KES {product.price}</p>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-border/50" />

                    {/* Description */}
                    <div className="space-y-6">
                        <h3 className="text-xs tracking-widest uppercase text-muted">Manifesto</h3>
                        <div className="text-sm font-light leading-relaxed whitespace-pre-line tracking-wide">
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
                </div>
            </div>
        </div>
    );
}
