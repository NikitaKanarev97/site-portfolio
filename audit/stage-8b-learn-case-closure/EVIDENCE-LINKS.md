# Stage 8B · Доказательства для независимого ревью

## Маршруты и кадры

Запуск из [runtime сайта](https://github.com/NikitaKanarev97/site-portfolio/commit/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4) через `npm ci`, `npm run build` и `npm run preview`. Открыть `/work/learn/` и `/ru/work/learn/`. Для A+ соседей используется действующий локальный режим 7B.2 и его allowlist.

| Locale / viewport | BEFORE | AFTER | Home → Reader → Program | Project на странице |
| --- | --- | --- | --- | --- |
| en-1440 | [Fold](frames/before/learn-en-1440-fold.jpg) · [Full](frames/before/learn-en-1440-full.jpg) | [Fold](frames/after/learn-en-1440-fold.jpg) · [Full](frames/after/learn-en-1440-full.jpg) | [Сопоставление](frames/boards/product-en-1440.jpg) | [Сравнение](frames/comparison/project-en-1440.jpg) |
| en-390 | [Fold](frames/before/learn-en-390-fold.jpg) · [Full](frames/before/learn-en-390-full.jpg) | [Fold](frames/after/learn-en-390-fold.jpg) · [Full](frames/after/learn-en-390-full.jpg) | [Сопоставление](frames/boards/product-en-390.jpg) | [Сравнение](frames/comparison/project-en-390.jpg) |
| ru-1440 | [Fold](frames/before/learn-ru-1440-fold.jpg) · [Full](frames/before/learn-ru-1440-full.jpg) | [Fold](frames/after/learn-ru-1440-fold.jpg) · [Full](frames/after/learn-ru-1440-full.jpg) | [Сопоставление](frames/boards/product-ru-1440.jpg) | [Сравнение](frames/comparison/project-ru-1440.jpg) |
| ru-390 | [Fold](frames/before/learn-ru-390-fold.jpg) · [Full](frames/before/learn-ru-390-full.jpg) | [Fold](frames/after/learn-ru-390-fold.jpg) · [Full](frames/after/learn-ru-390-full.jpg) | [Сопоставление](frames/boards/product-ru-390.jpg) | [Сравнение](frames/comparison/project-ru-390.jpg) |

[Сопоставления портфолио до/после](frames/boards/) · [Кадры браузерного воспроизведения](frames/controls/) · [Журналы](logs/)

## Learn · V2 clip 4

Каждый ролик длится 12.12 с. При просмотре на 1× проверить темп, читаемость счётчика и возврат в Program. В мобильном дубле 2/6 становится виден после прокрутки к кнопке. Шаг 03 завершается один раз, открывается шаг 04. Диалог выхода предшествует Program с 3/6. Все файлы есть и в ZIP по пути `public/media/case-learn-8b/`.

| Версия | Загрузки | Прокрутка | Завершение | Шаг 04 | Program 3/6 |
| --- | --- | ---: | ---: | ---: | ---: |
| en-1440 | [MP4](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-en-1440.mp4) · [JPG](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-en-1440-poster.jpg) · [Действия](logs/source-v2/clip-4-en-1440-actions.json) | 2.253 | 5.877 | 5.917 | 9.000 |
| en-390 | [MP4](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-en-390.mp4) · [JPG](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-en-390-poster.jpg) · [Действия](logs/source-v2/clip-4-en-390-actions.json) | 2.245 | 5.860 | 5.903 | 8.998 |
| ru-1440 | [MP4](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-ru-1440.mp4) · [JPG](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-ru-1440-poster.jpg) · [Действия](logs/source-v2/clip-4-ru-1440-actions.json) | 2.252 | 5.862 | 5.905 | 8.984 |
| ru-390 | [MP4](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-ru-390.mp4) · [JPG](https://raw.githubusercontent.com/NikitaKanarev97/site-portfolio/f4bf17ed009d9dc87f1ad3fd8af7db4c4cbce8f4/public/media/case-learn-8b/clip-4-ru-390-poster.jpg) · [Действия](logs/source-v2/clip-4-ru-390-actions.json) | 2.245 | 5.858 | 5.900 | 8.973 |

[8A исходники](https://github.com/NikitaKanarev97/learn/tree/e31fb26ad33256c960612ef56e74ea5c1a446802/audit/stage-8a-learn-program) · [Манифест](MEDIA-MANIFEST.json) · [Техническое 1×](logs/browser-qa.json)

## Agent Ops · восемь открытых просмотров

В ZIP находятся точные MP4 сайта под `agent-ops/product/web/`. Это продолжение проверки 7B.2. Таймкоды указывают на очередь, прогон, реплику и KB-118 для клипа 5, форму, обоснование, pending и восстановленный черновик для клипа 6. [Отчёт 7B.2](https://github.com/NikitaKanarev97/site-portfolio/blob/6d8dcdf1482ff21d32f4a074c60f45ae88997810/audit/stage-7b-2-final-case-closure/REPORT.md)

| MP4 внутри ZIP | Длительность, с | Таймкоды, с |
| --- | ---: | --- |
| `agent-ops/product/web/clip-5-en-desktop.mp4` | 14.633 | 1.050 / 5.550 / 7.153 / 9.978 |
| `agent-ops/product/web/clip-5-en-mobile.mp4` | 14.667 | 1.050 / 4.530 / 7.177 / 10.017 |
| `agent-ops/product/web/clip-5-ru-desktop.mp4` | 14.700 | 1.050 / 4.526 / 7.176 / 10.025 |
| `agent-ops/product/web/clip-5-ru-mobile.mp4` | 14.667 | 1.050 / 4.520 / 7.167 / 10.014 |
| `agent-ops/product/web/clip-6-en-desktop.mp4` | 15.333 | 1.051 / 6.175 / 8.236 / 10.687 |
| `agent-ops/product/web/clip-6-en-mobile.mp4` | 15.200 | 1.050 / 6.031 / 8.092 / 10.540 |
| `agent-ops/product/web/clip-6-ru-desktop.mp4` | 15.033 | 1.050 / 5.887 / 7.942 / 10.390 |
| `agent-ops/product/web/clip-6-ru-mobile.mp4` | 15.200 | 1.050 / 6.025 / 8.097 / 10.547 |
