"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/Button";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            });

            if (res?.error) {
                setError("Invalid credentials. Please attempt again.");
            } else {
                router.push("/admin");
                router.refresh();
            }
        } catch (err) {
            setError("Authentication service unavailable.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center -mt-20">
            <div className="w-full max-w-sm px-6">
                <div className="mb-12 text-center">
                    <h1 className="text-xl tracking-[0.2em] font-bold uppercase">Nimu System</h1>
                    <p className="text-xs text-muted tracking-wide mt-2">SECURE PORTAL ACCESS</p>
                </div>

                <form onSubmit={onSubmit} className="space-y-6">
                    {error && (
                        <div className="p-3 text-xs tracking-widest uppercase bg-red-950/50 text-red-500 border border-red-900/50 text-center">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-xs tracking-widest text-muted uppercase">Email Identity</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="OPERATOR EMAIL"
                        />
                    </div>

                    <div className="space-y-4 pb-4">
                        <label className="block text-xs tracking-widest text-muted uppercase">Access Code</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent border-b border-border/50 pb-2 text-sm focus:outline-none focus:border-foreground transition-colors"
                            placeholder="••••••••••••"
                        />
                    </div>

                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 tracking-[0.2em] uppercase text-xs"
                    >
                        {isLoading ? "Authenticating..." : "Establish Connection"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
