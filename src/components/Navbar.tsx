"use client";

import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { items, toggleCart } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-widest uppercase hover:opacity-70 transition-opacity">
                    Nimu Apparels
                </Link>

                <div className="hidden md:flex items-center space-x-12 text-sm tracking-widest uppercase text-muted hover:text-foreground transition-colors group">
                    <Link href="/drops" className="hover:text-foreground transition-colors">Drops</Link>
                    <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
                    <Link href="/track" className="hover:text-foreground transition-colors">Track</Link>
                </div>

                <div className="flex items-center space-x-6">
                    <button onClick={toggleCart} className="text-foreground hover:opacity-70 transition-opacity relative">
                        <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                        {mounted && cartItemCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-foreground text-background text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                {cartItemCount}
                            </span>
                        )}
                    </button>
                    <button className="md:hidden text-foreground hover:opacity-70 transition-opacity">
                        <Menu className="w-5 h-5" strokeWidth={1.5} />
                    </button>
                </div>
            </div>
        </nav>
    );
}
