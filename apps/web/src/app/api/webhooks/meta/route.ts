import { NextRequest, NextResponse } from "next/server";
import { webhookQuerySchema } from "@instacloser/shared";
import { getSocialProvider } from "@/lib/social";

export async function GET(request: NextRequest) {
  const query = webhookQuerySchema.parse(Object.fromEntries(request.nextUrl.searchParams));
  const verifyToken = process.env.META_VERIFY_TOKEN;

  if (query["hub.mode"] === "subscribe" && query["hub.verify_token"] === verifyToken && query["hub.challenge"]) {
    return new NextResponse(query["hub.challenge"], { status: 200 });
  }

  return NextResponse.json({ error: "Invalid verification token" }, { status: 403 });
}

export async function POST(request: NextRequest) {
  const payload = await request.json();
  const objectType = typeof payload?.object === "string" ? payload.object : "instagram";
  const provider = getSocialProvider(objectType);
  const events = await provider.receiveWebhook(payload);

  const agentServiceUrl = process.env.AGENT_SERVICE_URL;
  const analyses = [];

  if (agentServiceUrl) {
    for (const event of events) {
      const response = await fetch(`${agentServiceUrl}/process`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          organizationId: event.organizationId,
          username: event.profileUsername,
          platform: event.platform,
          sourceType: event.type,
          sourceId: event.id,
          text: event.text
        })
      });

      if (response.ok) {
        analyses.push(await response.json());
      }
    }
  }

  return NextResponse.json({
    received: true,
    events,
    analyses,
    persistence: "mocked_until_prisma_is_wired_to_runtime"
  });
}
