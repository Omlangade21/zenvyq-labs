import { z } from "zod";

/**
 * Server-side environment schema (Phase 2 foundations).
 *
 * Rules:
 *  - Secrets are NEVER prefixed NEXT_PUBLIC_ (tests/secrets.test.ts enforces this across src/).
 *  - Every external integration is OFF unless its FEATURE_* flag is "true" AND its required variables are present.
 *    A flag alone cannot switch on a half-configured integration: the feature reports itself disabled with a reason.
 *  - No external service is connected by these definitions; they only describe what Phase D/E will need.
 *
 * Kept free of `server-only` so it can be unit-tested; import from "@/lib/env/server" in application code.
 */
const flag = z
  .enum(["true", "false", "1", "0", ""])
  .optional()
  .transform((v) => v === "true" || v === "1");
const secret = z.string().trim().min(1).optional();
const emptyToUndefined = (v: unknown) => (v === "" ? undefined : v);

export const serverEnvSchema = z.object({
  // Feature flags / kill switches
  FEATURE_MEDIA_SYNC: flag,
  FEATURE_LEADS_API: flag,
  FEATURE_CHAT: flag,

  // Supabase (Phase D/E; requires cost approval)
  SUPABASE_URL: z.preprocess(emptyToUndefined, z.url().optional()),
  SUPABASE_SERVICE_ROLE_KEY: secret,

  // YouTube / Zenvyq Media (Phase D)
  YOUTUBE_CHANNEL_ID: z.preprocess(emptyToUndefined, z.string().regex(/^UC[\w-]{22}$/, "must be a UC… channel id").optional()),
  YOUTUBE_API_KEY: secret,
  WEBSUB_CALLBACK_SECRET: z.preprocess(emptyToUndefined, z.string().min(32, "must be at least 32 characters").optional()),
  CRON_SECRET: z.preprocess(emptyToUndefined, z.string().min(32, "must be at least 32 characters").optional()),
  REVALIDATE_SECRET: z.preprocess(emptyToUndefined, z.string().min(32, "must be at least 32 characters").optional()),

  // Leads & email (Phase E; provider not yet chosen)
  LEADS_NOTIFY_EMAIL: z.preprocess(emptyToUndefined, z.email().default("hello@zenvyqlabs.com")),
  EMAIL_PROVIDER_API_KEY: secret,
  EMAIL_FROM: z.preprocess(emptyToUndefined, z.string().optional()),
  TURNSTILE_SECRET_KEY: secret,

  // AI chatbot (Phase E; requires cost approval)
  ANTHROPIC_API_KEY: secret,
  CHAT_MODEL: z.preprocess(emptyToUndefined, z.string().optional()),
  CHAT_MONTHLY_BUDGET_USD: z.preprocess(emptyToUndefined, z.coerce.number().positive().max(500).optional()),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export type Feature = "mediaSync" | "leadsApi" | "chat";
export type FeatureStatus = { enabled: boolean; reason?: string };

const requirements: Record<Feature, { flag: keyof ServerEnv; needs: (keyof ServerEnv)[] }> = {
  mediaSync: { flag: "FEATURE_MEDIA_SYNC", needs: ["YOUTUBE_CHANNEL_ID", "SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY", "CRON_SECRET"] },
  leadsApi: { flag: "FEATURE_LEADS_API", needs: ["EMAIL_PROVIDER_API_KEY", "EMAIL_FROM"] },
  chat: { flag: "FEATURE_CHAT", needs: ["ANTHROPIC_API_KEY", "CHAT_MONTHLY_BUDGET_USD"] },
};

/** Parse an env object. Errors name the variable and the rule, never the value. */
export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(source);
  if (!result.success) {
    const problems = result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid server environment: ${problems}`);
  }
  return result.data;
}

export function featureStatus(env: ServerEnv, feature: Feature): FeatureStatus {
  const r = requirements[feature];
  if (!env[r.flag]) return { enabled: false, reason: `${r.flag} is not "true"` };
  const missing = r.needs.filter((k) => env[k] === undefined || env[k] === "");
  return missing.length ? { enabled: false, reason: `missing ${missing.join(", ")}` } : { enabled: true };
}
