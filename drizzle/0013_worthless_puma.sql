CREATE TABLE "auth_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_uid" text NOT NULL,
	"generation" integer DEFAULT 0 NOT NULL,
	"rotated_at" timestamp with time zone,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_identities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_uid" text NOT NULL,
	"provider" text NOT NULL,
	"provider_sub" text NOT NULL,
	"apple_refresh_token" text,
	"linked_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "auth_sessions_auth_uid_index" ON "auth_sessions" USING btree ("auth_uid");--> statement-breakpoint
CREATE UNIQUE INDEX "user_identities_provider_provider_sub_unique" ON "user_identities" USING btree ("provider","provider_sub");--> statement-breakpoint
CREATE UNIQUE INDEX "user_identities_auth_uid_provider_unique" ON "user_identities" USING btree ("auth_uid","provider");