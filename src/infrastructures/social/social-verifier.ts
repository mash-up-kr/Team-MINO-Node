import { Injectable, NotImplementedException } from "@nestjs/common";
import type { SocialCredentialInput, VerifiedIdentity } from "./social.type";

/**
 * 소셜 ID 토큰 검증과 Apple 토큰 폐기.
 * 검증 실패는 401 INVALID_SOCIAL_TOKEN, 제공자 장애는 502 PROVIDER_UNAVAILABLE로 던진다.
 */
@Injectable()
export class SocialVerifier {
  async verify(_credential: SocialCredentialInput): Promise<VerifiedIdentity> {
    throw new NotImplementedException();
  }

  async revokeApple(_refreshToken: string): Promise<void> {
    throw new NotImplementedException();
  }
}
