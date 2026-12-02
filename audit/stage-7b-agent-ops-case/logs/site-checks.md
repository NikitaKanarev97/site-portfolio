# Site checks · result lines

Full logs are kept locally (the repository ignores `*check*.log`). Local paths removed.

## `npm run check` · exit 0

```
                                    ~~~~~~~
Result (161 files): 
- 0 errors
- 0 warnings
- 164 hints
```

## `npm run check:content` · exit 0

```
    "builtHtml": 171
  },
  "findings": 0,
  "build": "dist"
}
```

## `node scripts/check-public-content.mjs --dist <4 rendered review pages>` · exit 0

```
    "builtHtml": 4
  },
  "findings": 0,
  "build": "<local path>"
}
```

## `npm run check:css` · exit 0

```
/preview/partner-portal-rebuild/ru: мёртвых правил 0
/preview/pawly-rebuild/en: мёртвых правил 0
/preview/pawly-rebuild/ru: мёртвых правил 0
/preview/vet-clinic-rebuild/en: мёртвых правил 0
/preview/vet-clinic-rebuild/ru: мёртвых правил 0
```

## `npm run check:harmony` · exit 0

```
(Use `node --trace-deprecation ...` to show where the warning was created)
/kit @1440: плашек 0, тезисов 0, подписей и абзацев 0
/kit @1024: плашек 0, тезисов 0, подписей и абзацев 0
/kit @390: плашек 0, тезисов 0, подписей и абзацев 0
✓ harmony-check: нарушений нет
```
