"use client";

import { useEffect, useRef } from "react";

const TICKER_TEXT = [
    "FREE SHIPPING OVER KES 5,000",
    "NEW DROP EVERY MONTH",
    "HANDCRAFTED IN NAIROBI",
    "LIMITED PIECES ONLY",
    "LIGHT PURE MINIMALIST",
    "OVERSIZED FITS. DISTINCT PRESENCE.",
];

export default function MarqueeTicker() {
    const text = TICKER_TEXT.join("   —   ");
    const repeated = `${text}   —   ${text}`;

    return (
        <div className="border-y border-border/50 py-4 overflow-hidden select-none">
            <div className="flex">
                <div
                    className="flex whitespace-nowrap animate-marquee text-[10px] tracking-[0.4em] text-muted uppercase"
                    style={{
                        animation: "marquee 30s linear infinite",
                    }}
                >
                    <span className="mr-8">{repeated}</span>
                    <span className="mr-8">{repeated}</span>
                </div>
            </div>
        </div>
    );
}
