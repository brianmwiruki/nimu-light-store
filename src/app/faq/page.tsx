import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "FAQ — Shipping, Sizing & Returns",
    description:
        "Nimu Apparels FAQ. Delivery within 24 hours in Nairobi, 3 days across Kenya. Sizing guide, return policy, and more.",
};

const faqs = [
    {
        q: "How long does delivery take?",
        a: (
            <span>
                <strong className="text-foreground">Within Nairobi: 24 hours.</strong> Once your payment is confirmed, your order ships same day or next morning.
                <br /><br />
                <strong className="text-foreground">Across Kenya: 3 business days.</strong> We deliver to all counties. You&apos;ll receive a tracking reference once your package enters the logistics network.
            </span>
        ),
        highlight: true,
    },
    {
        q: "How much does shipping cost?",
        a: "Nairobi delivery is KES 200. Nationwide (outside Nairobi) is KES 500. Orders above KES 5,000 qualify for free shipping within Nairobi.",
    },
    {
        q: "What is the return policy?",
        a: "Due to the limited nature of our drops, all sales are final. However, if a garment arrives damaged or incorrect, contact us within 48 hours via WhatsApp or email and we'll resolve it immediately.",
    },
    {
        q: "How does sizing work?",
        a: "Our pieces are built with oversized, drop-shoulder proportions. If you prefer a standard fit, size down one. For the intended architectural silhouette, go with your true size.",
    },
    {
        q: "Will sold-out pieces be restocked?",
        a: "No. Once a drop closes, those specific pieces are retired permanently to preserve the integrity of each archive. Subscribe to drop alerts on TikTok (@miss_nimu.trendy) to be first when the next drop lands.",
    },
    {
        q: "How do I track my order?",
        a: "Use the Track Order page on our site. Enter your payment reference number to get real-time status updates on your order.",
    },
    {
        q: "Can I change or cancel my order?",
        a: "Contact us within 1 hour of placing your order via WhatsApp. After that, the order has usually entered processing and cannot be modified.",
    },
];

export default function FAQPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Operations &amp; Logistics
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">Frequently Asked Questions</p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            {/* Delivery highlight box */}
            <div className="border border-emerald-500/30 bg-emerald-500/5 p-6 space-y-4">
                <p className="text-[10px] tracking-[0.5em] uppercase text-emerald-500">Delivery Times</p>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-2xl font-bold tracking-tight">24 hrs</p>
                        <p className="text-xs text-muted tracking-wider mt-1">Within Nairobi</p>
                    </div>
                    <div className="border-l border-border/30 pl-4">
                        <p className="text-2xl font-bold tracking-tight">3 Days</p>
                        <p className="text-xs text-muted tracking-wider mt-1">Across Kenya</p>
                    </div>
                </div>
            </div>

            <div className="space-y-0 divide-y divide-border/30">
                {faqs.map((faq, i) => (
                    <div key={i} className={`py-8 space-y-3 ${faq.highlight ? "border-l-2 border-emerald-500/50 pl-6 -ml-6" : ""}`}>
                        <h2 className="text-sm tracking-widest font-bold uppercase text-foreground">
                            {i + 1}. {faq.q}
                        </h2>
                        <p className="text-sm font-light leading-relaxed tracking-wide text-muted">
                            {faq.a}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
