# Следующий этап · 7B Agent Ops

Stage **7B** — следующий кейс для брифа независимого ревьюера по PF-3 и PLAN-CHATS. Agent Ops идёт вторым в портфолио, а его продуктовый кандидат и сценарии съёмки продвинулись дальше Learn Program. **8A (B8/G6)** может идти параллельно. **8B** остаётся третьим кейсом и зависит от B8 и V2. PF-3 допускает параллельную работу над 7B и 8B, когда есть их входы.

## Agent Ops · 7A → 7B

| Вход | Фактическое состояние |
| --- | --- |
| Репозиторий и актуальный код | `NikitaKanarev97/Agent-ops-console`, ветка `claude/stage-7a-6-1-final-interaction-closure`, commit `080a9ceb03248b9cc6cf0dd83b1709b740d6a3c8`. Локальный SHA и удалённая вершина совпадают. |
| Принятый дизайн и финальный статус | Shift Board, светлая тема. Три целевых экрана — Review Queue (P2), Run Detail (P3), Action Approvals (P1). Прежняя приёмка направления и материалы G5/G6 применимы как контекст. Нужен независимый вердикт G5/7A по финальной тройке экранов на этом SHA. |
| Имеющиеся доказательства | G7 implementation `2491881d29384f59252df8d32f20e7d81c662ea4`, handoff branch `claude/stage-7a-6-final-quality-handoff` at `fcbba91c6dd9d9c31b874d921cfe3785cacc803b`. В нём 94 canonical captures, m1–m5, EN/RU outline, карта экранов и asset manifest. Более свежие локальные G7.1.1 gesture/session logs и PNG дерева `screenshots/quotes/` и `screenshots/verification/` привязаны к `080a9ce`. |
| Недостающий финальный asset pack | В `D:/Claude-projects/Agent-ops-console-g71/audit/stage-7a-final-refinement/7a-6-1-final-interaction-closure/` черновик `PORTFOLIO-HANDOFF.md` ссылается на `REPORT.md`, `ASSET-MANIFEST.md`, `screenshots/desktop/` и `motion/delivery/`. Эти четыре выхода в проверенном checkout отсутствовали. Нужен финальный пакет с каноническими P1/P2/P3, SHA и V3. m1–m5 из G7 доступны для планирования сценария. |
| O4 и факты для текста | Approvals Q2 остаётся PARTIAL. Для главы 2 нужен записанный ответ об ограничении или подтверждающие материалы о правиле и инциденте. Владелец даёт факты о роли, исходном контексте и ограничениях. Ревьюер отмечает их в claim ledger. |

[Agent Ops G7.1.1 runtime](https://github.com/NikitaKanarev97/Agent-ops-console/commit/080a9ceb03248b9cc6cf0dd83b1709b740d6a3c8) · [G7 source and evidence pins](https://github.com/NikitaKanarev97/Agent-ops-console/blob/fcbba91c6dd9d9c31b874d921cfe3785cacc803b/audit/stage-7a-final-refinement/7a-6-final-quality-handoff/EVIDENCE-LINKS.md)

В брифе учесть storyboard §3. Начало показывает здоровую очередь, затем сигнал и след доказательств в Run Detail. Action Approvals показывает штатное подтверждение и перехваченное рискованное решение. Клип 5 показывает очередь → кластер → прогон. Клип 6 показывает Approvals → решение с причиной → отмена. Цель для каждого 15–20 с. Подобрать точные записи V3 и reference pack с сопоставимыми задачами. Уточнить формат локализации видео по наличию EN/RU desktop и mobile.

## Learn · 8A → 8B

- `NikitaKanarev97/learn`, `main` на origin `64872ab91c542451b6d17972008214b5fdba5746`, локальный main `e9ac4b075c4c5251dc10891ad201ecbf5405b727`. Принятый ранее интеграционный исходник V1.2 — `codex/learn-stage-2-7-2-facets` на `54648dd8d414a484a3ba02cdaf7e97f7146690dd`, implementation `0d69fb341ca14e58f357970a6ea6a9706807624b`. Сводка 2.8.5 — `codex/stage-2-8-5-final-adjudication` на `9a12eb71cebe8cd56e5523db9f19620630b93f8a`.
- Home и Material Reader имеют предыдущие доказательства. Текущий Program в A+ Learn служит материалом для сравнения. Для финального Program нужны приёмка B8/G6 по отдельному SHA, PNG EN/RU 1440/390 и V2/клип 4. Сценарий V2 проходит от материала с прогрессом 2/6 через Complete & next к 3/6. Реестр веток Learn и handoffs не выявил принятого B8 или готового V2.
- 8B ведёт через модель чтение → завершение → зачёт. Home, Material Reader и Program, 250–350 слов на EN/RU, клип 4 на 10–15 с. Assessment result опционален по принятому scope. [Learn 2.7.2 gate](https://github.com/NikitaKanarev97/learn/blob/54648dd8d414a484a3ba02cdaf7e97f7146690dd/audit/stage-2-art-direction/2.7.2-gate/REPORT.md)

## Критерии брифа 7B

1. Закрепить принятый SHA 7A, реальные EN/RU кадры нужных состояний, даты и утверждения из источников, O4 и два клипа V3.
2. Задать самостоятельную композицию кейса и бюджет 200–300 слов на EN/RU. Роль и ограничения читаются за 30–60 секунд. Продуктовые решения опираются на реальные кадры и синтетическую фикстуру Shift Board. История исключает клиентский прод, выдуманные метрики и неподтверждённое авторство.
3. Сохранить Partner Portal первым в A+ Home. В брифе описать, как короткая ссылка на Agent Ops впишется в supporting work и даст выход на Learn. Изменения общей оболочки согласовываются через shared requests.
4. Проверить 1440/390 в EN/RU, доступность плеера, клавиатуры и reduced motion, а также различимость трёх кейсов при одинаковом масштабе. Сохранить общий проход Hiring Review 5–7 минут. Как ориентир отвести 30–45 с на чтение Home, около 3 мин на flagship и по 45–75 с на каждый короткий кейс. Это бюджет будущего теста. Фактическое время просмотра ожидается от участников.

Первый выход — implementation brief с reference pack и явным решением по входам. Отзывы Hiring Review **PENDING**.

[Карта этапов](PROGRESS.md)
