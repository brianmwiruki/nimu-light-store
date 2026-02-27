"use client";

import { useCartStore } from "@/lib/store";
import { useState, useEffect } from "react";
import { Button } from "@/components/Button";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function CheckoutPage() {
    const { items, getCartTotal, clearCart } = useCartStore();
    const [mounted, setMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        city: "",
        region: "",
    });

    const [couponCode, setCouponCode] = useState("");
    const [couponDiscount, setCouponDiscount] = useState(0);
    const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);
    const [couponError, setCouponError] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

    const handleApplyCoupon = async () => {
        if (!couponCode) return;
        setIsValidatingCoupon(true);
        setCouponError("");
        try {
            const res = await fetch("/api/coupons/validate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: couponCode }),
            });
            const data = await res.json();
            if (res.ok) {
                setCouponDiscount(data.discount);
                setAppliedCoupon(data.code);
                setCouponCode("");
            } else {
                setCouponError(data.error);
            }
        } catch (err) {
            setCouponError("Failed to validate coupon");
        } finally {
            setIsValidatingCoupon(false);
        }
    };

    const getShippingCost = () => {
        if (formData.region === "Nairobi") return 200;
        if (formData.region === "Outside Nairobi") return 500;
        return 0;
    };

    const getDiscountAmount = () => {
        return (getCartTotal() * couponDiscount) / 100;
    };

    const getTotalAmount = () => getCartTotal() + getShippingCost() - getDiscountAmount();

    useEffect(() => {
        setMounted(true);
        if (mounted) {
            if (items.length === 0) {
                router.push("/drops");
            } else {
                // Auto-apply referral coupon if present
                const storedCoupon = localStorage.getItem("referral_coupon");
                if (storedCoupon && !appliedCoupon) {
                    setCouponCode(storedCoupon);
                    // We need a way to trigger handleApplyCoupon or just call the API here
                    validateStoredCoupon(storedCoupon);
                    localStorage.removeItem("referral_coupon");
                }
            }
        }
    }, [items, mounted, router]);

    const validateStoredCoupon = async (code: string) => {
        setIsValidatingCoupon(true);
        try {
            const res = await fetch("/api/coupons/validate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code }),
            });
            const data = await res.json();
            if (res.ok) {
                setCouponDiscount(data.discount);
                setAppliedCoupon(data.code);
                setCouponCode("");
            }
        } catch (err) {
            console.error("Failed to auto-apply referal");
        } finally {
            setIsValidatingCoupon(false);
        }
    };

    if (!mounted || items.length === 0) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // First create the Order in the database
            const orderRes = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerName: `${formData.firstName} ${formData.lastName}`,
                    customerEmail: formData.email,
                    customerPhone: formData.phone,
                    address: `${formData.address}, ${formData.city} (${formData.region})`,
                    totalAmount: getTotalAmount(),
                    couponCode: appliedCoupon,
                    items: items.map(item => ({
                        productId: item.id,
                        quantity: item.quantity,
                    }))
                })
            });

            if (!orderRes.ok) throw new Error("Failed to create order");
            const orderData = await orderRes.json();

            // Then trigger Paystack payment link generation
            const paystackRes = await fetch("/api/payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: formData.email,
                    amount: getTotalAmount(),
                    orderId: orderData.id,
                    metadata: {
                        custom_fields: items.map(p => ({
                            display_name: p.name,
                            variable_name: `item_${p.id}`,
                            value: `${p.quantity}x Size ${p.size}`
                        }))
                    }
                })
            });

            const paymentData = await paystackRes.json();

            if (paymentData.authorization_url) {
                clearCart();
                window.location.href = paymentData.authorization_url;
            } else {
                throw new Error("Failed to generate payment link");
            }
        } catch (error) {
            console.error(error);
            alert("Checkout failed. Please try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 mt-10 grid grid-cols-1 md:grid-cols-2 gap-20">
            {/* Form Section */}
            <div>
                <h1 className="text-2xl tracking-[0.2em] font-bold uppercase mb-12">Checkout</h1>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-xs tracking-widest text-muted uppercase">Contact Information</h2>
                        <input
                            type="email"
                            required
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                        />
                        <input
                            type="tel"
                            required
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                        />
                    </div>

                    <div className="space-y-4 pt-4">
                        <h2 className="text-xs tracking-widest text-muted uppercase">Shipping Address</h2>
                        <div className="grid grid-cols-2 gap-6">
                            <input
                                type="text"
                                required
                                placeholder="First Name"
                                value={formData.firstName}
                                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                            />
                            <input
                                type="text"
                                required
                                placeholder="Last Name"
                                value={formData.lastName}
                                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                            />
                        </div>
                        <input
                            type="text"
                            required
                            placeholder="Street Address"
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                        />
                        <input
                            type="text"
                            required
                            placeholder="City"
                            value={formData.city}
                            onChange={e => setFormData({ ...formData, city: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                        />
                        <select
                            required
                            value={formData.region}
                            onChange={e => setFormData({ ...formData, region: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground appearance-none"
                        >
                            <option value="" disabled className="bg-[#0a0a0a] text-muted">Select Delivery Region</option>
                            <option value="Nairobi" className="bg-[#0a0a0a] text-foreground">Nairobi & Environs (KES 200)</option>
                            <option value="Outside Nairobi" className="bg-[#0a0a0a] text-foreground">Rest of Kenya (KES 500)</option>
                        </select>
                    </div>

                    <div className="pt-8">
                        <Button type="submit" disabled={isLoading} className="w-full py-6 tracking-[0.2em] font-bold uppercase text-sm">
                            {isLoading ? "Processing..." : `Pay KES ${getTotalAmount()}`}
                        </Button>
                        <p className="text-center text-[10px] tracking-widest text-muted uppercase mt-6 flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Payments Secured by Paystack
                        </p>
                    </div>
                </form>
            </div>

            {/* Order Summary Section */}
            <div className="bg-white/5 border border-border/50 p-8 h-fit">
                <h2 className="text-xs tracking-widest text-muted uppercase mb-8">Order Summary</h2>

                <div className="space-y-6 mb-8">
                    {items.map((item) => (
                        <div key={`${item.id}-${item.size}`} className="flex gap-4">
                            <div className="relative w-16 h-20 bg-border/20 flex-shrink-0">
                                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                                <span className="absolute -top-2 -right-2 bg-foreground text-background text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="flex-1 flex flex-col justify-center">
                                <h3 className="text-xs tracking-widest uppercase font-bold">{item.name}</h3>
                                <p className="text-[10px] tracking-widest text-muted uppercase mt-1">Size {item.size}</p>
                            </div>
                            <div className="flex items-center text-xs tracking-widest uppercase">
                                KES {item.price * item.quantity}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="border-t border-border/50 pt-6 space-y-4 text-xs tracking-widest uppercase">
                    <div className="flex justify-between text-muted">
                        <span>Subtotal</span>
                        <span>KES {getCartTotal()}</span>
                    </div>
                    <div className="flex justify-between text-muted">
                        <span>Shipping</span>
                        <span>{formData.region ? `KES ${getShippingCost()}` : "Calculated at next step"}</span>
                    </div>

                    {appliedCoupon && (
                        <div className="flex justify-between text-emerald-500 font-bold">
                            <span>Discount {appliedCoupon}</span>
                            <span>- KES {getDiscountAmount()}</span>
                        </div>
                    )}

                    {!appliedCoupon && (
                        <div className="pt-2">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="COUPON CODE"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                    className="flex-1 bg-transparent border border-border/50 px-3 py-2 text-[10px] tracking-widest focus:outline-none focus:border-foreground"
                                />
                                <button
                                    type="button"
                                    onClick={handleApplyCoupon}
                                    disabled={isValidatingCoupon}
                                    className="px-4 py-2 border border-border/50 text-[10px] tracking-widest uppercase hover:bg-white/5 transition-colors disabled:opacity-50"
                                >
                                    {isValidatingCoupon ? "..." : "Apply"}
                                </button>
                            </div>
                            {couponError && <p className="text-[10px] text-red-500 mt-2 tracking-widest uppercase">{couponError}</p>}
                        </div>
                    )}
                    {formData.region && (
                        <div className="flex items-center gap-2 py-2 border border-emerald-500/20 bg-emerald-500/5 px-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                            <span className="text-[10px] text-emerald-400 normal-case tracking-wider">
                                Estimated delivery:{" "}
                                <strong>{formData.region === "Nairobi" ? "24 hours" : "3 business days"}</strong>
                            </span>
                        </div>
                    )}
                    <div className="flex justify-between font-bold text-sm pt-4 border-t border-border/50">
                        <span>Total</span>
                        <span>KES {getTotalAmount()}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
