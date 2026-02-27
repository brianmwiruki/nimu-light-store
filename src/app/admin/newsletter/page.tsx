import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function AdminNewsletter() {
    const session = await getServerSession();
    if (!session) redirect("/admin/login");

    const subscribers = await prisma.newsletter.findMany({
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Network List</h1>
                <p className="text-muted tracking-widest text-xs uppercase mt-2">Captured Storefront Interest Streams</p>
            </div>

            <div className="border border-border/50 p-8">
                {subscribers.length === 0 ? (
                    <p className="text-muted tracking-widest text-xs uppercase text-center py-12">No subscribers captured yet.</p>
                ) : (
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border/50 text-[10px] tracking-[0.2em] uppercase text-muted">
                                <th className="pb-4 font-normal">Captured Email</th>
                                <th className="pb-4 font-normal">Date Encoded</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                            {subscribers.map((sub: any) => (
                                <tr key={sub.id} className="text-sm tracking-wider">
                                    <td className="py-4 font-mono">{sub.email}</td>
                                    <td className="py-4 text-muted text-xs">
                                        {new Date(sub.createdAt).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
