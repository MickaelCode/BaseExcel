import { getIndexNowKey } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

export function GET(): Response {
  const key = getIndexNowKey();

  if (!key) {
    return new Response("IndexNow key not configured", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
