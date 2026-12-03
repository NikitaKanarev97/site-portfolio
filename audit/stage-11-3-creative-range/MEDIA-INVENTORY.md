# Stage 11.3 · Creative media

Все клипы сняты в Chromium на живых демо. Интерфейсы на английском в обеих локалях портфолио. MP4 содержит только видео H.264, 25 кадров в секунду, faststart. Постеры WebP сняты из тех же записей. Частота проверена подсчётом кадров ffprobe. Ролики идут непрерывно в исходном темпе.

| Проект | Запись (Москва) | Нативное разрешение | Исходный WebM | Обрезка (с) | Длительность MP4 | MP4 байт | WebP байт | Кадр постера |
|---|---|---|---:|---:|---:|---:|---:|---:|
| synk desktop | 03.12.2026 18:16:20 | 1440×900 | 235 кадров | 0.8–8.44 | 7.64 с / 191 кадров | 1 635 854 | 32 732 | 1.6 с |
| synk mobile | 03.12.2026 18:16:20 | 390×700 | 234 кадров | 0.8–9.04 | 8.24 с / 206 кадров | 389 331 | 23 142 | 1.6 с |
| common desktop | 03.12.2026 18:16:31 | 1440×900 | 421 кадров | 3.6–15.6 | 12.00 с / 300 кадров | 1 989 888 | 45 550 | 4 с |
| common mobile | 03.12.2026 18:16:31 | 390×700 | 386 кадров | 3–15 | 12.00 с / 300 кадров | 1 194 712 | 24 234 | 3.8 с |
| scrib3 desktop | 03.12.2026 18:16:48 | 1440×900 | 298 кадров | 4–11.92 | 7.92 с / 198 кадров | 1 390 129 | 25 680 | 4.8 с |
| scrib3 mobile | 03.12.2026 18:16:48 | 390×700 | 329 кадров | 4.8–13.04 | 8.24 с / 206 кадров | 330 594 | 16 336 | 5.4 с |

## Действия и доступность исходных демо

- Synk. Предмет в заставке, прокрутка до галереи, нажатие Next lamp image и смена фотографии. Desktop завершается перед окном подписки на исходной записи. Фактический переход к актуальному каталогу отдельно вернул HTTP 200, альтернативный старый хост вернул HTTP 404. [Главная Synk](https://synk-battle-prod.webflow.io/) · [Текущий каталог](https://synk-battle-prod.webflow.io/catalog)
- Common. Старт после вступительной анимации, прокрутка от типографики к секциям, открытие меню и переход на Agency. В длинном оригинале видна анимация загрузки. У мобильного меню меньше визуальный контраст во время перехода. [Главная Common](https://common---digital-design-studio.webflow.io/)
- Scrib3. Старт после штатного прелоадера, затем Services. На мобильном открывается меню и нажимается ссылка. Видимая навигация привела к #services на обеих ширинах. Press и Careers используют пустой фрагмент на desktop. [Главная Scrib3](https://scrib3-prod.webflow.io/) · [Services](https://scrib3-prod.webflow.io/#services)

## SHA-256

| Файл | SHA-256 |
|---|---|
| `synk-desktop.webm` | `a87d71c7806e7e5298b8fde15217964632e82ba8becf07e0ccf73bf92da9999c` |
| `synk-desktop.mp4` | `97fdd3f47b7bad178d006a0153131c42da16a8f0c0cd92586c1f7929bf2458a1` |
| `synk-desktop.webp` | `b76f147ac256260cb2b5cd048c829a21e8ff5e55946a5288c64ee114112d0760` |
| `synk-mobile.webm` | `4ac778d0b445adfc8a400c910a330c8156a9f02219941a36b1f5482bcf5ecd76` |
| `synk-mobile.mp4` | `71edf57c20d4c216f20a20734c892d7e7208ec958adb49a81e31c41a934f2a20` |
| `synk-mobile.webp` | `2e445442997bf6e512d5d17c348516d1e77c19d9e45569876a647d663a0e2bc8` |
| `common-desktop.webm` | `0fafdddd6c63c81f6a83aba150b661aa5867225cee07162b53553646ab51ffca` |
| `common-desktop.mp4` | `99e01aa8c6259f2c53c695ee5c919f73be349d1a80e6235e71a3df8789a20b76` |
| `common-desktop.webp` | `0c96d5736d217c79631620b51f762cb14ab9d3ecdd71f13ac803a8e08a34725e` |
| `common-mobile.webm` | `312958bd053b82d046d17da352eee2c89f12cce3d5753d73e989dcc61c459673` |
| `common-mobile.mp4` | `b4e1db5c69b48c99987108dc49b191e7c22f7ae05f26da15a70261afd869a065` |
| `common-mobile.webp` | `b2ac28b5467ab68f9f4785145c255ad28d152a996a7ea1be38d775df380abfac` |
| `scrib3-desktop.webm` | `ddf496ff3fc479505ec2eac02a6b1a5cc9ee9222e02d797aa32fe74e8a89d502` |
| `scrib3-desktop.mp4` | `da83bbcc6b68c5d4fe3756ca773643f6312cd4565bb0d1d6c5db45cbfde45486` |
| `scrib3-desktop.webp` | `6e41b230e4f5a59e84cccbda7a5b08514b3bc84bf36ad45195070af9edf5c618` |
| `scrib3-mobile.webm` | `cf243547917ce0fce3443b8d507c945bcd4c322cba5ba32fba5b62a20a14f513` |
| `scrib3-mobile.mp4` | `94e22cea3cadaf1dea30b455cc64195f6d9d2cf293a3c6a80d69551f82abdbf1` |
| `scrib3-mobile.webp` | `282f6bf811c946108683174d9edf91cfa745e47b5fd9cf9c55bbebff66aa8aad` |

Исходные записи WebM и покадровые метаданные сохранены в локальном ZIP в `raw/captures-refined/` и `raw/media.json`. Продакшн использует MP4 и соответствующий WebP из `public/media/creative-work/`.
