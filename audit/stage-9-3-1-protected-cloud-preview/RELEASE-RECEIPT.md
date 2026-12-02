# Квитанция Stage 9.3.1

| Поле | Значение |
| --- | --- |
| GitHub | `NikitaKanarev97/site-portfolio` |
| Ветка Git Preview | `codex/stage-9-3-final-release-closure` |
| Frozen Stage 9.1.1 | `f2c28bdcf3c3cc0b32205891005417876571fc38` |
| Runtime Stage 9.3 / 9.3.1 | `f943f090311a49627d7c8052e518099ad958127f` |
| Исходный evidence HEAD Stage 9.3 | `4797df9b1c81038c219510ed630c980e378085ab` |
| Vercel | `nikita-fd80/site-portfolio`, Astro, Node 24.x |
| Deployment Protection | Vercel Authentication, `all_except_custom_domains` |
| Облачный деплой на ветке | 0 по API |
| Deployment ID, Git SHA, READY, защищённый URL | Ожидают запуска Git Preview |

Проверка ancestry успешна. Исходный evidence HEAD опережает `main` на 50 коммитов при нулевом отставании. `git diff --check` от frozen прошёл. Изменение от frozen до runtime затронуло один файл `src/data/portfolio-media.json`. Из него удалена запись `portal-shipped-stock`, обновлены размер и SHA-256 ZIP. `git diff --name-status f943f090 4797df9b` показывает только `REPORT.md` и `RELEASE-RECEIPT.md` в папке Stage 9.3. Git dry-run разрешённой ветки прошёл как создание новой ветки. [Изменение Stage 9.3](../stage-9-3-final-release-closure/REPORT.md#git-и-область-изменений)

## Возобновление после входа владельца

1. Через Wrangler подтвердить аккаунт владельца и Free. Проверить имеющиеся Worker/KV и `workers.dev`, при наличии подходящего origin проверить его по тому же контракту. Если понадобится настройка аккаунта, запросить у владельца точное действие.
2. При необходимости создать закрытый namespace и отдельный Worker. Локальный код и проверочная конфигурация подготовлены в `D:/Codex-private/Stage-9-3-final-release-closure/protected-origin/`. Локальный ID служит только эмулятору. Сохранить архив под ключом SHA-256 и поместить Bearer в Worker Secret. Из чистого процесса подтвердить HTTPS, отказ без Bearer и с неверным Bearer, 404 без listing, 200 без редиректа с верным токеном и все проверки целостности.
3. Установить серверные `PORTFOLIO_MEDIA_URL` и `PORTFOLIO_MEDIA_TOKEN` исключительно в Preview для этой ветки, через секреты проекта Vercel. Локальный `vercel build` выполнить с настройками Preview, если поддерживается, передав origin credentials через окружение процесса. Sensitive значение не извлекается обратно из Vercel. [Переменные ветки](https://vercel.com/docs/environment-variables#preview-environment-variables) · [Sensitive environment variables](https://vercel.com/docs/environment-variables/sensitive-environment-variables) · [Vercel build](https://vercel.com/docs/cli/build)
4. Непосредственно перед push перепроверить защиту, точный diff от runtime и чистоту рабочей копии. Push выполнить штатно, без force. Дождаться Git deployment в `READY`, сверить ветку, deployment SHA и отчёт prebuild с 73 + 24 входами. Зафиксировать точный deployment SHA и evidence HEAD. Ссылку брать из метаданных deployment.
5. С чистой сессией подтвердить отказ на deployment URL и доступ после штатной авторизации. Проверить облачный сайт и состояние Production. Приложить реальные облачные кадры и результаты в закрытом пакете независимого ревью.

[Квитанция Stage 9.3 с исходным манифестом и 18 контрольными суммами видео](../stage-9-3-final-release-closure/RELEASE-RECEIPT.md)
