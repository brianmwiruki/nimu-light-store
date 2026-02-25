export default function FAQPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Operations & Logistics
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">Frequently Asked Questions</p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-sm tracking-widest font-bold uppercase">1. How long does shipping take?</h2>
                    <p className="text-sm font-light leading-relaxed tracking-wide text-muted">
                        Standard fulfillment typically requires 5-7 business cycles (days) from the moment your order is confirmed. You will receive tracking coordinates once the package enters the logistics network.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm tracking-widest font-bold uppercase">2. What is the return policy?</h2>
                    <p className="text-sm font-light leading-relaxed tracking-wide text-muted">
                        Due to the highly limited nature of our drops, all acquisitions are largely considered final. However, if a garment arrives structurally compromised or incorrect, contact us within 48 hours for immediate resolution.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm tracking-widest font-bold uppercase">3. How does sizing work?</h2>
                    <p className="text-sm font-light leading-relaxed tracking-wide text-muted">
                        Our pieces are inherently constructed with oversized, drop-shoulder proportions. If you prefer a standard fit, size down. For the intended architectural silhouette, proceed with your true size.
                    </p>
                </div>

                <div className="space-y-4">
                    <h2 className="text-sm tracking-widest font-bold uppercase">4. Will Drop 01 be restocked?</h2>
                    <p className="text-sm font-light leading-relaxed tracking-wide text-muted">
                        No. Once an archive is closed, those specific iterations are retired permanently to preserve the integrity of the collection.
                    </p>
                </div>
            </div>
        </div>
    );
}
