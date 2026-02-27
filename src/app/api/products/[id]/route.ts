import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase-admin";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const product = await prisma.product.findUnique({
            where: { id }
        });

        if (!product) {
            return NextResponse.json({ error: "Product not found" }, { status: 404 });
        }

        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { id } = await params;
        const formData = await request.formData();

        const name = formData.get("name") as string;
        const phrase = formData.get("phrase") as string;
        const description = formData.get("description") as string;
        const price = parseFloat(formData.get("price") as string);
        const sizes = formData.get("sizes") as string;
        const stock = parseInt(formData.get("stock") as string);
        const lowStockThreshold = parseInt(formData.get("lowStockThreshold") as string);
        const isAvailable = formData.get("isAvailable") === "true";
        const imageFile = formData.get("image") as File | null;

        let imageUrl: string | undefined;

        if (imageFile && imageFile.size > 0) {
            const buffer = Buffer.from(await imageFile.arrayBuffer());
            const filename = `${Date.now()}-${imageFile.name.replaceAll(" ", "_")}`;

            const { error: uploadError } = await supabaseAdmin.storage
                .from("products")
                .upload(filename, buffer, {
                    contentType: imageFile.type,
                    upsert: false,
                });

            if (!uploadError) {
                const { data: urlData } = supabaseAdmin.storage
                    .from("products")
                    .getPublicUrl(filename);
                imageUrl = urlData.publicUrl;
            }
        }

        // Update fields
        const product = await prisma.product.update({
            where: { id },
            data: {
                name,
                phrase,
                description,
                price: isNaN(price) ? undefined : price,
                isAvailable,
                stock: isNaN(stock) ? undefined : stock,
                lowStockThreshold: isNaN(lowStockThreshold) ? undefined : lowStockThreshold,
                sizes,
                imageUrl: imageUrl || undefined,
            }
        });

        return NextResponse.json(product);
    } catch (error) {
        console.error("Product update error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    try {
        const { id } = await params;
        await prisma.product.delete({
            where: { id }
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
