import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase-admin";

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

        // Upload image to Supabase Storage
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const filename = `${Date.now()}-${imageFile.name.replaceAll(" ", "_")}`;

        const { error: uploadError } = await supabaseAdmin.storage
            .from("products")
            .upload(filename, buffer, {
                contentType: imageFile.type,
                upsert: false,
            });

        if (uploadError) {
            console.error("Supabase upload error:", uploadError);
            return NextResponse.json({ error: "Image upload failed" }, { status: 500 });
        }

        // Get the public URL for the uploaded image
        const { data: urlData } = supabaseAdmin.storage
            .from("products")
            .getPublicUrl(filename);

        const imageUrl = urlData.publicUrl;

        const sizes = formData.get("sizes") as string;
        const stock = parseInt(formData.get("stock") as string) || 0;
        const lowStockThreshold = parseInt(formData.get("lowStockThreshold") as string) || 5;

        const product = await prisma.product.create({
            data: {
                name,
                phrase: phrase || "",
                description: description || "",
                price,
                imageUrl,
                isAvailable: true,
                sizes: sizes || "S,M,L,XL",
                stock,
                lowStockThreshold,
            }
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("Product creation error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
