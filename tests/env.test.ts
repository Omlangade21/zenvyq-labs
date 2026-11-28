import { describe, expect, it } from "vitest";
import { featureStatus, parseServerEnv } from "@/lib/env/schema";

const secret32 = "x".repeat(32);

describe("server environment", () => {
  it("an empty environment parses and every feature is off", () => {
    const env = parseServerEnv({});
    expect(env.LEADS_NOTIFY_EMAIL).toBe("hello@zenvyqlabs.com");
    for (const f of ["mediaSync", "leadsApi", "chat"] as const) expect(featureStatus(env, f).enabled).toBe(false);
  });

  it(".env.example defaults keep every feature off", () => {
    const env = parseServerEnv({ FEATURE_MEDIA_SYNC: "false", FEATURE_LEADS_API: "false", FEATURE_CHAT: "false", YOUTUBE_CHANNEL_ID: "UChoDQl4nQWf-rkYMSRdvTIA", SUPABASE_URL: "", CRON_SECRET: "" });
    expect(featureStatus(env, "mediaSync")).toEqual({ enabled: false, reason: 'FEATURE_MEDIA_SYNC is not "true"' });
  });

  it("a flag alone cannot enable a half-configured integration (kill-switch safety)", () => {
    const env = parseServerEnv({ FEATURE_CHAT: "true" });
    const s = featureStatus(env, "chat");
    expect(s.enabled).toBe(false);
    expect(s.reason).toContain("ANTHROPIC_API_KEY");
    expect(s.reason).toContain("CHAT_MONTHLY_BUDGET_USD");
  });

  it("a fully configured feature is enabled", () => {
    const env = parseServerEnv({ FEATURE_CHAT: "true", ANTHROPIC_API_KEY: "k", CHAT_MONTHLY_BUDGET_USD: "20" });
    expect(featureStatus(env, "chat").enabled).toBe(true);
    expect(env.CHAT_MONTHLY_BUDGET_USD).toBe(20);
  });

  it("validation errors name the variable but never echo its value", () => {
    const leaked = "short-secret-value";
    expect(() => parseServerEnv({ CRON_SECRET: leaked })).toThrowError(/CRON_SECRET/);
    try { parseServerEnv({ CRON_SECRET: leaked }); } catch (e) { expect(String(e)).not.toContain(leaked); }
  });

  it("rejects a malformed YouTube channel id", () => {
    expect(() => parseServerEnv({ YOUTUBE_CHANNEL_ID: "@zenvyq-media" })).toThrowError(/YOUTUBE_CHANNEL_ID/);
    expect(parseServerEnv({ YOUTUBE_CHANNEL_ID: "UChoDQl4nQWf-rkYMSRdvTIA", CRON_SECRET: secret32 }).YOUTUBE_CHANNEL_ID).toBe("UChoDQl4nQWf-rkYMSRdvTIA");
  });
});
