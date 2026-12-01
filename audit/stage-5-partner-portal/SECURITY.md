# Lockfile audit

The current lockfile reports 15 findings, including 1 critical, 10 high, 3 moderate and 1 low. The production-only dependency graph has 12 findings. The classifications below follow npm's production graph, which can include a package declared directly as dev tooling when it is also reachable transitively through Astro. The report covers dependency exposure from inspection. Advisory reachability through every host or build integration remains unverified.

| Package | Severity · graph | Reachability in this candidate | Remediation |
| --- | --- | --- | --- |
| astro | Critical · prod, direct | Includes a critical AVIF optimization advisory. Static build uses trusted local inputs, and the private review server is loopback-only. No server islands or remote image upload showed up in these pilot routes. Full-site reachability is unverified. | Release blocker until patched Astro/toolchain and image pipeline are validated. npm proposes a breaking Astro upgrade. |
| devalue | High · prod, transitive | Serialization advisories. Pilot pages render static copy and a fixed manifest. Untrusted serializer input was not found on these routes. | Bring patched devalue in via a compatible parent update and repeat rendering QA. |
| esbuild | Low · prod, transitive | Windows development tooling. Relevant to dev-server isolation, absent as a runtime endpoint in static output. | Patch through the Astro/Vite upgrade. |
| fast-uri | High · dev, transitive | URI parsing used by tooling. No accepted user URI input in reviewed case. | Update compatible transitive dependency. |
| fflate | Moderate · dev, transitive | Malformed ZIP processing in tooling. No website ZIP extraction endpoint. Python zipfile generates the handoff. | Update transitive dependency and Satori if the range requires it. |
| js-yaml | High · prod, transitive | Build-time parser. Repo-controlled input on these pages. | Update compatible parser through the parent. |
| satori | Moderate · dev, direct | Build tooling for OG content. No untrusted case input observed. | Update Satori and verify generated OG output. |
| sharp | High · prod and dev, direct | Native image codecs can be reached by image processing tooling. Approved fixture assets only in this pilot. | Patched binaries and Astro dependency alignment, then verify image output. |
| smol-toml | Moderate · prod, transitive | Build-time configuration parser. No TOML upload in the case. | Update compatible parser. |
| source-map-js | High · prod, transitive | Toolchain source-map parsing. No user-supplied maps in the case. | Update compatible tooling. |
| svgo | High · prod, transitive | SVG build tooling. No SVG upload or sanitizer reliance in the case. | Update patched optimizer, retain trusted input boundary. |
| undici | High · prod, transitive | Tooling HTTP requests. Static pages have no backend fetcher. Dev/build integrations require separate validation. | Update patch level through dependency parents and validate redirects/network paths. |
| vite | High · prod, transitive | Development server and editor middleware. Stage 5 server listens on 127.0.0.1 and applies a Host check. Static production build does not expose Vite dev. | Patch Vite and affected editor tooling before shared dev exposure. |
| zod | High · prod, transitive | Validation can be exposed to oversized collections. Case input is the explicit fixed allowlist. | Upgrade with Astro, retest collection validation. |
| zod-to-ts | High · prod, transitive | Inherits Zod finding through tooling. | Upgrade parent and patched Zod together. |

Raw `npm audit --json` and `npm audit --omit=dev --json` reports in the private logs include advisory IDs, affected ranges and npm's proposed versions. Stage 5 retains the pinned lockfile.
