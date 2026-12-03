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
ao-source-en-desktop: 2.5s click open run 09:20 � 5.9s click go to the 09:20 turn � 7.6s scroll 77 px � 9.2s click open KB-118 from the reply
ao-source-en-mobile: 1.8s tap open run 09:20 � 3.9s tap go to the 09:20 turn � 5.6s scroll 89 px � 6.8s tap open KB-118 from the reply
ao-source-ru-desktop: 2.6s click open run 09:20 � 5.9s click go to the 09:20 turn � 7.5s scroll 77 px � 9.4s click open KB-118 from the reply
ao-source-ru-mobile: 1.8s tap open run 09:20 � 3.9s tap go to the 09:20 turn � 5.6s scroll 89 px � 6.8s tap open KB-118 from the reply
ao-verdict-en-desktop: 0.9s scroll 386 px � 3.5s click select Risky � 5.4s click focus rationale � 5.6s type KB-118 requires verification � 10.2s scroll 37 px � 11.9s click submit verdict � 14.7s click undo
ao-verdict-en-mobile: 0.9s scroll 913 px � 5.3s tap select Risky � 6.3s scroll 15 px � 7.6s tap focus rationale � 7.8s type KB-118 requires verification � 12.5s scroll 106 px � 13.7s tap submit verdict � 16.1s tap undo
ao-verdict-ru-desktop: 1.0s scroll 386 px � 3.5s click select Risky � 5.5s click focus rationale � 5.8s type KB-118 ������� ��������. � � � 10.0s scroll 37 px � 11.6s click submit verdict � 14.5s click undo
ao-verdict-ru-mobile: 0.9s scroll 1020 px � 5.5s tap select Risky � 6.5s scroll 15 px � 7.8s tap focus rationale � 8.0s type KB-118 ������� ��������. � � � 12.3s scroll 105 px � 13.5s tap submit verdict � 15.6s scroll 0 px � 15.9s tap undo
learn-complete-en-desktop: 1.6s scroll 504 px � 3.3s scroll 0 px � 5.0s click complete and continue � 7.7s scroll -36 px � 10.0s click leave learning path � 12.5s click back to path
learn-complete-en-mobile: 1.6s scroll 809 px � 5.8s tap complete and continue � 8.2s tap leave learning path � 9.8s tap back to path
learn-complete-ru-desktop: 1.6s scroll 525 px � 4.2s click complete and continue � 6.9s scroll -36 px � 9.2s click leave learning path � 11.6s click back to path
learn-complete-ru-mobile: 1.6s scroll 833 px � 5.8s tap complete and continue � 8.2s tap leave learning path � 9.8s tap back to path
pp-catalog-en-desktop: 2.7s click facet 4 MP � 6.0s click quantity +1 � 7.7s click add to cart
pp-catalog-en-mobile: 1.8s tap open filters � 2.9s tap facet 4 MP � 4.7s scroll 96 px � 10.6s tap show results � 11.9s tap quantity +1 � 13.2s tap add to cart
pp-catalog-ru-desktop: 2.7s click facet 4 MP � 5.9s click quantity +1 � 7.7s click add to cart
pp-catalog-ru-mobile: 1.8s tap open filters � 2.9s tap facet 4 MP � 4.7s scroll 96 px � 10.6s tap show results � 11.9s tap quantity +1 � 13.2s tap add to cart
pp-purchase-en-desktop: 2.2s click open product details � 5.2s click quantity 2 � 6.7s click quantity 3 � 9.7s click add to cart � 12.6s click open cart
pp-purchase-en-mobile: 1.4s tap open product details � 3.4s tap quantity 2 � 4.4s tap quantity 3 � 6.5s tap add to cart � 8.5s tap open cart
pp-purchase-ru-desktop: 2.0s click open product details � 5.1s click quantity 2 � 6.5s click quantity 3 � 9.6s click add to cart � 12.6s click open cart
pp-purchase-ru-mobile: 1.4s tap open product details � 3.4s tap quantity 2 � 4.4s tap quantity 3 � 6.5s tap add to cart � 8.4s tap open cart
pp-resolution-en-desktop: 2.7s click review 1 line � 4.9s click choose candidates � 9.4s click select KX-7608NXI-K2 � 11.0s scroll 14 px � 12.5s click apply to line 19 � 16.7s click continue to cart
pp-resolution-en-mobile: 1.9s tap review 1 line � 3.9s tap choose candidates � 6.6s tap select KX-7608NXI-K2 � 8.2s scroll 38 px � 14.3s tap apply to line 19 � 16.6s tap continue to cart
pp-resolution-ru-desktop: 2.6s click review 1 line � 4.9s click choose candidates � 9.5s click select KX-7608NXI-K2 � 11.0s scroll 14 px � 12.7s click apply to line 19 � 16.9s click continue to cart
pp-resolution-ru-mobile: 1.9s tap review 1 line � 3.9s tap choose candidates � 6.6s tap select KX-7608NXI-K2 � 8.2s scroll 38 px � 14.2s tap apply to line 19 � 16.5s tap continue to cart
```

## Итоговые файлы

Неподвижно — сумма интервалов без движения длиннее 0,4 с (`freezedetect` n=0.0005); самый длинный интервал; склейки — `scdet>8`. Неподвижные интервалы — намеренные паузы для чтения после ответа системы (1,0–2,8 с); перед каждой сменой состояния есть видимое действие курсора. «Склейки» — смена маршрута и затемнение диалога, а не монтаж.

| Ролик | Кадр | с | Байт | Неподвижно всего, с | Самый длинный, с | Склейки | SHA-256 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `ao-source-en-desktop` | 1920x1200 | 13.63 | 949152 | 10.4 | 3.4 | 0 | `4ccbc5cf187a4116` |
| `ao-source-en-mobile` | 780x1688 | 10.70 | 1013159 | 6.8 | 2.3 | 0 | `3457ace21b08c58c` |
| `ao-source-ru-desktop` | 1920x1200 | 13.80 | 1043952 | 10.6 | 3.3 | 0 | `4053144b03c8aed7` |
| `ao-source-ru-mobile` | 780x1688 | 10.67 | 1328449 | 6.4 | 2.3 | 2 | `92560aaf7fe12f02` |
| `ao-verdict-en-desktop` | 1920x1200 | 19.17 | 1502733 | 17.1 | 3.0 | 0 | `371d024e41921af2` |
| `ao-verdict-en-mobile` | 780x1688 | 19.97 | 2752823 | 14.3 | 2.2 | 2 | `a6b4967f3b792751` |
| `ao-verdict-ru-desktop` | 1920x1200 | 18.83 | 1700196 | 16.9 | 3.5 | 0 | `83cd8b88062c2ea9` |
| `ao-verdict-ru-mobile` | 780x1688 | 19.80 | 3131444 | 12.3 | 2.2 | 4 | `a7816bd48d62a63c` |
| `learn-complete-en-desktop` | 1920x1200 | 17.43 | 2333535 | 11.5 | 4.7 | 4 | `b02c96582b442c29` |
| `learn-complete-en-mobile` | 780x1688 | 13.87 | 3080715 | 7.8 | 2.2 | 20 | `84f6f51e7f3c56da` |
| `learn-complete-ru-desktop` | 1920x1200 | 16.63 | 2228608 | 11.2 | 4.8 | 4 | `0d8c516ac5da4e32` |
| `learn-complete-ru-mobile` | 780x1688 | 13.90 | 3096922 | 7.8 | 2.2 | 18 | `94c1021e2678646a` |
| `pp-catalog-en-desktop` | 1920x1200 | 12.20 | 652310 | 8.1 | 2.3 | 0 | `f92ad119ba812020` |
| `pp-catalog-en-mobile` | 780x1688 | 17.23 | 827344 | 10.6 | 2.3 | 6 | `d536d1c3ee23c1a9` |
| `pp-catalog-ru-desktop` | 1920x1200 | 12.20 | 718448 | 8.3 | 2.3 | 0 | `19c02bc8e4403708` |
| `pp-catalog-ru-mobile` | 780x1688 | 17.23 | 1007466 | 10.5 | 2.3 | 6 | `4033552469729de1` |
| `pp-purchase-en-desktop` | 1920x1200 | 16.83 | 711256 | 12.5 | 4.6 | 4 | `5dbd153221385fb6` |
| `pp-purchase-en-mobile` | 780x1688 | 12.17 | 383718 | 8.2 | 2.0 | 4 | `1f2f7c4ab8439c38` |
| `pp-purchase-ru-desktop` | 1920x1200 | 16.77 | 812463 | 12.2 | 4.6 | 4 | `39c5aab09b9fc98e` |
| `pp-purchase-ru-mobile` | 780x1688 | 12.13 | 453073 | 8.2 | 2.0 | 4 | `22cf9e548310d441` |
| `pp-resolution-en-desktop` | 1920x1200 | 20.87 | 747059 | 15.0 | 3.0 | 0 | `e23d0f899a39dc7b` |
| `pp-resolution-en-mobile` | 780x1688 | 20.33 | 806108 | 14.5 | 2.5 | 4 | `ac674554bef2eea4` |
| `pp-resolution-ru-desktop` | 1920x1200 | 21.03 | 832098 | 15.0 | 2.9 | 0 | `15c485ad667ef17b` |
| `pp-resolution-ru-mobile` | 780x1688 | 20.23 | 870357 | 15.1 | 2.5 | 4 | `93828c69098a9db3` |

Было (18 старых роликов, `MEDIA-INVENTORY.md`): Agent Ops clip 5 desktop неподвижен 14,1 из 14,6 с; PP resolution — 18,0 из 24,0 с; видимого курсора нет ни в одном.

## Воспроизведение на сайте (`after-interaction.json`, 66/66)

Стенд AFTER `http://127.0.0.1:4611`, Chromium, EN/RU, 1440×900 и 390×844 с тачем: каждый плеер на трёх страницах кейсов стартует только по нажатию, без звука, получает нативные элементы управления и фокус клавиатуры; после запуска `currentTime > 0,5 с`; длительность в подписи совпадает с файлом (±0,6 с); на 1440 отдаётся десктопный дубль, на 390 — телефонный. Автозапуска и звука нет; при reduced motion ролики сами не стартуют.

## Известные проблемы (не скрываю)

1. **Непрерывный просмотр человеком при 1× не выполнен.** Каждый итоговый файл я проверил по покадровым листам с частотой 2 кадра в секунду (`D:/Claude-private/Stage-10-evidence/final-sheets/`) и по журналам действий. Это не просмотр. Все 24 ролика целиком должны посмотреть независимый ревьюер (10.4) и владелец.
2. **Две медленные точки на телефоне.** `pp-catalog-*-mobile` 4,7 → 10,6 с и `pp-resolution-*-mobile` 8,2 → 14,3 с: записывающий скрипт подводит следующий элемент несколькими короткими протяжками, это читается как пауза с мелкими шагами прокрутки. Исправление — одна длинная протяжка в `recorder.mjs` и пересъёмка этих четырёх роликов.
3. **Объём.** 24 ролика + постеры + кадры = бандл 41,9 МБ (бандл Stage 9.3 — 14,7 МБ). План Codex 9.3.1 кладёт бандл одним значением Cloudflare KV с лимитом 25 MiB — см. FINAL-CANDIDATE.
4. Записи только в Chromium; Safari/iPhone (B1) не проверены.
