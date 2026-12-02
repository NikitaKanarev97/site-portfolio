# Независимое ревью Stage 9.4

**PENDING.** Начало после получения проверенного защищённого Preview, метаданных READY, облачных кадров и полной QA-матрицы Stage 9.3.1. Вердикт Claude Stage 9.2.1 привязан к замороженному `f2c28bdcf3c3cc0b32205891005417876571fc38`. Для этого выпуска требуется отдельное решение по точному deployment SHA.

## Доступ к кандидату и доказательствам

1. Владелец согласовывает учётную запись ревьюера с доступом к Preview. Открыть URL конкретного deployment через стандартный вход Vercel Authentication. Сверить ID, READY и Git SHA с [квитанцией](RELEASE-RECEIPT.md). [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication)
2. Владелец предоставляет выбранной учётной записи адресный доступ к закрытым пакетам. Метаданные Drive на дату сверки показывают владельца как единственное разрешение для четырёх ссылок ниже. Папка Stage 9.3 локально содержит `STAGE-9-3-FINAL-RELEASE-CLOSURE.zip`, а пакет Stage 9.3.1 будет дополнен облачными кадрами.
   - [Stage 9 · интеграция](https://drive.google.com/file/d/10xW-VPnBIn0LvNxNMTS9ji4PIw0EXHGH/view?usp=drivesdk)
   - [Stage 9.1.1 · исправленные кадры](https://drive.google.com/file/d/1IefTAo1Qcv_2jGzUOpCh1MwIzk-1zIhj/view?usp=drivesdk)
   - [Шесть MP4 Partner Portal](https://drive.google.com/file/d/1bVcHcQ4cbXRYc52W9wnwOg0l_X6vFv6-/view?usp=drivesdk)
   - [Восемь MP4 Agent Ops и четыре Learn](https://drive.google.com/file/d/136cBleXb-R_Cbc-WC2gBijSeV2MRgtko/view?usp=drivesdk)
3. Сверить Home, Partner Portal, Agent Ops и TRASSIR Learn на 1440, 768, 390 и 360 px, EN/RU. Проверить первый экран, загрузку значимых изображений, мобильный каталог Home EN, текст 2025/2026 в Portal, переходы между кейсами, язык, overflow, консоль и failed requests. Проверить пять исторических URL на 404 и NDA Agent Ops. Сопоставить результаты с локальным кандидатом и отметить отличия. [QA-матрица](PREVIEW-QA.json)
4. Дать независимый вердикт по точному облачному кандидату и обновить открытый бэклог. [Исходный бэклог](../stage-9-3-final-release-closure/REPORT.md#независимое-ревью-и-бэклог)

## 18 видео для непрерывного просмотра при 1×

Просмотреть каждый ролик от первого до последнего кадра в обеих локалях и записать результат по клипу. Технический тест загрузки и воспроизведения учитывается отдельно. Пути ниже разрешаются на домене авторизованного deployment после READY. Хеши, оригинальные имена и пути в закрытых ZIP перечислены в [квитанции Stage 9.3](../stage-9-3-final-release-closure/RELEASE-RECEIPT.md#канонические-видео).

| Кейс | Язык | Кадр захвата | Секунды | Путь Preview |
| --- | --- | --- | --- | --- |
| Partner Portal | EN | 1440×900, общий файл для 1440 и 390 | 13.040 | `/__portfolio-media/catalog-video.mp4` |
| Partner Portal | RU | 1440×900, общий файл для 1440 и 390 | 10.960 | `/__portfolio-media/catalog-video-ru.mp4` |
| Partner Portal | EN | 1440×900, общий файл для 1440 и 390 | 13.320 | `/__portfolio-media/purchase-video.mp4` |
| Partner Portal | RU | 1440×900, общий файл для 1440 и 390 | 12.280 | `/__portfolio-media/purchase-video-ru.mp4` |
| Partner Portal | EN | 1440×900, общий файл для 1440 и 390 | 24.040 | `/__portfolio-media/resolution-video.mp4` |
| Partner Portal | RU | 1440×900, общий файл для 1440 и 390 | 21.760 | `/__portfolio-media/resolution-video-ru.mp4` |
| Agent Ops | EN | 1440×640 | 14.633 | `/__portfolio-media/agent-clip-5-en-desktop.mp4` |
| Agent Ops | EN | 390×844 | 14.667 | `/__portfolio-media/agent-clip-5-en-mobile.mp4` |
| Agent Ops | RU | 1440×640 | 14.700 | `/__portfolio-media/agent-clip-5-ru-desktop.mp4` |
| Agent Ops | RU | 390×844 | 14.667 | `/__portfolio-media/agent-clip-5-ru-mobile.mp4` |
| Agent Ops | EN | 1440×640 | 15.333 | `/__portfolio-media/agent-clip-6-en-desktop.mp4` |
| Agent Ops | EN | 390×844 | 15.200 | `/__portfolio-media/agent-clip-6-en-mobile.mp4` |
| Agent Ops | RU | 1440×640 | 15.033 | `/__portfolio-media/agent-clip-6-ru-desktop.mp4` |
| Agent Ops | RU | 390×844 | 15.200 | `/__portfolio-media/agent-clip-6-ru-mobile.mp4` |
| TRASSIR Learn | EN | 1440×900 | 12.120 | `/media/case-learn-8b/clip-4-en-1440.mp4` |
| TRASSIR Learn | EN | 390×844 | 12.120 | `/media/case-learn-8b/clip-4-en-390.mp4` |
| TRASSIR Learn | RU | 1440×900 | 12.120 | `/media/case-learn-8b/clip-4-ru-1440.mp4` |
| TRASSIR Learn | RU | 390×844 | 12.120 | `/media/case-learn-8b/clip-4-ru-390.mp4` |
