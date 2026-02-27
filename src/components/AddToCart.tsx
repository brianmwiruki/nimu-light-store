"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/store";
import { Button } from "@/components/Button";

interface AddToCartProps {
    product: {
        id: string;
        name: string;
        price: number;
        imageUrl: string;
        availableSizes: string[];
    };
}

export default function AddToCart({ product }: AddToCartProps) {
    const [selectedSize, setSelectedSize] = useState<string>("");
    const addItem = useCartStore((state) => state.addItem);

    const handleAdd = () => {
        if (!selectedSize) return;

        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            imageUrl: product.imageUrl,
            size: selectedSize,
        });
    };

    return (
        <div className="space-y-8 pt-8">
            <div className="space-y-4">
                <div className="flex justify-between items-center text-xs tracking-widest uppercase">
                    <span className="text-muted">Proportions</span>
                    <button className="text-muted hover:text-foreground transition-colors underline underline-offset-4">Sizing Guide</button>
                </div>
                <div className="grid grid-cols-4 gap-4">
                    {product.availableSizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`py-4 border transition-colors text-xs tracking-widest uppercase text-center
                                ${selectedSize === size
                                    ? 'border-foreground bg-foreground text-background'
                                    : 'border-border/50 hover:bg-black/5 text-foreground'
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <Button
                    onClick={handleAdd}
                    disabled={!selectedSize}
                    className="w-full py-6 tracking-[0.2em] uppercase text-sm group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="relative z-10">{selectedSize ? 'Acquire Asset' : 'Select Proportion'}</span>
                    {!selectedSize && (
                        <div className="absolute inset-0 bg-black/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                    )}
                </Button>
                <p className="text-center text-[10px] tracking-widest text-muted uppercase mt-6">
                    Standard fulfillment takes 5-7 business cycles.
                </p>
            </div>
        </div>
    );
}
