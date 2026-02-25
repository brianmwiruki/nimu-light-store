"use client";

import { useCartStore } from "@/lib/store";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CartDrawer() {
    const { items, isOpen, toggleCart, removeItem, updateQuantity, getCartTotal } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <>
            {/* Backdrop overlay */}
            <div
                className={`fixed inset-0 bg-background/80 backdrop-blur-sm z-50 transition-opacity duration-500 ease-in-out ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                onClick={toggleCart}
            />

            {/* Sidebar drawer */}
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-[450px] bg-background border-l border-border/50 z-50 flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border/50">
                    <h2 className="text-xl tracking-[0.2em] uppercase font-bold flex items-center gap-3">
                        <ShoppingBag className="w-5 h-5" />
                        Cart ({items.reduce((acc, item) => acc + item.quantity, 0)})
                    </h2>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-white/5 transition-colors rounded-full"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-muted tracking-widest text-xs uppercase space-y-4">
                            <ShoppingBag className="w-8 h-8 opacity-20" />
                            <p>Your cart is empty</p>
                            <button
                                onClick={toggleCart}
                                className="underline underline-offset-4 hover:text-foreground transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={`${item.id}-${item.size}`} className="flex gap-4 group">
                                <div className="relative w-24 h-32 bg-border/20 flex-shrink-0">
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between py-1">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-sm tracking-widest uppercase font-bold line-clamp-2 pr-4">{item.name}</h3>
                                            <button
                                                onClick={() => removeItem(item.id, item.size)}
                                                className="text-muted hover:text-red-500 transition-colors p-1"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <p className="text-xs tracking-widest text-muted uppercase mt-1">Size {item.size}</p>
                                    </div>

                                    <div className="flex justify-between items-end">
                                        <div className="flex items-center border border-border/50">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                                className="p-2 hover:bg-white/5 transition-colors"
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="w-8 text-center text-xs tracking-widest">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                                className="p-2 hover:bg-white/5 transition-colors"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <p className="text-xs tracking-widest uppercase">KES {item.price * item.quantity}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer / Checkout */}
                {items.length > 0 && (
                    <div className="border-t border-border/50 p-6 bg-background space-y-6">
                        <div className="flex justify-between items-center text-sm tracking-widest uppercase font-bold">
                            <span>Subtotal</span>
                            <span>KES {getCartTotal()}</span>
                        </div>
                        <p className="text-[10px] tracking-widest text-muted uppercase text-center">
                            Shipping and taxes calculated at checkout.
                        </p>
                        <Link href="/checkout" onClick={toggleCart} className="block w-full">
                            <button className="w-full py-5 bg-foreground text-background tracking-[0.2em] font-bold uppercase text-xs hover:bg-foreground/90 transition-colors">
                                Proceed to Checkout
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
