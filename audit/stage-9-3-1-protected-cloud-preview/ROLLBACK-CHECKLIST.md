# Чеклист отката для будущего Production Release

На Stage 9.3.1 цель отмечена по API, команды переключения относятся к отдельно разрешённому будущему выпуску.

- [ ] Перед таким выпуском сохранить активный deployment, точный SHA, состояние READY, домены и ссылку на его логи. На 02.12.2026 базовый deployment `dpl_4JawhnfNNjAZZrJrpWGJmBxXxWMg`, SHA `368fcd71cd87345ec41071973647dd89e35a1d9a`. [Сверка Production](PRODUCTION-UNCHANGED.md)
- [ ] При P0/P1 подтвердить с владельцем цель отката и её candidacy. В проекте `site-portfolio` scope `nikita-fd80` выполнить `vercel rollback dpl_4JawhnfNNjAZZrJrpWGJmBxXxWMg --scope nikita-fd80`, если он остаётся согласованной целью. Проверить `vercel rollback status site-portfolio --scope nikita-fd80` и разрешение `kanarev.com` по API. [Vercel CLI rollback](https://vercel.com/docs/cli/rollback)
- [ ] Проверить на production Home и три кейса EN/RU, навигацию, ключевые медиа, ожидаемые HTTP-коды и отсутствие запретных материалов. Записать время, deployment SHA, результат и инцидент. Последующий revert или promote согласовать отдельно. [Instant Rollback](https://vercel.com/docs/instant-rollback)
