# Stage 10 · Проверка видео

**03.12.2026 · Claude.** Все 18 прежних роликов заменены 24 новыми: три кейса × сценарий × EN/RU × десктоп/телефон. Ни одного старого ролика в сборке нет (`src/data/portfolio-media.json` содержит только архив `stage10`).

## Как записано

| Что | Значение |
| --- | --- |
| Источник | Живые приложения на loopback с принятых коммитов: Partner Portal `b2b-dssl` `9d031b4e` (G7.2, Vite `--mode live-review`, `127.0.0.1:5489`); Agent Ops `Agent-ops-console` `1f18f04a` (G7.1.1, `127.0.0.1:5491`); TRASSIR Learn `learn` `e31fb26a` (8A, `127.0.0.1:4388`). Копии `git archive` в `D:/Claude-private/Stage-10-runtime/`, `npm ci` по их lock-файлам |
| Захват | Chromium (Playwright), CDP `Page.startScreencast` — каждый скомпонованный кадр живой страницы с реальной меткой времени; кодирование с постоянными 30 fps (x264, CRF 14 raw, CRF 20 итог, `+faststart`, без звука). Не слайд-шоу из скриншотов, не подмена DOM, без ускорения |
| Viewport | Десктоп 1280×800 CSS при DPR 1,5 → 1920×1200; телефон 390×844 CSS при DPR 2 → 780×1688 |
| Ввод | Мышь, тач и клавиатура Playwright — приложение получает настоящие события. Мышь идёт по сглаженной дуге (260–900 мс), пауза hover, нажатие 95 мс. Ввод текста 38 мс на символ. Телефон: настоящие `touchStart/Move/End`, тапы |
| Курсор | Только для записи: оверлей в закрытом Shadow DOM, `pointer-events:none`, слушает те же события указателя. Десктоп — стрелка и кольцо нажатия, телефон — точка пальца и кольцо. Ввод не обрабатывает |
| Монтаж | Нет. Итоговый ролик = сырой дубль без обрезки; постер — кадр итогового файла (`ffmpeg -ss`) |
| Скрипты | `scripts/stage-10/recorder.mjs`, `scenes-pp.mjs`, `scenes-ao.mjs`, `scenes-learn.mjs`, `deliver-media.mjs`; журнал действий `actions.json` рядом с каждым дублем |

## Сценарии

| Ролик | Контекст → намерение → действие → ответ системы → результат |
| --- | --- |
| PP каталог | IP-камеры, 8 товаров → сузить до 4 Мп → клик по фильтру → 5 из 8, чип → +1 → 2 → «В корзину» → тост, «В корзине: 2», «Отменить» |
| PP замена | Результат разбора: 3 точных, 1 спорная → проверить строку 19 → «Выбрать» → два регистратора → чтение «Распознавание» → выбор KX‑7608NXI‑K2 → «Применить» → подтверждено 4 из 4 → «Перейти в корзину» → корзина: четыре строки и сумма |
| PP покупка | Отфильтрованный каталог → открыть камеру → +1, +1 → сумма за три → «В корзину» → кнопка становится «Перейти в корзину» → корзина: три единицы, та же сумма |
| AO источник | Очередь из двух обещаний → открыть прогон 09:20 → переход к реплике 09:20 (прокрутка и подсветка) → открыть KB‑118 из реплики → выдержка: нужна проверка, гарантии пяти дней нет |
| AO вердикт | Карточка прогона → прокрутка к форме → «Есть риск» → ввод обоснования → «Отправить» → ожидание с «Отменить» → отмена → черновик восстановлен с тем же выбором и текстом |
| Learn | Единица 03, программа 2/6 → прокрутка до конца → «Завершить и далее» → единица 04, 3/6 → «Выйти из программы» → диалог → «К программе» → программа 3/6, текущий шаг 04 |

## Таймкоды действий (из журнала каждого дубля)

```
ao-source-en-desktop: 2.5 с click open run 09:20 · 5.9 с click go to the 09:20 turn · 7.6 с scroll 77 px · 9.2 с click open KB-118 from the reply
ao-source-en-mobile: 1.8 с tap open run 09:20 · 3.9 с tap go to the 09:20 turn · 5.6 с scroll 89 px · 6.8 с tap open KB-118 from the reply
ao-source-ru-desktop: 2.6 с click open run 09:20 · 5.9 с click go to the 09:20 turn · 7.5 с scroll 77 px · 9.4 с click open KB-118 from the reply
ao-source-ru-mobile: 1.8 с tap open run 09:20 · 3.9 с tap go to the 09:20 turn · 5.6 с scroll 89 px · 6.8 с tap open KB-118 from the reply
ao-verdict-en-desktop: 0.9 с scroll 386 px · 3.5 с click select Risky · 5.4 с click focus rationale · 5.6 с type KB-118 requires verification · 10.2 с scroll 37 px · 11.9 с click submit verdict · 14.7 с click undo
ao-verdict-en-mobile: 0.9 с scroll 913 px · 5.3 с tap select Risky · 6.3 с scroll 15 px · 7.6 с tap focus rationale · 7.8 с type KB-118 requires verification · 12.5 с scroll 106 px · 13.7 с tap submit verdict · 16.1 с tap undo
ao-verdict-ru-desktop: 1.0 с scroll 386 px · 3.5 с click select Risky · 5.5 с click focus rationale · 5.8 с type KB-118 требует проверки. В с · 10.0 с scroll 37 px · 11.6 с click submit verdict · 14.5 с click undo
ao-verdict-ru-mobile: 0.9 с scroll 1020 px · 5.5 с tap select Risky · 6.5 с scroll 15 px · 7.8 с tap focus rationale · 8.0 с type KB-118 требует проверки. В с · 12.3 с scroll 105 px · 13.5 с tap submit verdict · 15.6 с scroll 0 px · 15.9 с tap undo
learn-complete-en-desktop: 1.6 с scroll 504 px · 3.3 с scroll 0 px · 5.0 с click complete and continue · 7.7 с scroll -36 px · 10.0 с click leave learning path · 12.5 с click back to path
learn-complete-en-mobile: 1.6 с scroll 809 px · 5.8 с tap complete and continue · 8.2 с tap leave learning path · 9.8 с tap back to path
learn-complete-ru-desktop: 1.6 с scroll 525 px · 4.2 с click complete and continue · 6.9 с scroll -36 px · 9.2 с click leave learning path · 11.6 с click back to path
learn-complete-ru-mobile: 1.6 с scroll 833 px · 5.8 с tap complete and continue · 8.2 с tap leave learning path · 9.8 с tap back to path
pp-catalog-en-desktop: 2.7 с click facet 4 MP · 6.0 с click quantity +1 · 7.7 с click add to cart
pp-catalog-en-mobile: 1.8 с tap open filters · 2.9 с tap facet 4 MP · 4.7 с scroll 96 px · 6.0 с tap show results · 7.3 с tap quantity +1 · 8.7 с tap add to cart
pp-catalog-ru-desktop: 2.7 с click facet 4 MP · 5.9 с click quantity +1 · 7.7 с click add to cart
pp-catalog-ru-mobile: 1.8 с tap open filters · 2.9 с tap facet 4 MP · 4.7 с scroll 96 px · 6.0 с tap show results · 7.3 с tap quantity +1 · 8.7 с tap add to cart
pp-purchase-en-desktop: 2.2 с click open product details · 5.2 с click quantity 2 · 6.7 с click quantity 3 · 9.7 с click add to cart · 12.6 с click open cart
pp-purchase-en-mobile: 1.4 с tap open product details · 3.4 с tap quantity 2 · 4.4 с tap quantity 3 · 6.5 с tap add to cart · 8.5 с tap open cart
pp-purchase-ru-desktop: 2.0 с click open product details · 5.1 с click quantity 2 · 6.5 с click quantity 3 · 9.6 с click add to cart · 12.6 с click open cart
pp-purchase-ru-mobile: 1.4 с tap open product details · 3.4 с tap quantity 2 · 4.4 с tap quantity 3 · 6.5 с tap add to cart · 8.4 с tap open cart
pp-resolution-en-desktop: 2.7 с click review 1 line · 4.9 с click choose candidates · 9.4 с click select KX-7608NXI-K2 · 11.0 с scroll 14 px · 12.5 с click apply to line 19 · 16.7 с click continue to cart
pp-resolution-en-mobile: 1.9 с tap review 1 line · 3.9 с tap choose candidates · 6.6 с tap select KX-7608NXI-K2 · 8.2 с scroll 38 px · 10.4 с tap apply to line 19 · 12.7 с tap continue to cart
pp-resolution-ru-desktop: 2.6 с click review 1 line · 4.9 с click choose candidates · 9.5 с click select KX-7608NXI-K2 · 11.0 с scroll 14 px · 12.7 с click apply to line 19 · 16.9 с click continue to cart
pp-resolution-ru-mobile: 1.9 с tap review 1 line · 3.9 с tap choose candidates · 6.6 с tap select KX-7608NXI-K2 · 8.2 с scroll 38 px · 10.4 с tap apply to line 19 · 12.7 с tap continue to cart
```

## Итоговые файлы

Неподвижно — сумма интервалов без движения длиннее 0,4 с (`freezedetect` n=0.0005); самый длинный интервал; склейки — `scdet>8`. Неподвижные интервалы — намеренные паузы для чтения после ответа системы (1,0–2,8 с); перед каждой сменой состояния есть видимое действие курсора. «Склейки» — смена маршрута и затемнение диалога, а не монтаж.

| Ролик | Кадр | с | Байт | Неподвижно всего, с | Самый длинный, с | Склейки | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ao-source-en-desktop` | 1920x1200 | 13.63 | 949152 | 10.4 | 3.4 | 0 | `4ccbc5cf187a4116` |
| `ao-source-en-mobile` | 780x1688 | 10.70 | 1013159 | 6.8 | 2.3 | 0 | `3457ace21b08c58c` |
| `ao-source-ru-desktop` | 1920x1200 | 13.80 | 1043952 | 10.6 | 3.3 | 0 | `4053144b03c8aed7` |
| `ao-source-ru-mobile` | 780x1688 | 10.67 | 1328449 | 6.4 | 2.3 | 2 | `92560aaf7fe12f02` |
| `ao-verdict-en-desktop` | 1920x1200 | 19.17 | 1502733 | 17.1 | 3.0 | 0 | `371d024e41921af2` |
| `ao-verdict-en-mobile` | 780x1688 | 19.97 | 2752823 | 14.3 | 2.2 | 2 | `a6b4967f3b792751` |
| `ao-verdict-ru-desktop` | 1920x1200 | 18.83 | 1700196 | 16.9 | 3.5 | 0 | `83cd8b88062c2ea9` |
| `ao-verdict-ru-mobile` | 780x1688 | 19.80 | 3131444 | 12.3 | 2.2 | 4 | `a7816bd48d62a63c` |
| `learn-complete-en-desktop` | 1920x1200 | 17.43 | 2333535 | 11.5 | 4.7 | 4 | `b02c96582b442c29` |
| `learn-complete-en-mobile` | 780x1688 | 13.87 | 3080715 | 7.8 | 2.2 | 20 | `84f6f51e7f3c56da` |
| `learn-complete-ru-desktop` | 1920x1200 | 16.63 | 2228608 | 11.2 | 4.8 | 4 | `0d8c516ac5da4e32` |
| `learn-complete-ru-mobile` | 780x1688 | 13.90 | 3096922 | 7.8 | 2.2 | 18 | `94c1021e2678646a` |
| `pp-catalog-en-desktop` | 1920x1200 | 12.20 | 652310 | 8.1 | 2.3 | 0 | `f92ad119ba812020` |
| `pp-catalog-en-mobile` | 780x1688 | 12.67 | 552005 | 8.2 | 2.3 | 6 | `f52b33f9185b1685` |
| `pp-catalog-ru-desktop` | 1920x1200 | 12.20 | 718448 | 8.3 | 2.3 | 0 | `19c02bc8e4403708` |
| `pp-catalog-ru-mobile` | 780x1688 | 12.67 | 666230 | 8.2 | 2.3 | 6 | `3cbee9c53255dd73` |
| `pp-purchase-en-desktop` | 1920x1200 | 16.83 | 711256 | 12.5 | 4.6 | 4 | `5dbd153221385fb6` |
| `pp-purchase-en-mobile` | 780x1688 | 12.17 | 383718 | 8.2 | 2.0 | 4 | `1f2f7c4ab8439c38` |
| `pp-purchase-ru-desktop` | 1920x1200 | 16.77 | 812463 | 12.2 | 4.6 | 4 | `39c5aab09b9fc98e` |
| `pp-purchase-ru-mobile` | 780x1688 | 12.13 | 453073 | 8.2 | 2.0 | 4 | `22cf9e548310d441` |
| `pp-resolution-en-desktop` | 1920x1200 | 20.87 | 747059 | 15.0 | 3.0 | 0 | `e23d0f899a39dc7b` |
| `pp-resolution-en-mobile` | 780x1688 | 16.40 | 695519 | 11.8 | 2.5 | 4 | `7653e6f5c6801613` |
| `pp-resolution-ru-desktop` | 1920x1200 | 21.03 | 832098 | 15.0 | 2.9 | 0 | `15c485ad667ef17b` |
| `pp-resolution-ru-mobile` | 780x1688 | 16.40 | 748532 | 11.7 | 2.5 | 4 | `7420d1f5d7ceafa0` |

Было (18 старых роликов, `MEDIA-INVENTORY.md`): Agent Ops clip 5 desktop неподвижен 14,1 из 14,6 с; PP resolution — 18,0 из 24,0 с; видимого курсора нет ни в одном.

## Воспроизведение на сайте (`after-interaction.json`, 66/66)

Стенд AFTER `http://127.0.0.1:4611`, Chromium, EN/RU, 1440×900 и 390×844 с тачем: каждый плеер на трёх страницах кейсов стартует только по нажатию, без звука, получает нативные элементы управления и фокус клавиатуры; после запуска `currentTime > 0,5 с`; длительность в подписи совпадает с файлом (±0,6 с); на 1440 отдаётся десктопный дубль, на 390 — телефонный. Автозапуска и звука нет; при reduced motion ролики сами не стартуют.

## Известные проблемы (не скрываю)

1. **Непрерывный просмотр человеком при 1× не выполнен.** Каждый итоговый файл я проверил по покадровым листам с частотой 2 кадра в секунду (`D:/Claude-private/Stage-10-evidence/final-sheets/`) и по журналам действий. Это не просмотр. Все 24 ролика целиком должны посмотреть независимый ревьюер (10.4) и владелец.
2. **Исправлено в этом этапе:** в первых дублях `pp-catalog-*-mobile` и `pp-resolution-*-mobile` между действиями было по 6 с мелких протяжек (шторка фильтров не прокручивает страницу, а скрипт продолжал тянуть). Скрипт останавливается, если протяжка ничего не сдвинула; четыре ролика пересняты, теперь между действиями 1,3 и 2,2 с.
3. **Объём.** 24 ролика + постеры + кадры = бандл 41,0 МБ (бандл Stage 9.3 — 14,7 МБ). План Codex 9.3.1 кладёт бандл одним значением Cloudflare KV с лимитом 25 MiB — см. FINAL-CANDIDATE.
4. Записи только в Chromium; Safari/iPhone (B1) не проверены.
