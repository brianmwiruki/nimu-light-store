import NextAuth from "next-auth";
export const dynamic = "force-dynamic";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { rateLimit } from "@/lib/rate-limit";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials, req) {
                if (!credentials?.email || !credentials?.password) return null;

                // Simple rate limiting based on email identifier
                const { success } = rateLimit(`login_${credentials.email}`, {
                    limit: 5,
                    windowMs: 15 * 60 * 1000 // 15 minutes
                });

                if (!success) {
                    throw new Error("Too many login attempts. Please try again in 15 minutes.");
                }

                const user = await prisma.user.findUnique({ where: { email: credentials.email } });
                if (!user) return null;
                const passwordsMatch = await bcrypt.compare(credentials.password, user.password);
                if (passwordsMatch) return { id: user.id, email: user.email };
                return null;
            }
        })
    ],
    session: { strategy: "jwt" },
    pages: { signIn: "/admin/login" },
});

export { handler as GET, handler as POST };
