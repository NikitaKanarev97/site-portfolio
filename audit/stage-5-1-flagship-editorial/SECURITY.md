# Stage 5.1 · security and release gate

**Production BLOCKED.** The lockfile and dependency graph carry the same advisory IDs and package severities as Stage 5. Fresh npm audit runs on 1 December 2026 both returned exit 1.

| Graph | Stage 5 | Stage 5.1 | Delta |
| --- | --- | --- | --- |
| All dependencies | 1 critical, 10 high, 3 moderate, 1 low | 1 critical, 10 high, 3 moderate, 1 low | No new or removed package/advisory IDs, no severity change. |
| Production reachability | 1 critical, 9 high, 1 moderate, 1 low | 1 critical, 9 high, 1 moderate, 1 low | Same. |

Npm reports Astro `5.18.2` on this branch within the affected range for AVIF image optimization, with a major upgrade proposed. The input review for this case observed trusted fixture assets. Full-site capability, build-tool and deployment reachability require separate validation. [Astro advisory](https://github.com/advisories/GHSA-26w7-cxv4-gfx2)

## Separate remediation gate

1. Start a dedicated dependency branch from the release candidate. Choose supported fixed Astro and Node/toolchain versions. Follow each npm advisory to a fixed package version through compatible parents. Rebuild the lockfile with an explicit review of transitive changes. This editorial branch makes no dependency changes.
2. Repeat clean install and both audit graphs. Validate Astro/Sharp output for the actual site’s image formats, including AVIF, with trusted test inputs. Verify generated images and OG output, bundle and static file changes, and all public EN/RU routes.
3. Run browser, a11y, responsive and route tests with the patched toolchain and repeat the private/public boundary tests. Check preview and production configuration in the owner-approved release workflow. Request separate security and publication approval before release.

## Private boundary evidence

The candidate and production preview listeners used 127.0.0.1. All 52 allowlist IDs match their expected SHA-256. The review server rejected an invalid digest, unsupported method, mismatched Host, unknown ID and encoded traversal path. GET, HEAD, ordinary/suffix ranges and 416 behavior were checked. Production preview returned 404 for both private specimen URLs and all allowlist IDs. The scan checked 1,861 files in dist/public against 50 Portal digests and private markers. Git holds code and textual records only. Raw npm JSON, process bindings and per-check outputs are in the offline package.

The local Vercel config has no opt-out for this branch. Remote project configuration and deployment history were unverified. Work stayed local with no push, merge, deployed preview or external sharing initiated.
