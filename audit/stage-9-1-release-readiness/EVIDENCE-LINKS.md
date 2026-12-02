# Stage 9.1 · Индекс финального ревью

[Скачать STAGE-9-PORTFOLIO-REVIEW.zip](https://drive.google.com/file/d/10xW-VPnBIn0LvNxNMTS9ji4PIw0EXHGH/view?usp=drivesdk) · 10 845 566 байт · SHA‑256 `7af45c82fbca2751fd5892278a1cdb8bada577a54d1dbeaadd0af9942bc39a65`.

Исходный ZIP Stage 9 скачан через подключённый Google Drive владельца. Права совпадают с 8B, скачивание через этот коннектор подтверждено. В ZIP 73 записи, включая `MANIFEST.sha256`. Проверены CRC и 72 хеша. Выход `dist` и четыре контрольных кадра одинаковы на двух runtime, поэтому ревью использует исходные кадры.

| Материал | Где искать |
| --- | --- |
| Четыре сравнительных board fold | `boards/folds-{en,ru}-{1440,390}.jpg` |
| 32 захвата Home / Partner Portal / Agent Ops / Learn | `frames/{home,portal,agent,learn}-{en,ru}-{1440,390}-{fold,full}.jpg` |
| About EN/RU, 8 захватов | `frames/about-{en,ru}-{1440,390}-{fold,full}.jpg` |
| Первое доказательство трёх кейсов на 390 | `frames/product-{partner-portal,agent-ops,learn}-{en,ru}-390.jpg` |
| Журналы Stage 9 | `browser.json`, `browser.log`, `clean-retest/browser.json`, `clean-logs/` |
| Регрессия Stage 9.1 | [Результаты, объём и ограничения](REPORT.md#проверки-исполнителя) |
| 12 исходных MP4 | [Существующий ZIP 8B](https://drive.google.com/file/d/136cBleXb-R_Cbc-WC2gBijSeV2MRgtko/view?usp=drivesdk) · SHA‑256 `da8339a8488ce5ae32a8da3b267ca5f06afcf0316d75faec4a7c4fa466ecf4a0` |

В скачанном ZIP 8B хеши всех 12 MP4 совпали с манифестами сборки. Файлы Learn находятся в `public/media/case-learn-8b/`, Agent Ops — в `agent-ops/product/web/`.

## Просмотр 12 роликов при 1×

**PENDING · около 2 мин 47 с.** Можно открыть оригиналы из ZIP 8B или те же файлы в локальном [preview на порту 4491](RELEASE-CHECKLIST.md#входы-сборки). Просмотреть каждую версию от начала до конца на 1× и записать результат по темпу, читаемости, вспышкам и обрывам.

| Клип и контрольное действие | EN desktop | EN mobile | RU desktop | RU mobile |
| --- | --- | --- | --- | --- |
| Learn 4 · прогресс `2/6 → 3/6` | [12,12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-en-1440.mp4) | [12,12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-en-390.mp4) | [12,12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-ru-1440.mp4) | [12,12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-ru-390.mp4) |
| Agent 5 · реплика в 09:20 и KB-118 | [14,63 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-en-desktop.mp4) | [14,67 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-en-mobile.mp4) | [14,70 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-ru-desktop.mp4) | [14,67 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-ru-mobile.mp4) |
| Agent 6 · вердикт, Undo, восстановление черновика | [15,33 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-en-desktop.mp4) | [15,20 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-en-mobile.mp4) | [15,03 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-ru-desktop.mp4) | [15,20 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-ru-mobile.mp4) |
