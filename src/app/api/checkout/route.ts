import { NextResponse, type NextRequest } from "next/server";

// ─── Types ────────────────────────────────────────────────────────────────────

type CheckoutItem = {
  id: string;
  title: string;
  unit_price: number;
  quantity: number;
};

type CheckoutCustomer = {
  name: string;
  email: string;
  phone?: string;
};

type CheckoutBody = {
  items: CheckoutItem[];
  customer: CheckoutCustomer;
  notes?: string;
};

type MercadoPagoPreference = {
  id: string;
  init_point: string;
  sandbox_init_point: string;
};

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const accessToken = process.env.MP_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json(
      { error: "Mercado Pago no está configurado. Agregá MP_ACCESS_TOKEN al .env.local" },
      { status: 503 },
    );
  }

  let body: CheckoutBody;
  try {
    body = await req.json() as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "Body inválido" }, { status: 400 });
  }

  const { items, customer } = body;

  if (!items?.length || !customer?.email) {
    return NextResponse.json({ error: "Faltan datos de items o cliente" }, { status: 422 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const isSandbox = accessToken.startsWith("TEST-");

  const preference = {
    items: items.map((item) => ({
      id: item.id,
      title: item.title,
      quantity: item.quantity,
      unit_price: item.unit_price,
      currency_id: "ARS",
    })),
    payer: {
      name: customer.name,
      email: customer.email,
      phone: customer.phone ? { number: customer.phone } : undefined,
    },
    back_urls: {
      success: `${baseUrl}/checkout/success`,
      pending: `${baseUrl}/checkout/pending`,
      failure: `${baseUrl}/checkout/failure`,
    },
    auto_return: "approved",
    statement_descriptor: "Ivan Arte",
    external_reference: `order-${Date.now()}`,
  };

  const mpRes = await fetch("https://api.mercadopago.com/checkout/preferences", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(preference),
  });

  if (!mpRes.ok) {
    const errData = await mpRes.json().catch(() => ({})) as Record<string, unknown>;
    console.error("MP error:", errData);
    return NextResponse.json(
      { error: "Error al crear preferencia en Mercado Pago" },
      { status: 502 },
    );
  }

  const mpData = await mpRes.json() as MercadoPagoPreference;
  const checkoutUrl = isSandbox ? mpData.sandbox_init_point : mpData.init_point;

  return NextResponse.json({ checkoutUrl, preferenceId: mpData.id });
}
