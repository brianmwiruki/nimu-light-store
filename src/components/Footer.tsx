"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-border mt-32">
            <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 text-sm">
                <div className="space-y-4">
                    <h3 className="font-bold tracking-widest uppercase">Nimu Apparels</h3>
                    <p className="text-muted tracking-wide text-xs">
                        Light Pure Minimalist Streetwear. Oversized Fits. Distinct Presence.
                    </p>
                </div>

                <div className="space-y-4">
                    <h3 className="tracking-widest uppercase text-muted">Delivery</h3>
                    <ul className="space-y-2 text-xs text-muted">
                        <li>Nairobi — 24 Hours</li>
                        <li>Across Kenya — 3 Days</li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h3 className="tracking-widest uppercase text-muted">Join the Collective</h3>
                    <p className="text-[10px] text-muted tracking-widest uppercase max-w-[200px]">Subscribe for drop alerts and creative context.</p>
                    <form
                        className="flex flex-col space-y-2"
                        onSubmit={async (e) => {
                            e.preventDefault();
                            const form = e.currentTarget;
                            const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                            try {
                                const res = await fetch("/api/newsletter", {
                                    method: "POST",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({ email }),
                                });
                                if (res.ok) {
                                    alert("SUBSCRIBED");
                                    form.reset();
                                } else {
                                    const data = await res.json();
                                    alert(data.error || "FAILED");
                                }
                            } catch (err) {
                                alert("ERROR");
                            }
                        }}
                    >
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="EMAIL@"
                            className="bg-transparent border-b border-border py-2 text-xs focus:outline-none focus:border-foreground transition-colors tracking-widest uppercase"
                        />
                        <button type="submit" className="text-[10px] tracking-[0.3em] uppercase text-left hover:text-muted transition-colors pt-2">
                            Enter
                        </button>
                    </form>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold mb-2">Delivery & Trust</h4>
                    <Link href="/faq" className="hover:text-foreground transition-colors">FAQ & Shipping</Link>
                    <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                    <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold mb-2">Connect</h4>
                    <a href="https://www.tiktok.com/@miss_nimu.trendy" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">TikTok</a>
                    <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
                    <Link href="/about" className="hover:text-foreground transition-colors">Manifesto</Link>
                    <Link href="/track" className="hover:text-foreground transition-colors">Track Order</Link>
                </div>
            </div>

            <div className="border-t border-border py-8 text-center text-xs text-muted tracking-widest uppercase">
                © {new Date().getFullYear()} Nimu Apparels. All rights reserved. Handcrafted in Nairobi, Kenya.
            </div>
        </footer>
    );
}
