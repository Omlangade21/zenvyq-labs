# Repository, deployment and backup state

_Inspected 2026-11-28 before any Phase 2 change._

## Repository layout

One Git repository (`github.com/Omlangade21/zenvyq-labs`, **public**) with three worktrees under `~/Projects`:

| Worktree | Branch | HEAD | Uncommitted work |
|---|---|---|---|
| `zenvyq-labs-live` | `test/full-redesign` | `71ff0f1` Checkpoint: redesigned Zenvyq Labs website | Modified `next-env.d.ts`, `next.config.mjs`, `package.json`, `package-lock.json` (Next 14 → 15.5.28 bump, `outputFileTracingRoot`, postcss override). Untracked `zenvyq-redesign.patch` |
| `zenvyq-labs-redesign-v2` | `test/redesign-v2` | `532b231` Premium studio redesign (single-page) | Modified `next.config.mjs` (`outputFileTracingRoot`) |
| `zenvyq-labs-redesign-v3` | `test/redesign-v3` | `39e5b4c` Fix Next.js workspace root configuration | Clean |
| **`zenvyq-labs-phase2`** (new) | **`phase2/foundations`** | based on `origin/main` `a4c3f7f` | Phase A work |

`zenvyq-redesign.patch` (one `git format-patch` commit, "Premium studio redesign…", 51 files) is byte-identical to `~/Downloads/zenvyq-redesign.patch` (SHA-256 `f98ec239…a837c`). It is the v2 single-page redesign.

Remote branches: `main`, `test/redesign-v3`, `redesign/brand-theme-careers`, `docs/update-v3-readme`.

## Production: confirmed

| Fact | Evidence |
|---|---|
| Vercel production branch is **`main`** | GitHub deployment records: environment `Production` → `a4c3f7f` (the head of `origin/main`); other branches deploy as `Preview` |
| Deployed commit **`a4c3f7f`** "Merge pull request #2 from Omlangade21/test/redesign-v3" | Production deployment status `success`, 2026-10-31T20:33Z |
| Live site is the **v3 multi-page design** | `www.zenvyqlabs.com` serves "Build Better. Automate Smarter." hero; `/services`, `/projects`, `/about`, `/careers`, `/contact` return 200 |
| Apex redirects to `www` | `zenvyqlabs.com` → 308 → `www.zenvyqlabs.com` |

**Correction to the Phase 1 concern.** The audit worried that production and the redesign branches had diverged. They had, but PR #2 (merged 2026-11-01) brought `test/redesign-v3` into `main`. Production is now v3. Only the *local* `main` ref was stale (`7f13c7b`, the original site). That is why `origin/main` was used as the Phase 2 base and the local `main` was left untouched.

**Not on main:** `docs/update-v3-readme` (`b1bfbfa`, README for v3; its PR #3 was closed unmerged), `test/full-redesign`, and `test/redesign-v2`. None of them were changed.

## Dependency compatibility

- Production ran **Next 15.5.28 + React 18.3.1**. Next 15.5's published peer range is `react: ^18.2.0 || 19.0.0-rc… || ^19.0.0`, so React 18.3.1 is a **supported** combination. The App Router also renders with Next's own vendored React build. **No React 19 upgrade is required**, and none was made.
- `npm audit` flagged three moderate Next advisories fixed in **15.5.29** (GHSA-7qx7-33qx-rqx2, GHSA-f3mh-rxg3-f5g2, GHSA-pc58-hwjq-p385). Practical exposure on this site is low: no SVG image optimisation, no Edge-runtime routes, and it is not self-hosted. The patch was still applied as **its own commit** (`d023c71`) so it can be reviewed or reverted on its own. Typecheck and build pass on it.
- Tailwind stays on 3.4. There were no major-version changes.

## Backup (verified)

Location: `~/Backups/zenvyq-labs/2026-11-28-pre-phase2/` (12 MB, outside every worktree)

| Item | Content |
|---|---|
| `zenvyq-labs-all-refs.bundle` | `git bundle --all`: every local branch, remote-tracking ref and worktree HEAD |
| `refs.txt`, `worktrees.txt` | Exact ref → SHA map and worktree list at backup time |
| `patches/*.uncommitted.diff` | Binary-safe `git diff HEAD` of each worktree's uncommitted changes |
| `patches/*.status.txt` | `git status --ignored` of each worktree |
| `patches/zenvyq-redesign.patch`, `patches/zenvyq-patch-inspection/` | The patch file and the `~/Projects/zenvyq-patch-inspection` folder (2 format-patches + zip) |
| `worktrees/*.tgz` | Full working trees incl. untracked/ignored files (excluding `node_modules`, `.next`) |
| `deployment/` | GitHub deployment list, production deployment status, live response headers |
| `SHA256SUMS` | Checksums of all of the above |

Verification performed:
1. `shasum -c SHA256SUMS`: all OK.
2. `git bundle verify`: OK; `git ls-remote` on the bundle matches all 9 refs in `refs.txt` exactly.
3. Cloned the bundle to a scratch directory; `git apply --check` of the `live` and `v2` uncommitted diffs onto their branches: both apply cleanly.
4. `tar -tzf` of every archive succeeded (live archive contains `zenvyq-redesign.patch` and `.git/HEAD`).

### Restore

```bash
git clone ~/Backups/zenvyq-labs/2026-11-28-pre-phase2/zenvyq-labs-all-refs.bundle restored
cd restored && git checkout test/full-redesign
git apply ~/Backups/zenvyq-labs/2026-11-28-pre-phase2/patches/zenvyq-labs-live.uncommitted.diff
```

## Zenvyq Media channel: resolved

| Check | Result |
|---|---|
| `https://www.youtube.com/@zenvyq-media` | canonical `https://www.youtube.com/channel/UChoDQl4nQWf-rkYMSRdvTIA`, `og:title` "Zenvyq Media", `externalId` `UChoDQl4nQWf-rkYMSRdvTIA` |
| `https://www.youtube.com/feeds/videos.xml?channel_id=UChoDQl4nQWf-rkYMSRdvTIA` | HTTP 200, author "Zenvyq Media", 2 public uploads (latest 2026-11-27) |

Stored in `src/config/site.ts` (`site.media.channelId`) and `.env.example` (`YOUTUBE_CHANNEL_ID`). **Please confirm this is your channel.**

## Safety rules followed

- No branch, worktree, stash or file outside `zenvyq-labs-phase2` was modified, reset, cleaned or deleted.
- Only `git fetch` (remote-tracking refs) and `git worktree add` touched shared Git state.
- Nothing was pushed. No Vercel, DNS or production setting was changed.
