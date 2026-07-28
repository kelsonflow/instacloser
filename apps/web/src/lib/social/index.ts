import { MockFacebookProvider } from "./mock-facebook-provider";
import { MockInstagramProvider } from "./mock-instagram-provider";

export function getSocialProvider(objectType: string) {
  if (objectType === "facebook" || objectType === "page") {
    return new MockFacebookProvider();
  }

  return new MockInstagramProvider();
}
