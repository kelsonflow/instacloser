import type {
  PrivateReplyInput,
  PublicReplyInput,
  SocialComment,
  SocialEvent,
  SocialMessage,
  SocialProvider
} from "@instacloser/shared";

export class MockFacebookProvider implements SocialProvider {
  async connectAccount(): Promise<void> {}

  async refreshToken(): Promise<void> {}

  async receiveWebhook(_payload: unknown): Promise<SocialEvent[]> {
    return [
      {
        id: crypto.randomUUID(),
        organizationId: "demo_org",
        platform: "facebook",
        type: "message",
        profileUsername: "carlareis",
        text: "Fazem entregas para Sintra?",
        receivedAt: new Date().toISOString()
      }
    ];
  }

  async sendPublicReply(_input: PublicReplyInput): Promise<void> {}

  async sendPrivateReply(_input: PrivateReplyInput): Promise<void> {}

  async fetchComments(): Promise<SocialComment[]> {
    return [{ id: "fb_comment_1", text: "Adorei esta colecao!", authorUsername: "analopes" }];
  }

  async fetchMessages(): Promise<SocialMessage[]> {
    return [{ id: "fb_msg_1", text: "A minha encomenda chegou danificada.", authorUsername: "jnunes" }];
  }
}
