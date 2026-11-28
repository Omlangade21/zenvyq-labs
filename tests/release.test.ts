import { describe, expect, it } from "vitest";
import { drafts, pendingDrafts } from "@/data/drafts";

/** Run with `npm run release-check` before any production merge. Fails while any draft copy is unapproved. */
describe.runIf(process.env.RELEASE_CHECK === "1")("release gate", () => {
  it("has no unapproved draft copy", () => {
    expect(pendingDrafts().map((k) => `${k}: ${drafts[k].where}`)).toEqual([]);
  });
});
