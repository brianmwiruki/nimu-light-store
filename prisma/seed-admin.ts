import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash("masteradmin2026", 10);
    const admin = await prisma.user.upsert({
        where: { email: "admin@nimuapparels.com" },
        update: {},
        create: {
            email: "admin@nimuapparels.com",
            password: hashedPassword,
        },
    });
    console.log("Admin seeded:", admin.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
