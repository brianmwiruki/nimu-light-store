import NextAuth from "next-auth";
export const dynamic = "force-dynamic";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) return null;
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
