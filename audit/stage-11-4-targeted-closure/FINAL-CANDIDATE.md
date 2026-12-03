# Stage 11.4 · Final candidate

| Поле | Значение |
|---|---|
| Статус | READY FOR INDEPENDENT REVIEW |
| База | `c215e05e8132550a662e49432864395d2e0fee16` |
| Коммит реализации | `66675c325052de011f294097e90eaacab1eda55c` |
| Ветка | `codex/stage-11-4-targeted-closure` |
| Worktree | `D:/Codex-private/Site-portfolio-stage-11-4` |
| BEFORE | [EN](http://127.0.0.1:17613/) · [RU](http://127.0.0.1:17613/ru/) |
| A · default | [EN](http://127.0.0.1:17614/) · [RU](http://127.0.0.1:17614/ru/) · [Creative work](http://127.0.0.1:17614/#creative-work) |
| B · portrait | [EN](http://127.0.0.1:17615/) · [RU](http://127.0.0.1:17615/ru/) |
| Частный пакет | `D:/Codex-private/Stage-11-4-targeted-closure-review/STAGE-11-4-INDEPENDENT-REVIEW.zip` |

Точный финальный SHA с коммитом отчётов записан в `git/SHAS.json` ZIP. Побайтовое сравнение проверенного и финального dist находится в `raw/final-build-equivalence.json`. SHA-256 ZIP хранится в соседнем файле `STAGE-11-4-INDEPENDENT-REVIEW.zip.sha256`. Внутри ZIP отдельный SHA-256 manifest для всех файлов, кроме самого manifest.

## Локальный повтор

В worktree установить зависимости и использовать оригиналы Stage 10.4.4 из зафиксированной локальной копии. Prebuild сверяет их хеши. Если кеш отсутствует, команда восстановления описана в [Stage 11.3](../stage-11-3-creative-range/FINAL-CANDIDATE.md).

```powershell
Set-Location 'D:/Codex-private/Site-portfolio-stage-11-4'
npm ci
Remove-Item Env:PORTFOLIO_REVIEW_HOME_PORTRAIT -ErrorAction SilentlyContinue
npm run build
npm run preview -- --host 127.0.0.1 --port 17614
```

B собирается отдельно и запускается на другом порту.

```powershell
$env:PORTFOLIO_REVIEW_HOME_PORTRAIT = '1'
npm run build -- --outDir .tmp/dist-portrait
Remove-Item Env:PORTFOLIO_REVIEW_HOME_PORTRAIT
npm run preview -- --outDir .tmp/dist-portrait --host 127.0.0.1 --port 17615
```
