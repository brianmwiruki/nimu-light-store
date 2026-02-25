import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-border mt-32">
            <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm">
                <div className="space-y-4">
                    <h3 className="font-bold tracking-widest uppercase">Nimu Apparels</h3>
                    <p className="text-muted tracking-wide text-xs">
                        Dark Avant-Garde Minimal Streetwear. Oversized Fits. Distinct Presence.
                    </p>
                </div>

                <div className="space-y-4">
                    <h3 className="tracking-widest uppercase text-muted">Delivery</h3>
                    <ul className="space-y-2 text-xs text-muted">
                        <li>Delivered Today in Nairobi</li>
                        <li>Delivered Tomorrow Across Kenya</li>
                    </ul>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold mb-2">Delivery & Trust</h4>
                    <Link href="/faq" className="hover:text-foreground transition-colors">FAQ & Shipping</Link>
                    <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                    <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold mb-2">Connect</h4>
                    <a href="https://instagram.com/nimuapparels" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Instagram</a>
                    <Link href="/about" className="hover:text-foreground transition-colors">Manifesto</Link>
                    <a href="mailto:contact@nimuapparels.com" className="hover:text-foreground transition-colors">Contact</a>
                </div>
            </div>

            <div className="border-t border-border py-8 text-center text-xs text-muted tracking-widest uppercase">
                © {new Date().getFullYear()} Nimu Apparels. All rights reserved.
            </div>
        </footer>
    );
}
