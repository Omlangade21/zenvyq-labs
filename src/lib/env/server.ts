import "server-only";
import { featureStatus, parseServerEnv, type Feature, type ServerEnv } from "./schema";

/**
 * Server-only access to environment configuration. Importing this from a client component fails the build
 * (via the `server-only` package), which keeps secrets out of browser bundles.
 */
let cached: ServerEnv | undefined;
export function serverEnv(): ServerEnv {
  return (cached ??= parseServerEnv(process.env));
}

/** True only when the feature flag is on and every required variable is present. */
export function isFeatureEnabled(feature: Feature): boolean {
  return featureStatus(serverEnv(), feature).enabled;
}

export { featureStatus, type Feature } from "./schema";
