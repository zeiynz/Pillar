import { content } from "@/app/(pillar)/content";

type SupabaseConfig = {
  restUrl: string;
  serviceRoleKey: string;
};

function getSupabaseConfig(): SupabaseConfig | null {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    return null;
  }

  return {
    restUrl: `${url.replace(/\/+$/, "")}/rest/v1`,
    serviceRoleKey,
  };
}

function productExists(slug: string) {
  return content.products.some((product) => product.slug === slug);
}

function supabaseHeaders(serviceRoleKey: string) {
  return {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
  };
}

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug || !productExists(slug)) {
    return Response.json({ error: "Unknown product." }, { status: 400 });
  }

  const config = getSupabaseConfig();
  if (!config) {
    return Response.json(
      { error: "Product analytics is not configured." },
      { status: 503 },
    );
  }

  const query = new URLSearchParams({
    select: "views,clicks",
    slug: `eq.${slug}`,
  });

  let response: Response;
  try {
    response = await fetch(`${config.restUrl}/product_metrics?${query}`, {
      headers: supabaseHeaders(config.serviceRoleKey),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Product metrics storage is unreachable.", error);
    return Response.json(
      { error: "Product analytics storage is unreachable." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Product metrics query failed.", response.status);
    return Response.json(
      { error: "Product analytics could not be loaded." },
      { status: 502 },
    );
  }

  let rows: unknown;
  try {
    rows = await response.json();
  } catch (error) {
    console.error("Product metrics query returned invalid JSON.", error);
    return Response.json(
      { error: "Product analytics returned an invalid response." },
      { status: 502 },
    );
  }
  if (!Array.isArray(rows)) {
    console.error("Product metrics query returned an invalid response.");
    return Response.json(
      { error: "Product analytics returned an invalid response." },
      { status: 502 },
    );
  }

  const row = rows[0] as Record<string, unknown> | undefined;
  if (
    row &&
    (typeof row.views !== "number" || typeof row.clicks !== "number")
  ) {
    console.error("Product metrics query returned invalid counts.");
    return Response.json(
      { error: "Product analytics returned invalid counts." },
      { status: 502 },
    );
  }

  return Response.json(
    {
      slug,
      views: row?.views ?? 0,
      clicks: row?.clicks ?? 0,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return Response.json({ error: "Invalid metric event." }, { status: 400 });
  }

  const eventBody = body as Record<string, unknown>;
  const { slug, event } = eventBody;
  if (
    typeof slug !== "string" ||
    !productExists(slug) ||
    (event !== "view" && event !== "click")
  ) {
    return Response.json({ error: "Invalid metric event." }, { status: 400 });
  }

  const config = getSupabaseConfig();
  if (!config) {
    return Response.json(
      { error: "Product analytics is not configured." },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch(
      `${config.restUrl}/rpc/increment_product_metric`,
      {
        method: "POST",
        headers: supabaseHeaders(config.serviceRoleKey),
        body: JSON.stringify({ p_slug: slug, p_event: event }),
        cache: "no-store",
      },
    );
  } catch (error) {
    console.error("Product metrics storage is unreachable.", error);
    return Response.json(
      { error: "Product analytics storage is unreachable." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Product metric increment failed.", response.status);
    return Response.json(
      { error: "Product analytics could not be updated." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
