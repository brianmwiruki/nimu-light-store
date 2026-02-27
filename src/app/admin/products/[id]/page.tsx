import { redirect } from "next/navigation";
import { use } from "react";

export default function ProductIDRedirect({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    redirect(`/admin/products/${id}/edit`);
}
