"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/Button";

export default function CouponManager() {
    const [coupons, setCoupons] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isCreating, setIsCreating] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        code: "",
        discount: "",
        usageLimit: "",
        referralName: "",
    });

    const fetchCoupons = async () => {
        try {
            const res = await fetch("/api/coupons");
            const data = await res.json();
            setCoupons(data);
        } catch (err) {
            console.error("Failed to fetch coupons");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsCreating(true);
        setError("");

        try {
            const res = await fetch("/api/coupons", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    code: formData.code,
                    discount: parseFloat(formData.discount),
                    usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : null,
                    referralName: formData.referralName || null,
                }),
            });

            if (!res.ok) throw new Error("Failed to create coupon");

            setFormData({ code: "", discount: "", usageLimit: "", referralName: "" });
            setShowModal(false);
            fetchCoupons();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsCreating(false);
        }
    };

    const copyReferralLink = (code: string) => {
        const url = `${window.location.origin}/drops?ref=${code}`;
        navigator.clipboard.writeText(url);
        alert("Referral link copied to clipboard!");
    };

    if (isLoading) return <div className="text-xs tracking-[0.2em] uppercase text-muted">Loading Matrix...</div>;

    return (
        <div className="space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Discount Matrix</h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">Manage Active Promotional Codes</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="px-6 py-3 border border-border/50 hover:bg-white/5 transition-colors text-xs tracking-widest uppercase"
                >
                    Generate Code
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {coupons.length === 0 ? (
                    <div className="col-span-full border border-border/50 border-dashed p-12 text-center text-muted tracking-widest text-xs uppercase">
                        No active coupons in the system.
                    </div>
                ) : (
                    coupons.map((coupon: any) => (
                        <div key={coupon.id} className="border border-border/50 p-6 space-y-4 group">
                            <div className="flex justify-between items-start">
                                <span className="text-xl font-bold tracking-[0.2em]">{coupon.code}</span>
                                <span className={`text-[10px] tracking-widest uppercase px-2 py-1 border ${coupon.isActive ? 'border-emerald-500/50 text-emerald-500' : 'border-red-500/50 text-red-500'}`}>
                                    {coupon.isActive ? 'Active' : 'Inactive'}
                                </span>
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm tracking-wider">{coupon.discount}% Discount</p>
                                {coupon.referralName && (
                                    <p className="text-[10px] tracking-widest text-emerald-500 uppercase">Partner: {coupon.referralName}</p>
                                )}
                                <p className="text-muted text-[10px] tracking-widest uppercase">
                                    Used {coupon.usageCount} {coupon.usageLimit ? `/ ${coupon.usageLimit}` : ""} times
                                </p>
                            </div>
                            <button
                                onClick={() => copyReferralLink(coupon.code)}
                                className="w-full py-2 border border-border/50 text-[10px] tracking-widest uppercase hover:bg-white/5 transition-colors opacity-0 group-hover:opacity-100"
                            >
                                Copy Referral Link
                            </button>
                        </div>
                    ))
                )}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
                    <div className="bg-[#0a0a0a] border border-border/50 p-8 max-w-md w-full space-y-8">
                        <div>
                            <h2 className="text-xl font-bold tracking-[0.2em] uppercase">New Promo Subject</h2>
                            <p className="text-muted tracking-widest text-[10px] uppercase mt-2">Define Discount Parameters</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && (
                                <div className="p-4 text-[10px] tracking-widest uppercase bg-red-950/50 text-red-500 border border-red-900/50">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-2">
                                <label className="text-[10px] tracking-widest text-muted uppercase">Coupon Code</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.code}
                                    onChange={e => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                                    placeholder="e.g. NIMU20"
                                    className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] tracking-widest text-muted uppercase">Discount %</label>
                                    <input
                                        type="number"
                                        required
                                        min="1"
                                        max="100"
                                        value={formData.discount}
                                        onChange={e => setFormData({ ...formData, discount: e.target.value })}
                                        className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] tracking-widest text-muted uppercase">Usage Limit</label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={formData.usageLimit}
                                        onChange={e => setFormData({ ...formData, usageLimit: e.target.value })}
                                        placeholder="No limit"
                                        className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] tracking-widest text-muted uppercase">Referral Partener (Influencer)</label>
                                <input
                                    type="text"
                                    value={formData.referralName}
                                    onChange={e => setFormData({ ...formData, referralName: e.target.value })}
                                    placeholder="e.g. Influencer X"
                                    className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground"
                                />
                            </div>

                            <div className="pt-4 flex gap-4">
                                <Button type="submit" disabled={isCreating} className="flex-1 py-4 text-[10px] tracking-[0.2em] uppercase">
                                    {isCreating ? "Generating..." : "Generate Code"}
                                </Button>
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-4 border border-border/50 text-[10px] tracking-widest uppercase hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
