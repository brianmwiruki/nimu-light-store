"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function NewProduct() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        phrase: "",
        description: "",
        price: "",
        stock: "0",
        lowStockThreshold: "5",
    });
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [selectedSizes, setSelectedSizes] = useState<string[]>(["S", "M", "L", "XL"]);

    const handleSizeToggle = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageFile) {
            setError("Please attach a product image.");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("phrase", formData.phrase);
            data.append("description", formData.description);
            data.append("price", formData.price);
            data.append("sizes", selectedSizes.join(","));
            data.append("stock", formData.stock);
            data.append("lowStockThreshold", formData.lowStockThreshold);
            data.append("image", imageFile);

            const res = await fetch("/api/products", {
                method: "POST",
                body: data,
            });

            if (!res.ok) {
                const json = await res.json();
                throw new Error(json.error || "Failed to create product");
            }

            router.push("/admin/products");
            router.refresh();
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "An error occurred during creation.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">New Subject</h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">Define new storefront inventory</p>
                </div>
                <Link href="/admin/products" className="text-muted tracking-widest text-xs uppercase hover:text-foreground transition-colors">
                    Cancel
                </Link>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 border border-border/50 p-8">
                {error && (
                    <div className="p-4 text-xs tracking-widest uppercase bg-red-950/50 text-red-500 border border-red-900/50">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Subject Name</label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                        placeholder="e.g. Heavyweight Boxy Tee"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="text-xs tracking-widest text-muted uppercase">Concept Phrase</label>
                        <input
                            type="text"
                            required
                            value={formData.phrase}
                            onChange={(e) => setFormData({ ...formData, phrase: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="e.g. SILENCE"
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs tracking-widest text-muted uppercase">Price (KES)</label>
                        <input
                            type="number"
                            required
                            min="0"
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="3500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <label className="text-xs tracking-widest text-muted uppercase">Stock Level</label>
                        <input
                            type="number"
                            required
                            min="0"
                            value={formData.stock}
                            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="0"
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs tracking-widest text-muted uppercase">Low Stock Threshold (Alerts)</label>
                        <input
                            type="number"
                            required
                            min="0"
                            value={formData.lowStockThreshold}
                            onChange={(e) => setFormData({ ...formData, lowStockThreshold: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="5"
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Available Proportions</label>
                    <div className="flex flex-wrap gap-4">
                        {["S", "M", "L", "XL"].map((size) => (
                            <button
                                key={size}
                                type="button"
                                onClick={() => handleSizeToggle(size)}
                                className={`px-6 py-2 border transition-colors text-xs tracking-widest uppercase
                                    ${selectedSizes.includes(size)
                                        ? "border-foreground bg-foreground text-background"
                                        : "border-border/50 hover:bg-white/5 text-foreground"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                    {selectedSizes.length === 0 && (
                        <p className="text-xs text-red-500">You must select at least one available size.</p>
                    )}
                </div>

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Extended Concept (Description)</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="w-full bg-transparent border border-border/50 p-4 text-sm focus:outline-none focus:border-foreground transition-colors resize-none"
                        placeholder="Material specifics, cut details, artistic context..."
                    />
                </div>

                <div className="space-y-4 pt-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Product Visual (Image)</label>
                    <input
                        type="file"
                        accept="image/*"
                        required
                        onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                                setImageFile(e.target.files[0]);
                            }
                        }}
                        className="block w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:tracking-widest file:uppercase file:bg-border/50 file:text-foreground hover:file:bg-border/70 transition-colors"
                    />
                </div>

                <div className="pt-8">
                    <Button type="submit" disabled={isLoading || selectedSizes.length === 0} className="w-full py-4 tracking-[0.2em] text-xs">
                        {isLoading ? "Executing..." : "Inject into Database"}
                    </Button>
                </div>
            </form>
        </div>
    );
}
