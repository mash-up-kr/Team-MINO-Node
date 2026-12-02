import {
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/**
 * 꾹이 발급한 로그인 세션. 기기마다 하나씩 생긴다.
 * 프로필 등록 전 계정도 세션을 가지므로 users와 외래키로 묶지 않는다.
 */
export const authSessions = pgTable(
  "auth_sessions",
  {
    // access 토큰의 sid
    id: uuid().primaryKey().defaultRandom(),
    authUid: text().notNull(),
    // refresh 토큰을 회전할 때마다 1씩 올린다. 직전 값은 rotated_at부터 60초 동안만 받는다.
    generation: integer().notNull().default(0),
    rotatedAt: timestamp({ withTimezone: true }),
    expiresAt: timestamp({ withTimezone: true }).notNull(),
    createdAt: timestamp({ withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index().on(t.authUid)],
);
