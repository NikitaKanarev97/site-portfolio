# Stage 6.2 V2 · Evidence Handoff

**02.12.2026 · READY FOR INDEPENDENT REVIEW — EVIDENCE HANDOFF.** Ветка `codex/stage-6-2-evidence-handoff` создана от документационного HEAD `83473bf94ce433b35fe8c892345d72d20305146d`. Stage 6 base — `d2e8b1bab4d092a5ad68736f9f03acbd3b22a000`, tested runtime — `9a5acd58869065bf73588276ab3c0a73bc4d81c1`. Дополнения к Git ограничены документацией и записью `false` для новой ветки в Vercel guard. Режим Stage 6.2 V2 зафиксирован в [плане](../../PLAN-CHATS.md#этап-62--evidence-handoff).

Артефакты лежат в `D:/Codex-private/Stage-6-2-evidence-handoff/`: `STAGE-6.2-INDEPENDENT-REVIEW.zip` и `ARCHIVE-RECEIPT.json`. Начать с `START-HERE.md` в архиве. Содержимое переносимо: точный patch и исходник из 1 210 проверенных Git blobs, lockfile, локальный runner, 88 браузерных PNG, 6 MP4, 6 WebM masters, 6 исторических браузерных WebM с обозначенным SHA, два новых walkthrough и оригинальные журналы Stage 6.1 со свежими результатами Stage 6.2. Реальные BEFORE и AFTER включают viewer и 360 px.

## Проверка

| Проверка | Результат |
| --- | --- |
| История и источник | Прямая цепочка `42401393 → d2e8b1ba → 9a5acd58 → 83473bf9`. Patch восстанавливает base и tested snapshot в обе стороны. Полные SHA и digest lockfile в `BUILD-RECEIPT.json`. |
| Установка и сборка | Чистый npm ci обоих исходников, 25 страниц нового public build, 962/962 SHA-256 совпали с Stage 6.1. |
| Новые браузерные кадры | 32 перенесённых PNG проверены по исходному манифесту. 56 новых PNG и 12 сценариев в Chrome/Playwright. 44/44 пары попиксельно одинаковы. |
| Видео | Два новых непрерывных walkthrough до события native ended V02 в EN 1440 и RU 390 на 1×. Stage 6.1 ранее зафиксировал 30/30 native ended на 1×. Continuous human playback и external motion parity PENDING. |
| Аудит | 8 full / 6 omit-dev. Официальные диапазоны сверены. AVIF patch требует Astro 7.2.8+, отдельная миграция в бэклоге. |
| Наследуемая регрессия | Stage 6.1: verify:learn 110 page checks + 12 CTA checks и ожидаемый negative control. Общий suite сохранён в логах предыдущего запуска. WebKit, iPhone и screen reader в Stage 6.2 NOT RUN. |

Архивы Stage 5.2.1, Stage 6 и 6.1 совпали со своими исходными квитанциями. Исходные checkout и работа соседних веток сохранены. Выкладка остаётся отдельной операцией владельца.

[Карта прогресса](PROGRESS.md) · [Технический бэклог](TECHNICAL-BACKLOG.md) · [Входы 7B и 8B](NEXT-STAGE-HANDOFF.md)
