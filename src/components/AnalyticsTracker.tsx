"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function AnalyticsTracker() {
    const pathname = usePathname();

    useEffect(() => {
        const trackView = async () => {
            try {
                await fetch("/api/analytics", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        type: "PAGE_VIEW",
                        path: pathname,
                    }),
                });
            } catch (err) {
                // Silent fail to not disrupt user experience
            }
        };

        trackView();
    }, [pathname]);

    return null;
}
