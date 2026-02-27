"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function Tracker() {
    const searchParams = useSearchParams();

    useEffect(() => {
        const ref = searchParams.get("ref") || searchParams.get("coupon");
        if (ref) {
            localStorage.setItem("referral_coupon", ref.toUpperCase());
            console.log("Referral captured:", ref.toUpperCase());
        }
    }, [searchParams]);

    return null;
}

export default function ReferralTracker() {
    return (
        <Suspense fallback={null}>
            <Tracker />
        </Suspense>
    );
}
