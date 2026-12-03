# Stage 11.4 · Reference map

Файлы из Stage 11.1 проверены по исходному ZIP, затем открыты для сравнения. Пути ниже относительно корня частного review ZIP. Хеши и 494 сверенные записи Stage 11.1 зафиксированы в `raw/original-archives.json`. Дополнительный поиск на SCRN и Mobbin не понадобился.

| Проверка | Открытые оригиналы | Что применено и где проверить |
|---|---|---|
| Компактность мобильной секции | `evidence/references/R18/home-en-1440-full.png`, `home-en-390-first.png`, `home-en-390-full.png`. `R29/details-1440-archive.png`. `R22/home-1440-full.png` | R18 отделяет главный набор кейсов от дополнительных работ. R29 экономит вертикаль компактными строками. R22 собирает практику в одном компактном блоке. На Home сохранены три видимые работы с подписями и самостоятельными действиями. Сравнение двух вариантов в `screens/layout-experiment`, итоговое сравнение в одном масштабе в `screens/review/creative-{320,360,390,1440}-same-scale.jpg`. |
| Действия вокруг превью | `evidence/references/R27/craft-1440-full.png`, `demo-1440-first.png`. `R28/demo-1440-first.png` | R27 ставит взаимодействие в центр блока, R28 располагает действие непосредственно рядом с результатом. Здесь «Watch demo» запускает запись, «Live site» открывает исходный сайт. Фокус, ошибка, восстановление и конец видны в `screens/{before,after}/player-states`. |
| Идентичность A/B | `evidence/references/R11/home-390-first.png`. `R22/home-1440-first.png`. `R37/home-1440-first.png` | У R11 лицо занимает отдельную строку на мобильном, у R22 образ компактный, у R37 портрет непосредственно рядом с именем. Портрет B в портфолио добавляет 22,4 px на 1440 и 6,4 px на 390/360 до H1. Переносы сохранены. Сравнение в `screens/review/portrait-*.jpg`. |
| Движение трёх сайтов | `evidence/source/*/desktop`, `evidence/source-touch/*/mobile` | Разобраны реальные последовательности до футера. Связь между исследованием, финальной записью и кадрами проверяется по `docs/ANIMATION-MAP.md`, `docs/SHOT-LISTS.md`, `evidence/takes` и `evidence/final/*-comparison.jpg`. |

Сайты, открытые для исследования движения и повторной проверки ссылок. [Synk](https://synk-battle-prod.webflow.io/) · [Common](https://common---digital-design-studio.webflow.io/) · [Scrib3](https://scrib3-prod.webflow.io/)
