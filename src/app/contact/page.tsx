import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact — Reach Out",
    description:
        "Get in touch with Nimu Apparels via WhatsApp, TikTok, or email. We respond fast. Track your order or ask about sizing and delivery.",
};



export default function ContactPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-32 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase leading-none">
                    Contact
                </h1>
                <p className="text-xs tracking-[0.3em] text-muted uppercase">
                    Reach Out — We Respond Fast
                </p>
            </div>

            <div className="h-px w-24 bg-border/50" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* WhatsApp */}
                <a
                    href="https://wa.me/254700000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border/50 p-8 flex flex-col space-y-4 group hover:border-emerald-500/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        <span className="text-xs tracking-widest uppercase font-bold">WhatsApp</span>
                    </div>
                    <p className="text-sm text-muted tracking-wide">
                        Quick responses. Tap to chat directly.
                    </p>
                    <span className="text-xs tracking-widest text-muted group-hover:text-emerald-500 transition-colors mt-auto">
                        Chat Now →
                    </span>
                </a>

                {/* TikTok */}
                <a
                    href="https://www.tiktok.com/@miss_nimu.trendy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-border/50 p-8 flex flex-col space-y-4 group hover:border-sky-400/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                        </svg>
                        <span className="text-xs tracking-widest uppercase font-bold">TikTok</span>
                    </div>
                    <p className="text-sm text-muted tracking-wide">
                        Drops, fits, and behind-the-scenes on TikTok.
                    </p>
                    <span className="text-xs tracking-widest text-muted group-hover:text-sky-400 transition-colors mt-auto">
                        @miss_nimu.trendy →
                    </span>
                </a>

                {/* Email */}
                <a
                    href="mailto:contact@nimuapparels.com"
                    className="border border-border/50 p-8 flex flex-col space-y-4 group hover:border-foreground/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                        </svg>
                        <span className="text-xs tracking-widest uppercase font-bold">Email</span>
                    </div>
                    <p className="text-sm text-muted tracking-wide">
                        For business inquiries, collaborations, and support.
                    </p>
                    <span className="text-xs tracking-widest text-muted group-hover:text-foreground transition-colors mt-auto">
                        contact@nimuapparels.com →
                    </span>
                </a>

                {/* Order Tracking */}
                <Link
                    href="/track"
                    className="border border-border/50 p-8 flex flex-col space-y-4 group hover:border-foreground/50 transition-colors"
                >
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                        </svg>
                        <span className="text-xs tracking-widest uppercase font-bold">Track Order</span>
                    </div>
                    <p className="text-sm text-muted tracking-wide">
                        Check the status of your order with your reference number.
                    </p>
                    <span className="text-xs tracking-widest text-muted group-hover:text-foreground transition-colors mt-auto">
                        Track Now →
                    </span>
                </Link>
            </div>
        </div>
    );
}
