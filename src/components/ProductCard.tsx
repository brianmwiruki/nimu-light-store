"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductCardProps {
    id: string;
    name: string;
    phrase: string;
    price: number;
    imageUrl: string;
    index: number;
}

export default function ProductCard({ id, name, phrase, price, imageUrl, index }: ProductCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="group relative animate-fade-in"
            style={{ animationDelay: `${index * 150}ms` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="cursor-default">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-border/30 mb-6">
                    <Image
                        src={imageUrl}
                        alt={name}
                        fill
                        className={`object-cover transition-transform duration-700 ${isHovered ? 'scale-105' : 'scale-100'}`}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Hover Overlay */}
                    <div
                        className={`absolute inset-0 bg-background/60 backdrop-blur-sm mix-blend-overlay transition-opacity duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                    />
                    <div
                        className={`absolute inset-0 flex items-center justify-center text-foreground tracking-widest text-xs uppercase z-10 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                    >
                        Coming Soon
                    </div>
                </div>

                <div className="flex flex-col space-y-2">
                    <span className="text-[10px] text-muted tracking-widest uppercase">{phrase}</span>
                    <h3 className="text-lg font-medium tracking-widest uppercase group-hover:text-muted transition-colors">{name}</h3>
                    <p className="text-sm tracking-widest">KES {price.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
}
