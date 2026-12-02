# Stage 9 · Кандидат для независимого ревью

**02.12.2026 · READY FOR FINAL INDEPENDENT REVIEW.** Область вердикта включает итоговую композицию сайта и непрерывный просмотр 12 роликов. Решение владельца о выпуске следует после вердикта.

[Runtime `1925886319a535eb2b41a9481f6b96c03b3302aa`](https://github.com/NikitaKanarev97/site-portfolio/commit/1925886319a535eb2b41a9481f6b96c03b3302aa). Evidence HEAD — отдельный коммит ветки с этим каталогом.

## Запуск из чистого checkout

Нужны Node 24, Python 3.11+ и два оригинальных ZIP. Порт 4491 используется также в индексе медиаревью.

```powershell
git clone --branch codex/stage-9-final-portfolio-integration https://github.com/NikitaKanarev97/site-portfolio.git
cd site-portfolio
npm ci
python scripts/bootstrap-portfolio-media.py --portal '<путь к STAGE-6.2-INDEPENDENT-REVIEW.zip>' --agent '<путь к STAGE-7B.1-AGENT-OPS-INDEPENDENT-REVIEW.zip>'
npm run build
npm run preview -- --host 127.0.0.1 --port 4491 --strictPort
```

Откройте [Home EN](http://127.0.0.1:4491/) или [Home RU](http://127.0.0.1:4491/ru/). Bootstrap проверяет хеши обоих архивов и готовит только файлы, перечисленные в [манифесте](https://github.com/NikitaKanarev97/site-portfolio/blob/1925886319a535eb2b41a9481f6b96c03b3302aa/src/data/portfolio-media.json). `npm run build` проверяет 74 подготовленных файла и 24 оригинала Learn в checkout. Без полного набора build завершится с указанием проблемного файла. `dist` уже содержит три кейса и их медиа.

- **Partner Portal.** Исходный [локальный архив 6.2](<D:/Codex-private/Stage-6-2-evidence-handoff/STAGE-6.2-INDEPENDENT-REVIEW.zip>) · `180ce348690bdfd4a5d1993b90884c70cba7572d0697cefd0732344a7e2b0c38`.
- **Agent Ops.** Исходный [архив 7B.1](https://drive.google.com/file/d/1c-Ndyga0tNnYCwcgMQnd3bFqf7fzwJTj/view?usp=drivesdk) · `879ffc1aa5e0c60243b45afa1c6e09cac79c5b3850f6eaf25ccca0a8d0fb0a0f`.
- **Learn и 12 просмотров 1×.** [Индекс оригиналов](EVIDENCE-LINKS.md#непрерывный-просмотр-1) · [существующий ZIP 8B](https://drive.google.com/file/d/136cBleXb-R_Cbc-WC2gBijSeV2MRgtko/view?usp=drivesdk). Для сборки этот ZIP не нужен.

## Готовность

| Область | Состояние |
| --- | --- |
| Штатная сборка и статический preview | Три A+ кейса EN/RU, Home и About, оригиналы доступны по локальным URL. |
| QA Stage 9 | Проверки кода, контента и Chrome. Матрица и ограничения в [отчёте](REPORT.md). |
| Медиа | Хеши и техническое воспроизведение проверены. Независимый непрерывный просмотр 12 клипов при 1× — **PENDING**. |
| CV и Upwork | Исходники и два PDF сверены. Точечные правки к текстам записаны в [отчёте](REPORT.md#cv-и-upwork). |
| Финальное решение | Независимый вердикт по сайту и выбор владельца о выпуске. |
