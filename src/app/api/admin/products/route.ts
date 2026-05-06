import { NextResponse, type NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase/client";

function getAdminClient() {
  return getSupabaseAdmin();
}

// DELETE /api/admin/products?id=xxx
export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const supabase = getAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// PATCH /api/admin/products?id=xxx  — actualizar campos
export async function PATCH(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const supabase = getAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const body: Record<string, unknown> = await req.json() as Record<string, unknown>;
  const { error } = await supabase.from("products").update(body).eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

// POST /api/admin/products  — subir imagen + crear producto
export async function POST(req: NextRequest) {
  const supabase = getAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase service key not configured" }, { status: 500 });
  }

  const formData = await req.formData();
  const imageFile = formData.get("image") as File | null;
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const priceArs = Number(formData.get("price_ars"));
  const paymentLink = formData.get("payment_link") as string;
  const catalogSlug = formData.get("catalog_slug") as string;
  const featured = formData.get("featured") === "true";

  let imageUrl = "";

  if (imageFile && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const filePath = `${Date.now()}-${imageFile.name}`;

    const { error: uploadErr } = await supabase.storage
      .from("products")
      .upload(filePath, buffer, { contentType: "image/webp", upsert: false });

    if (uploadErr) {
      return NextResponse.json({ error: `Storage: ${uploadErr.message}` }, { status: 500 });
    }

    const { data: publicData } = supabase.storage.from("products").getPublicUrl(filePath);
    imageUrl = publicData.publicUrl;
  }

  const { data, error } = await supabase
    .from("products")
    .insert({ id: randomUUID(), name, description, price_ars: priceArs, payment_link: paymentLink, catalog_slug: catalogSlug, featured, image_url: imageUrl })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, product: data });
}
