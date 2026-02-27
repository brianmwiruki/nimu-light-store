import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import CouponManager from "./CouponManager";

export default async function AdminCoupons() {
    const session = await getServerSession();
    if (!session) redirect("/admin/login");

    return (
        <div className="max-w-7xl mx-auto px-6 py-20">
            <CouponManager />
        </div>
    );
}
