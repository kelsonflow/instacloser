export type SocialPlatform = "instagram" | "facebook";

export interface SocialEvent {
  id: string;
  organizationId: string;
  platform: SocialPlatform;
  type: "comment" | "message";
  profileUsername: string;
  text: string;
  receivedAt: string;
}

export interface PublicReplyInput {
  conversationId: string;
  message: string;
}

export interface PrivateReplyInput {
  conversationId: string;
  message: string;
}

export interface SocialComment {
  id: string;
  text: string;
  authorUsername: string;
}

export interface SocialMessage {
  id: string;
  text: string;
  authorUsername: string;
}

export interface SocialProvider {
  connectAccount(): Promise<void>;
  refreshToken(): Promise<void>;
  receiveWebhook(payload: unknown): Promise<SocialEvent[]>;
  sendPublicReply(input: PublicReplyInput): Promise<void>;
  sendPrivateReply(input: PrivateReplyInput): Promise<void>;
  fetchComments(): Promise<SocialComment[]>;
  fetchMessages(): Promise<SocialMessage[]>;
}
