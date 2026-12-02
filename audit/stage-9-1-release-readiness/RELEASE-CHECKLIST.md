# Stage 9.1 · Сборка, выпуск и откат

## Входы сборки

| Вход | Значение |
| --- | --- |
| `portfolio-media.zip` | 74 файла из `src/data/portfolio-media.json`, 14 691 242 байта |
| SHA‑256 | `11ac60e3f1f51e7337b03aedd4ff2ee294b2fbb5a949948af2abdab02bcff9eb` |
| `PORTFOLIO_MEDIA_URL` | Прямой HTTPS URL закрытого ZIP. Endpoint должен отдавать ZIP по GET без перенаправления. Указать версию объекта в URL, если это поддерживает хранилище. |
| `PORTFOLIO_MEDIA_TOKEN` | Bearer credential только на чтение этого артефакта. Хранить в секретах сборочного окружения, с областью Production при разрешённом выпуске. |

Для оператора исходный комплект собирается с Python 3.11+ из двух закрытых архивов владельца. Эта команда нужна для подготовки артефакта и локального ревью, если штатный endpoint ещё недоступен.

```powershell
python scripts/bootstrap-portfolio-media.py --portal '<STAGE-6.2-INDEPENDENT-REVIEW.zip>' --agent '<STAGE-7B.1-AGENT-OPS-INDEPENDENT-REVIEW.zip>' --bundle '<portfolio-media.zip>'
```

Для обычного build с обеими переменными достаточно Node 24 и npm. `prebuild` сам загружает артефакт в чистом checkout и проверяет все оригиналы. URL и credential выдаёт владелец через секреты среды. В локальном режиме без переменных `prebuild` принимает локальные оригиналы, извлечённые указанной командой. Для `astro dev` также нужна готовая `.tmp/portfolio-media`.

```sh
git clone --branch codex/stage-9-1-release-readiness --single-branch https://github.com/NikitaKanarev97/site-portfolio.git
cd site-portfolio
npm ci
npm run check
npm run build
npm run check:css
npm run check:content
git diff --check
npm run preview -- --host 127.0.0.1 --port 4491 --strictPort
```

Прогон Stage 9.1 использовал shallow clone runtime, отдельный пустой `npm_config_cache`, отсутствующий пользовательский `npm_config_userconfig`, `VERCEL=1` и HTTPS origin с тестовым токеном и доверенным тестовым сертификатом. Checkout и origin размещались на C:. Во время build в checkout не было исходных ZIP, предсозданной `.tmp` или ссылок на объекты другого Git checkout. Дополнительно сравнивались SHA‑256 всех файлов `dist` со Stage 9 и четыре fold в одинаковом Chrome. [Результаты прогона](REPORT.md#проверки-исполнителя)

## Решение владельца

1. Зафиксировать итоговую оценку сайта и наблюдения по всем 12 непрерывным просмотрам. [Материалы](EVIDENCE-LINKS.md)
2. Подтвердить разрешённый объём использования комплекта для релиза, включая исторический кадр Partner Portal, и закрытое хранилище. Разместить объект по versioned HTTPS URL, выдать build доступ на чтение и подтвердить SHA‑256 после скачивания. Текущее разрешение на кадр покрывает закрытого кандидата. [Запись Stage 5.2](../stage-5-2-flagship-visual-closure/CLAIMS-AND-PROVENANCE.md)
3. Принять отдельно предложения для CV и Upwork. [Тексты](CV-UPWORK-REVIEW.md)

## Выпуск после отдельной команды

1. Зафиксировать текущий SHA `main` и предыдущий READY production deployment в Vercel. Проверить Production credentials и отсутствие конфликтующих правок перед merge. Merge в `main` запустит штатную Git-сборку.
2. Дождаться READY на Vercel и проверить лог `prebuild`. На production проверить Home и три кейса EN/RU, About, Contact, CV, старые прямые URL, постеры, выбор мобильного видео и Range 206. Проверить 404 для неизвестного адреса и закрытых dev-маршрутов.
3. При P0/P1 переключить домены на предыдущий production deployment через Instant Rollback и повторить короткий smoke. Затем согласовать revert в `main`. После проверки исправленного deployment промоутить его отдельной командой, чтобы восстановить автоматическое назначение production-доменов. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)
