import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { writeFile } from "fs/promises";
import path from "path";

// Allow handling FormData logic
export const config = {
    api: {
        bodyParser: false,
    },
};

export async function GET() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(products);
}

export async function POST(request: Request) {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const formData = await request.formData();
        const name = formData.get("name") as string;
        const phrase = formData.get("phrase") as string;
        const description = formData.get("description") as string;
        const price = parseFloat(formData.get("price") as string);
        const imageFile = formData.get("image") as File;

        if (!name || isNaN(price) || !imageFile) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Handle Image Upload locally
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const filename = `${Date.now()}-${imageFile.name.replaceAll(" ", "_")}`;
        const uploadPath = path.join(process.cwd(), "public/products", filename);

        await writeFile(uploadPath, buffer);
        const imageUrl = `/products/${filename}`;

        const product = await prisma.product.create({
            data: {
                name,
                phrase: phrase || "",
                description: description || "",
                price,
                imageUrl,
                isAvailable: true,
            }
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("Product creation error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
