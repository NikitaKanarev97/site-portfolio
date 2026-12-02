# Stage 10.0 · Опись медиа (BEFORE)

Стенд BEFORE `http://127.0.0.1:4610/` = runtime `f943f090`. Плотность = natural ÷ rendered CSS px (минимум по всем ширинам из `before/metrics.json`). Для 2× экранов нужна ≥ 1,9. Кадры и листы — в закрытом пакете `D:/Claude-private/Stage-10-evidence/`.

## Изображения, видимые на страницах

| Файл | Natural | Мин. плотность | Где (страница@ширина) |
| --- | --- | --- | --- |
| `home-en-390.jpg` | 390×704 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `reader-en-390.jpg` | 390×729 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `program-en-390.jpg` | 390×844 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `home-ru-390.jpg` | 390×685 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `reader-ru-390.jpg` | 390×705 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `program-ru-390.jpg` | 390×844 | 0.57 | learn@768, learn@390, learn@360, learn@320 |
| `resolution-receipt.png` | 396×71 | 0.88 | portal@1440, portal@1280, portal@1024, portal@768 |
| `resolution-receipt-ru.png` | 396×71 | 0.88 | portal@1440, portal@1280, portal@1024, portal@768 |
| `catalog-action-detail.png` | 251×68 | 1 | portal@768, portal@390, portal@360, portal@320 |
| `catalog-action-detail-ru.png` | 251×67 | 1 | portal@768, portal@390, portal@360, portal@320 |
| `resolution-selection-narrow.png` | 348×465 | 1.01 | portal@390, portal@360, portal@320 |
| `resolution-selection-narrow-ru.png` | 348×505 | 1.01 | portal@390, portal@360, portal@320 |
| `catalog-row-decoded.png` | 362×216 | 1.05 | portal@1440, portal@1280, portal@1024, portal@768 |
| `catalog-row-narrow-ru.png` | 362×216 | 1.05 | portal@1440, portal@1280, portal@1024, portal@768 |
| `purchase-detail-inline.png` | 364×508 | 1.06 | portal@768, portal@390, portal@360, portal@320 |
| `purchase-detail-inline-ru.png` | 364×538 | 1.06 | portal@768, portal@390, portal@360, portal@320 |
| `resolution-selection.png` | 1367×317 | 1.1 | portal@1440, portal@1280, portal@1024, portal@768 |
| `resolution-selection-ru.png` | 1367×317 | 1.1 | portal@1440, portal@1280, portal@1024, portal@768 |
| `portal-catalog-mobile.png` | 390×780 | 1.13 | home@390, portal@390, home@360, portal@360 |
| `catalog-mobile-ru.png` | 390×780 | 1.13 | home@390, portal@390, home@360, portal@360 |
| `catalog.png` | 1440×900 | 1.15 | home@1440, portal@1440, home@1280, portal@1280 |
| `program-en-1440.jpg` | 1440×900 | 1.15 | learn@1440, learn@1280, learn@1024 |
| `catalog-ru.png` | 1440×900 | 1.15 | home@1440, portal@1440, home@1280, portal@1280 |
| `program-ru-1440.jpg` | 1440×900 | 1.15 | learn@1440, learn@1280, learn@1024 |
| `reader-en-1440.jpg` | 1136×610 | 1.27 | learn@1440, learn@1280, learn@1024 |
| `reader-ru-1440.jpg` | 1136×615 | 1.27 | learn@1440, learn@1280, learn@1024 |
| `catalog-row-wide.png` | 1156×104 | 1.29 | portal@1440, portal@1280, portal@1024 |
| `catalog-row-wide-ru.png` | 1156×125 | 1.29 | portal@1440, portal@1280, portal@1024 |
| `purchase-detail-wide.png` | 1440×779 | 1.61 | portal@1440, portal@1280, portal@1024 |
| `purchase-detail-wide-ru.png` | 1440×823 | 1.61 | portal@1440, portal@1280, portal@1024 |
| `home-en-1440.jpg` | 1376×435 | 1.9 | learn@1440, learn@1280, learn@1024 |
| `home-ru-1440.jpg` | 1376×435 | 1.9 | learn@1440, learn@1280, learn@1024 |
| `agent-quote-en-mobile.png` | 780×227 | 2 | agent@768, agent@390, agent@360, agent@320 |
| `agent-evidence-en-mobile.png` | 780×421 | 2 | agent@768, agent@390, agent@360, agent@320 |
| `agent-quote-ru-mobile.png` | 780×268 | 2 | agent@768, agent@390, agent@360, agent@320 |
| `agent-evidence-ru-mobile.png` | 780×499 | 2 | agent@768, agent@390, agent@360, agent@320 |
| `agent-evidence-en-desktop.png` | 2676×741 | 2.14 | agent@1440, agent@1280, agent@1024 |
| `agent-evidence-ru-desktop.png` | 2676×755 | 2.14 | agent@1440, agent@1280, agent@1024 |
| `learn-home-mobile-en.webp` | 780×614 | 2.26 | home@390, home@360, home@320 |
| `learn-home-mobile-ru.webp` | 780×576 | 2.26 | home@390, home@360, home@320 |
| `learn-home-en.webp` | 2848×966 | 4.75 | home@1440, home@1280, home@1024, home@768 |
| `learn-home-ru.webp` | 2848×966 | 4.75 | home@1440, home@1280, home@1024, home@768 |
## Видео (18 файлов в составе)

| Файл | Кейс · локаль | Кадр | fps | Длительность, с | Байт | Неподвижно, с (freezedetect) | Жёсткие склейки (scdet>8) | SHA-256 (16) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `agent-clip-5-en-desktop.mp4` | Agent Ops · EN | 1440×640 | 30/1 | 14.633333 | 485738 | 14.1 | 0 | `9811b8ab03d5265f` |
| `agent-clip-5-en-mobile.mp4` | Agent Ops · EN | 390×844 | 30/1 | 14.666667 | 312154 | 8.8 | 0 | `bae7956b1e05b9f4` |
| `agent-clip-5-ru-desktop.mp4` | Agent Ops · RU | 1440×640 | 30/1 | 14.700000 | 549045 | 14.2 | 0 | `8034abef8acd2bf0` |
| `agent-clip-5-ru-mobile.mp4` | Agent Ops · RU | 390×844 | 30/1 | 14.666667 | 401051 | 8.8 | 2 | `b4ace68ae8374aa3` |
| `agent-clip-6-en-desktop.mp4` | Agent Ops · EN | 1440×640 | 30/1 | 15.333333 | 200064 | 9.7 | 0 | `c56ab7869461e6ac` |
| `agent-clip-6-en-mobile.mp4` | Agent Ops · EN | 390×844 | 30/1 | 15.200000 | 147362 | 9.5 | 0 | `7e7630616af4444f` |
| `agent-clip-6-ru-desktop.mp4` | Agent Ops · RU | 1440×640 | 30/1 | 15.033333 | 226603 | 9.2 | 0 | `a60f188dee81fc93` |
| `agent-clip-6-ru-mobile.mp4` | Agent Ops · RU | 390×844 | 30/1 | 15.200000 | 163942 | 9.5 | 0 | `23d04f6738d57f14` |
| `catalog-video-ru.mp4` | Partner Portal · RU | 1440×900 | 25/1 | 10.960000 | 909704 | 8.8 | 0 | `5b656673b2951340` |
| `catalog-video.mp4` | Partner Portal · EN | 1440×900 | 25/1 | 13.040000 | 1332597 | 6.4 | 0 | `6cafe7aafa77a7a9` |
| `purchase-video-ru.mp4` | Partner Portal · RU | 1440×900 | 25/1 | 12.280000 | 542917 | 9.5 | 2 | `79a8243bfde5dcaf` |
| `purchase-video.mp4` | Partner Portal · EN | 1440×900 | 25/1 | 13.320000 | 713707 | 8.1 | 2 | `4f0b4a3352f47705` |
| `resolution-video-ru.mp4` | Partner Portal · RU | 1440×900 | 25/1 | 21.760000 | 1025741 | 18.0 | 0 | `b9d68a77e34c3f6f` |
| `resolution-video.mp4` | Partner Portal · EN | 1440×900 | 25/1 | 24.040000 | 870272 | 18.0 | 0 | `92d0b9e39a11087d` |
| `clip-4-en-1440.mp4` | Learn · EN | 1440×900 | 25/1 | 12.120000 | 1406041 | 7.5 | 6 | `7b8e6454ec9502c7` |
| `clip-4-en-390.mp4` | Learn · EN | 390×844 | 25/1 | 12.120000 | 1220689 | 6.8 | 6 | `1b9947d768aedb98` |
| `clip-4-ru-1440.mp4` | Learn · RU | 1440×900 | 25/1 | 12.120000 | 1354649 | 7.5 | 4 | `3784b5bcc3d5e8c8` |
| `clip-4-ru-390.mp4` | Learn · RU | 390×844 | 25/1 | 12.120000 | 1302519 | 6.8 | 6 | `75da3057f87b9b33` |

Неподвижные участки длиннее 0,4 с суммированы. Порог `n=0.0005` ловит и минимальное движение курсора, поэтому значение — нижняя оценка статики. Покадровые листы (1 кадр/с) — `D:/Claude-private/Stage-10-evidence/before/sheets/`.

## Вывод

- 30 из 42 загруженных видимых изображений хотя бы на одной ширине имеют плотность < 1,9 (подсчёт по `metrics.json`; 4 скрытых в `<details>` кадра Learn не загружаются и не считаются): на экранах 2× они мыльные. Хуже всего — постеры видео PP (362×226 и 576×360 при показе 600–730 px) и мобильные кадры Learn на 768 (0,57).
- Все 18 роликов — из прошлых этапов (PP Stage 5 на G7.2 `9d031b4`, AO `1f18f04`, Learn `e31fb26`). Ни в одном нет видимого курсора с кликом в каждом переходе.
