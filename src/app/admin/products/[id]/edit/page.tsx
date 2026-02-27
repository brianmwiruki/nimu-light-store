"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";
import Link from "next/link";
import Image from "next/image";

export default function EditProduct({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        phrase: "",
        description: "",
        price: "",
        stock: "0",
        lowStockThreshold: "5",
        isAvailable: true,
    });
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [currentImageUrl, setCurrentImageUrl] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products/${id}`);
                if (!res.ok) throw new Error("Failed to fetch product");
                const data = await res.json();
                setFormData({
                    name: data.name,
                    phrase: data.phrase,
                    description: data.description || "",
                    price: data.price.toString(),
                    stock: data.stock.toString(),
                    lowStockThreshold: data.lowStockThreshold.toString(),
                    isAvailable: data.isAvailable,
                });
                setSelectedSizes(data.sizes ? data.sizes.split(",") : ["S", "M", "L", "XL"]);
                setCurrentImageUrl(data.imageUrl);
            } catch (err) {
                setError("Could not load product data.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleSizeToggle = (size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedSizes.length === 0) {
            setError("Please select at least one available size.");
            return;
        }

        setIsSaving(true);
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
            data.append("isAvailable", formData.isAvailable.toString());
            if (imageFile) {
                data.append("image", imageFile);
            }

            const res = await fetch(`/api/products/${id}`, {
                method: "PATCH",
                body: data,
            });

            if (!res.ok) {
                const json = await res.json();
                throw new Error(json.error || "Failed to update product");
            }

            router.push("/admin/products");
            router.refresh();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this product?")) return;

        try {
            const res = await fetch(`/api/products/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                router.push("/admin/products");
                router.refresh();
            }
        } catch (err) {
            alert("Delete failed.");
        }
    };

    if (isLoading) return <div className="max-w-3xl mx-auto px-6 py-20 text-xs tracking-[0.2em] uppercase text-muted">Loading Matrix...</div>;

    return (
        <div className="max-w-3xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Modify Subject</h1>
                    <p className="text-muted tracking-widest text-xs uppercase mt-2">Adjust storefront inventory parameters</p>
                </div>
                <Link href="/admin/products" className="text-muted tracking-widest text-xs uppercase hover:text-foreground transition-colors">
                    Back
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
                        />
                    </div>
                    <div className="space-y-4">
                        <label className="text-xs tracking-widest text-muted uppercase">Low Stock Threshold</label>
                        <input
                            type="number"
                            required
                            min="0"
                            value={formData.lowStockThreshold}
                            onChange={(e) => setFormData({ ...formData, lowStockThreshold: e.target.value })}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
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
                </div>

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Status</label>
                    <select
                        value={formData.isAvailable ? "true" : "false"}
                        onChange={(e) => setFormData({ ...formData, isAvailable: e.target.value === "true" })}
                        className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground appearance-none"
                    >
                        <option value="true" className="bg-background">Available</option>
                        <option value="false" className="bg-background">Draft / Hidden</option>
                    </select>
                </div>

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Extended Concept</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="w-full bg-transparent border border-border/50 p-4 text-sm focus:outline-none focus:border-foreground transition-colors resize-none"
                    />
                </div>

                <div className="space-y-4">
                    <label className="text-xs tracking-widest text-muted uppercase">Product Visual (Leave empty to keep current)</label>
                    <div className="flex items-center gap-6">
                        {currentImageUrl && (
                            <div className="relative w-24 h-24 border border-border/50 bg-border/20">
                                <Image src={currentImageUrl} alt="Current" fill className="object-cover" />
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                if (e.target.files && e.target.files.length > 0) {
                                    setImageFile(e.target.files[0]);
                                }
                            }}
                            className="block w-full text-sm text-foreground file:mr-4 file:py-2 file:px-4 file:border-0 file:text-xs file:tracking-widest file:uppercase file:bg-border/50 file:text-foreground hover:file:bg-border/70 transition-colors"
                        />
                    </div>
                </div>

                <div className="pt-8 flex gap-4">
                    <Button type="submit" disabled={isSaving || selectedSizes.length === 0} className="flex-1 py-4 tracking-[0.2em] text-xs">
                        {isSaving ? "Updating..." : "Commit Changes"}
                    </Button>
                    <button
                        type="button"
                        onClick={handleDelete}
                        className="px-6 py-4 border border-red-900/50 text-red-500 hover:bg-red-900/10 transition-colors text-xs tracking-widest uppercase"
                    >
                        Delete
                    </button>
                </div>
            </form>
        </div>
    );
}
