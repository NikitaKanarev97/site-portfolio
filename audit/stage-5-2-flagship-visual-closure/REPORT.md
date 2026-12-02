# Stage 5.2 · Partner Portal

**Stage 5.2.1 ACCEPTED WITH BACKLOG.** Q1 PASS. Static Q2 PASS WITH BACKLOG. Motion parity PENDING. Stage 5.1 received REVISION REQUIRED after the reviewer inspected the offline master. Stage 5.2 received ACCEPTED WITH FIXES. The candidate can enter closed pilot preparation. Public release HOLD.

Exact base `842c5a048514eefdbce14533bc9a81df853e50ef`. Earlier Stage 5 `5861977d799e28e46728f583322aa2f431bb31cf`. Product fixture `9d031b4e60aa2acc9786806179fa31f77384ad19`. Local branch `codex/stage-5-2-flagship-visual-closure`. The external build receipt records the final SHA, changed paths and archive checksum.

| Chapter | Stage 5.2 evidence | What to verify independently |
| --- | --- | --- |
| Opening | The localized portfolio hero uses a Portal-only EN recapture at the original 390×780 geometry. All eight G7.2 product images decoded in EN/RU at 360/390 and 1440. The blank squares are baked into the earlier PNG. The original timing remains unobserved, and the fresh state indicates a capture readiness issue. | Role, team, date and decision jump remain visible. At 360/390 the visible EN pixel differences stay within the Catalog image. The other ten first folds are pixel-identical. |
| Commercial work | The one authorized masked production crop shows a separate warehouse setting above a single availability column. The deployed redesign dates from 2025 and the source was captured 18 November 2026. | Distinguish the shipped Russian UI from the green 2026 synthetic-data Catalog. The crop supports the stock layout and leaves process alternatives in text. |
| Decision | The Stage 5.1 P3 assets and full-size viewer retain their original bytes. EN 18.52 s and RU 16.92 s in V02 show four lines confirmed before transfer. The compact crop opens the entire receipt frame. The parse poster and text explain the start of the same V02 run. | Keep P3 first in the visual hierarchy. The receipt proves confirmation, and V02 then shows four lines in Cart. V03 is the separate camera example. |
| Purchase | The original Product Details frame establishes the photo, key specifications, and one-unit quote. The localized native crop at widths below 1024 shows the initial quote and camera thumbnail. V03 supports the transition to three units with its Cart poster and manual playback. | The EN line shows $447.00 excluding tax in Cart. The RU three-unit quote explains 38 700 ₽ before VAT, 7 740 ₽ VAT and 46 440 ₽ gross. The RU Cart poster shows 38 700 ₽ net. |
| Responsive row | The real KX-2CB4046F2-I before-add state appears twice. Desktop has the full row at 1024 and above. Smaller widths show the desktop action detail and the full stacked narrow row. Both link to context. | Specifications and availability can be inspected through the full desktop original. The side-by-side widths show the fixed quantity/action relationship. The EN narrow row now contains the camera photo. |

I chose an 896 px Details lane and a roughly 304 px Cart lane at 1440. The Stage 5.1 side-by-side micro-crops made amounts easy to scan and obscured the product's structure. The revised desktop layout gives the complete Product Details context the larger lane. At 768 the native quote and Cart sit side by side, and at 390 they stack. The restored detail and clear state labels add vertical reading space. The cart clip remains a supplementary manual control with a full-screen option where the browser supports one.

| Matched viewport | Stage 5.1 EN → 5.2 | Stage 5.1 RU → 5.2 |
| --- | --- | --- |
| 1440 × 900 | 5,690 → 6,010 px · +320 | 5,794 → 6,102 px · +308 |
| 1024 × 768 | 5,027 → 5,183 px · +156 | 5,148 → 5,371 px · +223 |
| 768 × 1024 | 4,629 → 5,106 px · +477 | 4,844 → 5,321 px · +477 |
| 390 × 844 | 6,938 → 7,696 px · +758 | 7,278 → 8,107 px · +829 |
| 360 × 800 | 6,993 → 7,722 px · +729 | 7,409 → 8,185 px · +776 |
| 844 × 390 | 4,625 → 5,167 px · +542 | 4,776 → 5,381 px · +605 |

The added portrait length comes mainly from the starting quote (one unit), the approved historical fragment and the receipt. The system text is shorter and the tablet pairings share a row. At 390 the change is +10.9% EN / +11.4% RU. The narrative, labels and controls use the existing typography.

| Locale · 5.1 → 5.2 → 5.2.1 | Narrative | Figure captions and provenance | Labels and controls | Total visible in article |
| --- | --- | --- | --- | --- |
| EN | 382 → 353 → 352 | 93 → 120 → 128 | 133 → 133 → 133 | 608 → 606 → 613 |
| RU | 317 → 300 → 295 | 94 → 120 → 116 | 124 → 124 → 124 | 535 → 544 → 535 |

Counts use the matched 1440 browser document and locale segmentation. The historical breakdown uses the same browser caption selector as 5.2.1, with controls inside figure captions counted with their captions. The system paragraph goes from 22 to 21 words in EN and from 23 to 18 in RU. See [claims and provenance](CLAIMS-AND-PROVENANCE.md), [reference comparisons](VISUAL-COMPARISONS.md) and [release security](SECURITY.md).

## Stage 5.2.1

База `d975511ead85734aa089ef2e153de0403808cd9c`. Приоритетный офлайн-пакет содержит парные кадры истории, подтверждения, покупки и адаптивной строки для EN/RU на 1440, 1024, 768, 390 и 360 CSS px, журнал проверок и provenance обоих новых кропов.

1. Подпись кадра подтверждения сообщает, что все четыре строки подтверждены до переноса в корзину. Маршрут шестого этапа называет видео по содержанию. Таймкоды подтверждения записаны в provenance.
2. Все четыре рублёвые суммы используют U+00A0 в разрядах и перед знаком ₽, включая alt в прежнем кейсе. Долларовые суммы уже набраны слитно. На RU 360 и 390 каждый диапазон от первой цифры до знака ₽ помещается на одной строке.
3. Видимая EN-подпись кадра прода переводит Warehouse settings, Available и on request, указывает язык оригинала и дату Nov 18, 2026. RU-подпись сохранена.
4. У кадра прода отключён полноразмерный просмотр. Кроп ограничен собственной шириной 286 CSS px.
5. Текст адаптивной строки указывает, где открыть колонки широкой строки, описывает положение наличия в узкой и соседство счётчика с кнопкой. Оба фрагмента ограничены нативной шириной.
6. Широкий Product Details заканчивается перед разделом характеристик, на `y=779` в EN и `y=823` в RU. Полноразмерный просмотр использует исходные кадры 1440×900.

### Проверки

Прошли 46 из 46 унаследованных, 16 из 16 редакционных и 10 из 10 целевых сценариев. Axe не нашёл нарушений в 18 состояниях. Tab после кадра прода переводит фокус к воспроизведению видео каталога. У остальных шести фигур Enter открывает диалог, Escape закрывает его и возвращает фокус на ссылку.

Проверены хеши всех 63 унаследованных разрешённых медиа и двух новых кропов. Публичная сборка из 962 файлов отличается от базы только двумя неразрывными пробелами в alt прежнего RU-кейса. Сборка, Astro check, проверки контента, CSS и harmony прошли. `verify:learn` воспроизводит известное падение `Missing Learn card`.

## Независимое решение по Stage 5.2.1

02.12.2026 · Владелец передал вердикт ChatGPT в задании Stage 6. Ранее статус пакета от `d975511e` был **READY FOR INDEPENDENT REVIEW**. Принятый кандидат `42401393c8cc00d1107cbf46711624f3cb27e50f` включает исправления `c1ac837e` и запрет автодеплоя ветки Stage 5.2. Независимая приёмка относится к подготовке закрытого пилота.

В бэклоге остаются курсор на P3, мелкие детали кадра коммерческого редизайна на 768 px и небольшое увеличение кадра подтверждения на 1440 px. Нового внешнего motion benchmark не было. `verify:learn` выдаёт `Missing Learn card`. ChatGPT не проводил полного независимого ретеста браузерных сценариев и фактических деплоев Vercel. Проверки реализации выше записаны из Stage 5.2.1. [Отдельный прогон Codex и сверка архивов](../stage-6-hiring-review/REPORT.md) относятся к Stage 6.

## Gates

- Stage 6 requires audience-specific clearance and the owner’s sharing decision. The [pilot protocol](../../tasks/review-2026-11/stage-6-pilot.md) starts with 5–7 minutes of self-directed review. Real feedback and the owner’s decision are required to close the gate.
- 7A and 8A keep separate product gates. 7B and 8B wait for both Stage 6 and the corresponding product gate.
- Stage 9 remains blocked by rights, dependency remediation, final QA and the owner’s approval. The existing Learn CTA verifier fails at `Missing Learn card` on both stock revisions. Remote Vercel, native Safari and iPhone, assistive technology and real-time human viewing remain open.
