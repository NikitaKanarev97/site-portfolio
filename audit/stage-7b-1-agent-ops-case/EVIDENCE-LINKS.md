# Stage 7B.1 · указатель архива

Архив `STAGE-7B.1-AGENT-OPS-INDEPENDENT-REVIEW.zip` передаётся вместе с `ARCHIVE-RECEIPT.json`. После распаковки пути в таблице относительны корню ZIP. `FILES.sha256` покрывает все файлы архива, кроме самого списка.

| Материал | Путь в ZIP |
| --- | --- |
| Как открыть кейс и просмотреть материалы | `README.md`, `tools/make-allowlist.mjs` |
| EN/RU 1440/768/390/360, fold и full-page | `screens/after/agent-ops/` |
| Home, B2B и Learn до/после | `screens/{before,after}/{home,partner-portal,learn}/` |
| Полноразмерное увеличение и фокус | `screens/controls/`, `logs/browser-qa.json` |
| Оригиналы очереди, прогона, pending и restored | `product/originals/` |
| Постеры и фрагменты, поданные на сайт | `product/web/*.png` |
| Фактически используемые клипы | `product/web/clip-{5,6}-{en,ru}-{desktop,mobile}.mp4` |
| Таймкоды и проверки движения | `product/actions/`, `product/frames/INDEX.json`, `product/frames/*.png` |
| SHA runtime и артефактов, fixture, viewport, state и статус | `MEDIA-MANIFEST.json` |
| Тексты и утверждения | `COPY-EN.md`, `COPY-RU.md`, `CLAIM-LEDGER.md` |
| Сопоставление референсов | `REFERENCE-MAPPING.md`, `references/` |
| Поздний пакет 7A | `logs/late-7a-crosscheck.json` |
| Фактические проверки | `logs/`, `tools/browser-qa.mjs`, `tools/capture.mjs` |

[Отчёт](REPORT.md) · [Manifest](MEDIA-MANIFEST.json) · [Карта прогресса](PROGRESS.md)
