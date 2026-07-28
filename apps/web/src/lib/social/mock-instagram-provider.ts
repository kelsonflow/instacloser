import type {
  PrivateReplyInput,
  PublicReplyInput,
  SocialComment,
  SocialEvent,
  SocialMessage,
  SocialProvider
} from "@instacloser/shared";

export class MockInstagramProvider implements SocialProvider {
  async connectAccount(): Promise<void> {}

  async refreshToken(): Promise<void> {}

  async receiveWebhook(payload: unknown): Promise<SocialEvent[]> {
    return [
      {
        id: crypto.randomUUID(),
        organizationId: "demo_org",
        platform: "instagram",
        type: "comment",
        profileUsername: "sofia.m",
        text: extractText(payload) ?? "Quanto custa o vestido azul?",
        receivedAt: new Date().toISOString()
      }
    ];
  }

  async sendPublicReply(_input: PublicReplyInput): Promise<void> {}

  async sendPrivateReply(_input: PrivateReplyInput): Promise<void> {}

  async fetchComments(): Promise<SocialComment[]> {
    return [{ id: "ig_comment_1", text: "Ainda tem tamanho M?", authorUsername: "ritacosta" }];
  }

  async fetchMessages(): Promise<SocialMessage[]> {
    return [{ id: "ig_msg_1", text: "Podem enviar o link?", authorUsername: "analopes" }];
  }
}

function extractText(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") {
    return null;
  }

  const maybeEntry = (payload as { entry?: unknown }).entry;
  if (!Array.isArray(maybeEntry) || maybeEntry.length === 0) {
    return null;
  }

  const first = maybeEntry[0];
  if (first && typeof first === "object" && "message" in first) {
    return String((first as { message?: unknown }).message ?? "");
  }

  return null;
}
