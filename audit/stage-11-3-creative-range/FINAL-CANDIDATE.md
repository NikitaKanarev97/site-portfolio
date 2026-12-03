# Stage 11.3 · Кандидат для независимого ревью

| Поле | Значение |
|---|---|
| База | `77afcebb496b1d69bccbdac9a9beaf70cd1cb27d` |
| Коммит реализации и проверенный код | `338a9116d9144ff38b650569816488416c57f407` |
| Ветка | `codex/stage-11-3-creative-range` |
| Worktree | `D:/Codex-private/Site-portfolio-stage-11-3` |
| Локальная A без портрета | [EN](http://127.0.0.1:17533/) · [RU](http://127.0.0.1:17533/ru/) · [Creative work](http://127.0.0.1:17533/#creative-work) |
| Локальная B с портретом | [EN](http://127.0.0.1:17534/) · [RU](http://127.0.0.1:17534/ru/) |
| Приватный пакет | `D:/Codex-private/Stage-11-3-creative-range-review/STAGE-11-3-INDEPENDENT-REVIEW.zip` |

Точный SHA коммита с отчётами записан в `git/SHAS.json` внутри ZIP. Проверенный код не меняется в коммите с отчётами. Сравнение build assets и HTML, хеш архива, raw evidence и скриншоты находятся в локальном пакете. Статус изложен в [REPORT](REPORT.md).

## Локальные команды A и B

Один раз установить зависимости на чистой копии ветки и подготовить оригиналы из локальной зафиксированной копии Stage 10.4.4. Prebuild сверяет контрольные суммы. Для восстановления из оригинального архива действует `scripts/bootstrap-portfolio-media.py --stage10 <STAGE-10-4-1-MEDIA.zip>`.

```powershell
Set-Location 'D:/Codex-private/Site-portfolio-stage-11-3'
npm ci
New-Item -ItemType Directory -Force .tmp/portfolio-media | Out-Null
$mediaBase = 'D:/Codex-private/Stage-10-4-4-final-gate/candidate/.tmp/portfolio-media'
Copy-Item -LiteralPath (Get-ChildItem -File $mediaBase | Select-Object -ExpandProperty FullName) -Destination '.tmp/portfolio-media'
```

A в первом терминале.

```powershell
Remove-Item Env:PORTFOLIO_REVIEW_HOME_PORTRAIT -ErrorAction SilentlyContinue
npm run build
npm run preview -- --host 127.0.0.1 --port 17533
```

B во втором терминале, после завершения сборки A.

```powershell
$env:PORTFOLIO_REVIEW_HOME_PORTRAIT = '1'
npm run build -- --outDir .tmp/dist-portrait
Remove-Item Env:PORTFOLIO_REVIEW_HOME_PORTRAIT
npm run preview -- --outDir .tmp/dist-portrait --host 127.0.0.1 --port 17534
```
