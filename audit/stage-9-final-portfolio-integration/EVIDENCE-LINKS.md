# Stage 9 · Доказательства

## Зафиксированные версии

- [Runtime Stage 9](https://github.com/NikitaKanarev97/site-portfolio/commit/1925886319a535eb2b41a9481f6b96c03b3302aa) · [манифест 74 внешних файлов](https://github.com/NikitaKanarev97/site-portfolio/blob/1925886319a535eb2b41a9481f6b96c03b3302aa/src/data/portfolio-media.json).
- [Stage 8B evidence](https://github.com/NikitaKanarev97/site-portfolio/tree/8c010c9c8a0c85b91b500cbe7b43f63548132ba3/audit/stage-8b-learn-case-closure) · [runtime 8B](https://github.com/NikitaKanarev97/site-portfolio/commit/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4).
- [Кейс Agent Ops · 7B.2](https://github.com/NikitaKanarev97/site-portfolio/blob/6d8dcdf1482ff21d32f4a074c60f45ae88997810/audit/stage-7b-2-final-case-closure/REPORT.md) · [принятый runtime продукта 7A](https://github.com/NikitaKanarev97/Agent-ops-console/commit/1f18f04a479355d12124ddff6af67a2b3107a139).
- [Partner Portal · отчёт 6.2](https://github.com/NikitaKanarev97/site-portfolio/blob/cae5b97e76fdb1b36d2efb1738fb62b6b75b3530/audit/stage-6-2-evidence-handoff/REPORT.md) · [Stage 5.2](https://github.com/NikitaKanarev97/site-portfolio/blob/42401393c8cc00d1107cbf46711624f3cb27e50f/audit/stage-5-2-flagship-visual-closure/REPORT.md).
- [Learn runtime](https://github.com/NikitaKanarev97/learn/commit/5f50a5545e53d8758a691abddc03d36c2ced26a7) · [8A evidence](https://github.com/NikitaKanarev97/learn/tree/e31fb26ad33256c960612ef56e74ea5c1a446802/audit/stage-8a-learn-program) · [8A handoff](https://github.com/NikitaKanarev97/learn/commit/530963aff16edb2493c2164018c396fb02c568f7).

## Захваты и логи Stage 9

Локальная папка `D:/Codex-private/Stage-9-portfolio-review/`. В ней `STAGE-9-PORTFOLIO-REVIEW.zip` содержит захваты, сравнения и полные журналы без дублирования оригинальных MP4. Хеши отдельных файлов в `MANIFEST.sha256`. Архив и оригиналы можно передать ревьюеру тем же способом, которым владелец передавал 6.2 и 8B.

| Материал | Путь в архиве |
| --- | --- |
| Home и три кейса, 32 захвата | `frames/{home,portal,agent,learn}-{en,ru}-{1440,390}-{fold,full}.jpg` |
| About, 8 захватов | `frames/about-{en,ru}-{1440,390}-{fold,full}.jpg` |
| Первые экраны рядом | `boards/folds-{en,ru}-{1440,390}.jpg` |
| Первые поля продукта, 390 | `frames/product-{partner-portal,agent-ops,learn}-{en,ru}-390.jpg` |
| Chrome, axe, локальные ссылки и 98 хешей | `browser.json`, `browser.log`, `clean-retest/browser.json`, `clean-logs/integration-smoke.json` |
| Чистый checkout, сборка и сравнение dist | `clean-logs/` |

Браузерный сценарий принимает URL штатного preview, каталог захватов и пути к установленным Playwright `index.mjs` и `axe.min.js`. `STAGE9_MATRIX_ONLY=agent-ru` повторяет только пять ширин RU Agent Ops. В Chrome используется `channel: chrome`. [Сценарий](browser-qa.mjs)

```powershell
node audit/stage-9-final-portfolio-integration/browser-qa.mjs http://127.0.0.1:4491 '<каталог вывода>' '<путь к playwright/index.mjs>' '<путь к axe.min.js>'
```

## Непрерывный просмотр 1×

**PENDING · около 2 мин 47 с.** Запустите [статический preview](FINAL-CANDIDATE.md#запуск-из-чистого-checkout), откройте ролики ниже по порядку и смотрите каждый от начала до конца при обычной скорости. Ссылки открывают исходные файлы в нативном плеере браузера. Все 12 роликов доступны также в [уже выданном ZIP 8B](https://drive.google.com/file/d/136cBleXb-R_Cbc-WC2gBijSeV2MRgtko/view?usp=drivesdk), SHA‑256 `da8339a8488ce5ae32a8da3b267ca5f06afcf0316d75faec4a7c4fa466ecf4a0`. Файлы Learn лежат в `public/media/case-learn-8b/`. Файлы Agent Ops лежат в `agent-ops/product/web/` с именами `clip-5-*` и `clip-6-*`.

| Клип | EN desktop | EN mobile | RU desktop | RU mobile |
| --- | --- | --- | --- | --- |
| Learn 4 · завершение шага | [12.12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-en-1440.mp4) | [12.12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-en-390.mp4) | [12.12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-ru-1440.mp4) | [12.12 с](http://127.0.0.1:4491/media/case-learn-8b/clip-4-ru-390.mp4) |
| Agent Ops 5 · реплика и источник | [14.63 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-en-desktop.mp4) | [14.67 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-en-mobile.mp4) | [14.70 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-ru-desktop.mp4) | [14.67 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-5-ru-mobile.mp4) |
| Agent Ops 6 · вердикт и Undo | [15.33 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-en-desktop.mp4) | [15.20 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-en-mobile.mp4) | [15.03 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-ru-desktop.mp4) | [15.20 с](http://127.0.0.1:4491/__portfolio-media/agent-clip-6-ru-mobile.mp4) |

Во всех клипах оценить видимость действия, темп, переходы и нежелательные вспышки. В Learn проверить `2/6 → 3/6` после завершения шага. В Agent 5 проверить реплику 09:20 и KB-118. В Agent 6 проверить выбранный вердикт, Undo и прежнее обоснование после восстановления. Если есть дефект, записать клип, локаль, ширину и время. [Таймкоды и оригиналы из 8B](https://github.com/NikitaKanarev97/site-portfolio/blob/8c010c9c8a0c85b91b500cbe7b43f63548132ba3/audit/stage-8b-learn-case-closure/EVIDENCE-LINKS.md)
