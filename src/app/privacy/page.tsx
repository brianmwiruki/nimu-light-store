export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Privacy Policy
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">Data Handling Protocol</p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            <div className="space-y-8 text-sm font-light leading-loose tracking-wide text-muted">
                <p>
                    Nimu Apparels respects structural integrity, both in garments and in digital privacy. We collect only the data necessary to fulfill your order and optimize the system.
                </p>
                <h2 className="text-foreground tracking-widest uppercase text-xs pt-4 font-bold">1. Data Collection</h2>
                <p>
                    When you process an acquisition, we collect your name, email, phone number, and shipping address. This data is strictly utilized for logistics and fulfillment.
                </p>
                <h2 className="text-foreground tracking-widest uppercase text-xs pt-4 font-bold">2. Third-Party Sharing</h2>
                <p>
                    We do not sell your data. Information is only shared with essential operational partners: Paystack (for payment clearance) and our logistics handlers (for physical delivery).
                </p>
                <h2 className="text-foreground tracking-widest uppercase text-xs pt-4 font-bold">3. Security</h2>
                <p>
                    Our systems deploy strict HTTP headers, rate-limiting, and encrypted communication tunnels to ensure your data remains uncompromised during transit.
                </p>
                <p className="pt-8 text-xs">Last Updated: February 2026</p>
            </div>
        </div>
    );
}
