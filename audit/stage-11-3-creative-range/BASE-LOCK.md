# Stage 11.3 · Base lock

Проверено 03.12.2026 перед изменением кода. Канонический `origin` — `https://github.com/NikitaKanarev97/site-portfolio.git`. Локальная и удалённая `codex/stage-10-4-3-player-recovery`, а также изолированная сборка Stage 10.4.4 указывали на `77afcebb496b1d69bccbdac9a9beaf70cd1cb27d`. `origin/main` указывал на production SHA `368fcd71cd87345ec41071973647dd89e35a1d9a`. Состояние production подтверждено исследованием 11.1. В worktree, удалённых heads и доступных активных задачах дополнительная линия Stage 11.3 или замена технического кандидата не обнаружена.

Рабочая ветка `codex/stage-11-3-creative-range` создана от `77afcebb496b1d69bccbdac9a9beaf70cd1cb27d` в `D:/Codex-private/Site-portfolio-stage-11-3`. Контрольные браузерные захваты сделаны с production-сборки из detached-копии Stage 10.4.4 до правок. При сборке кандидата воспользовались локальным кешем проверенных оригиналов замороженной копии. Prebuild сверяет хеши по исходному lock.

| Gate Stage 10.4.4 | Исходный результат |
|---|---|
| Технические проверки на точном SHA | TECHNICAL GATE PASS / OWNER ACTION REQUIRED |
| 24 ролика, непрерывно на 1× | PENDING, нужен результат живого просмотра |
| Физический iPhone Safari | PENDING, нужны модель, iOS и результат |
| Исторические кадры Stage 10 B02 | Исключены из dist, окончательное решение остаётся у владельца |
| Разрешение на выпуск | NOT AUTHORIZED |

Отчёт-основание расположен локально по адресу `D:/Codex-private/Stage-10-4-4-final-gate/STAGE-10-4-4-FINAL-GATE.md`. B02 в Stage 11.1 означает снимки текущего кандидата. Исторический Stage 10 B02 — другой набор.

Для изолированной ветки в `vercel.json` указан `git.deploymentEnabled["codex/stage-11-3-creative-range"] = false`. Два GitHub Actions с триггером push ограничены веткой `portfolio/b2b-case-visual-v1`. [Git Configuration Vercel](https://vercel.com/docs/project-configuration/git-configuration#gitdeploymentenabled)
