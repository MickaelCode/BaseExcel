import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  getAllCanonicalSiteUrls,
  submitUrlsToIndexNow,
} from "@/lib/indexnow";

function isAuthorized(request: NextRequest): boolean {
  const secret = process.env.INDEXNOW_WEBHOOK_SECRET?.trim();
  if (!secret) return false;

  const authHeader = request.headers.get("authorization") ?? "";
  const prefix = "Bearer ";
  if (!authHeader.startsWith(prefix)) return false;

  const provided = authHeader.slice(prefix.length).trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(secret, "utf8");
  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Non autorisé." },
      { status: 401 }
    );
  }

  let body: { urls?: unknown; all?: unknown; event?: unknown };
  try {
    body = (await request.json()) as {
      urls?: unknown;
      all?: unknown;
      event?: unknown;
    };
  } catch {
    return NextResponse.json(
      { ok: false, error: "Corps JSON invalide." },
      { status: 400 }
    );
  }

  const urlsToNotify: string[] =
    body.all === true
      ? getAllCanonicalSiteUrls()
      : Array.isArray(body.urls)
      ? body.urls.filter((item): item is string => typeof item === "string")
      : [];

  if (urlsToNotify.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Spécifiez { "all": true } ou un tableau non vide { "urls": ["https://excelbase.fr/..."] }.',
      },
      { status: 400 }
    );
  }

  const result = await submitUrlsToIndexNow(urlsToNotify);

  return NextResponse.json(
    {
      ...result,
      event:
        typeof body.event === "string"
          ? body.event
          : "publish_or_update",
    },
    { status: result.ok ? 200 : result.status }
  );
}
