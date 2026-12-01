import type { ApiHealthResponse } from "@/types";

export async function GET() {
  const payload: ApiHealthResponse = { status: "ok" };
  return Response.json(payload, { status: 200 });
}
