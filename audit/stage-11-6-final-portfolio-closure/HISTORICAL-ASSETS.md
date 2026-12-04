# Stage 11.6 · Partner Portal historical evidence

The owner selected the 2024 interface inherited before the author's redesign. The canonical manifest lives in the Stage 10.4.1 worktree at .tmp/owner-review-media.json. The two reviewed inputs are its WebP renders of the named 2024 PNG sources, captured November 1, 2024.

| ID | Source | Dimensions | Approved private SHA-256 | Masked publication SHA-256 |
|---|---|---|---|---|
| history-l1-catalog | pages-default/Каталог(список).png | 2690 × 1005 | 0b4561d0cebbeddff3f0fa3147b4ddfc8120719f03cdefa8c57ffcce025332a4 | 23038d8e2758cdc8a81c394e7e57f0c0ea3bebb4b94c444c99ce82aca5c713ac |
| history-l1-cart | pages-default/Корзина.png | 2130 × 1185 | 63c90f89c00df384e79c4b84f28433078e5aa151c74a16974335c6834f2c6463 | 38c0742ecc34a3a2495add681892d14ac5ebb77a0080c67d5bb14f234a930bc5 |

## Publication inspection and masks

Both canonical files were hashed before processing and examined in native-resolution strips. The supplied crops already had prices concealed. No person, customer name, account or order number, credential, balance or checkout details were visible. The catalog exposed warehouse names and availability counts. The cart showed a set of product identifiers and quantities. The release derivatives mask those values with solid RGB #e2e4e6 rectangles, preserving the original dimensions, control structure, images and row formatting. The catalog keeps general catalog product names and SKUs with the warehouse data removed. The cart keeps status cues and the suggested-replacement design with the product identifiers and quantities removed. The derivatives are newly encoded lossless WebP files with no original private bytes copied into the public build.

| Image | Mask count | Pixel locations |
|---|---:|---|
| Catalog headings | 5 | x ranges 1680–1826, 1850–2158, 2183–2345, 2362–2545, 2547–2689, with y 13–39 |
| Catalog availability | 75 | x centres 1697, 1866, 2202, 2382, 2561 and y centres 90, 165, 240, 301, 362, 423, 485, 547, 608, 669, 731, 791, 853, 915, 976. Each rectangle extends 12 px horizontally and 11 px vertically on both sides. |
| Cart product identifiers | 5 | x 32–130 and y centres 47, 284, 620, 856, 1041, with 11 px above and below |
| Cart quantities | 5 | x 1385–1408 and y centres 154, 390, 725, 963, 1147, with 10 px above and below |

The private package includes historical-manifest.json with the individual rectangles and links to the two exact inputs and publication derivatives. The public outputs are in public/media/partner-portal/. Build hashes and text were checked for both excluded 2025 assets. The two 2025 hashes and identifiers were absent from the output. The former environment-driven four-frame loader was removed from the current build.

## Placement

The compact evidence block follows the existing chronology and leads into the 2026 rework. The heading identifies the inherited interface. The captions name the original catalog and cart and date both to 2024. The commercial redesign remains explicitly in production since 2025. The 2026 rework remains its own stage.

At 1440 px the side-by-side trial framed the catalog at 739 × 276 and cart at 493 × 274. The wider catalog column preserves its dense structure. The stacked trial made fine type easier to read while extending the section to roughly twice the side-by-side height. At 768, 390 and 360 px the frames stack and use the full reading width. The per-image dimensions are reserved before loading and stayed fixed after decode. The component uses a single 1 px outline effect, 8 px corners, lazy-loading markup and no original-size viewer. Chromium loaded these near-viewport lazy images within its own preload distance. The English screenshots retain the historical Russian interface with English captions and alt.
