import { Module } from "@nestjs/common";
import { SocialVerifier } from "./social-verifier";

@Module({
  providers: [SocialVerifier],
  exports: [SocialVerifier],
})
export class SocialModule {}
