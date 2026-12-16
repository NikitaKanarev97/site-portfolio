import type { Locale } from './routes';

export const agentCasePath = {
  en: '/work/agent-ops/',
  ru: '/ru/work/agent-ops/',
} satisfies Record<Locale, string>;

// Stage 14.3 (B10, V10): every frame label names the screen and has a caption with what it shows, as in Partner Portal.
// Stage 14.2 (B8): one "why" sentence in the lead (AO02); the outcome no longer names the audit log, which no frame shows (AO11).
// Stage 13.2 (owner permit 11.12.2026, all Shift Board materials): the case shows the product again —
// two recordings, Run Detail at 2×, and Action Approvals, which the page never showed before.
export const agentCaseCopy = {
  en: {
    title: 'Agent Ops Console',
    meta: 'How I designed Agent Ops Console so support teams can check an AI agent’s promises against the source, record a verdict, and approve money moves.',
    homeIntro: 'A console where support teams check an AI agent’s promises against the source and approve refunds before money moves.',
    homeHook: 'Can the source back up the agent’s refund promise?',
    homeMeta: 'Product design · 2026 · synthetic data',
    lead: 'Agent Ops Console is where support teams supervise an AI agent that talks to customers. When the agent promises a customer money, the promise becomes the company’s financial risk. In 2026 I designed two of its jobs: a reviewer checks what the agent promised against the source, and a shift lead approves a refund before any money moves.',
    data: 'All examples use synthetic data.',
    queueTitle: 'Start with the commitment',
    queueBody: 'Each row carries the finding, the agent’s exact words, the amount at stake and the review status. The reviewer sees which promise is in question before opening the run.',
    queueFrame: { label: 'Review queue', caption: 'Four runs await review, $2,945 at stake. The 09:20 row flags a five-day refund promise without a source.', alt: 'Four EMEA runs await review, $2,945 at stake. The 09:20 row flags a five-day refund promise without a source.' },
    queueClip: 'From queue to source',
    queueCaption: 'Open the run from the queue, jump to the 09:20 reply and open KB-118 from it.',
    evidenceTitle: 'Check the promise against its source',
    evidenceBody: 'Run Detail puts the conversation and the agent’s trace side by side. The finding leads to the exact reply; the reply leads to KB-118. The article requires verifying the duplicate charge first and gives no five-day guarantee.',
    evidenceLabel: 'Run Detail',
    evidenceCaption: 'The highlighted 09:20 reply on the left, the trace with the opened KB-118 excerpt on the right.',
    evidenceAlt: 'Run Detail showing the highlighted 09:20 refund promise and the expanded excerpt from KB-118 in the trace.',
    replyLabel: 'The 09:20 reply',
    replyCaption: 'The promise to return the duplicate charge within five days, highlighted.',
    replyAlt: 'Highlighted agent reply promising to return the duplicate charge within five days.',
    sourceLabel: 'The KB-118 excerpt',
    sourceCaption: 'The article requires verifying the duplicate charge first.',
    sourceAlt: 'Expanded article excerpt requiring verification of the duplicate charge.',
    verdictTitle: 'Record a verdict with room to undo',
    verdictBody: 'A Risky verdict requires a rationale. After Submit the verdict stays pending for eight seconds; Undo brings back the same choice and text in an editable form.',
    verdictWhy: 'A wrong verdict is cheap to reverse, so the form offers Undo in place instead of a confirmation dialog.',
    verdictClip: 'Submit a verdict and undo it',
    verdictCaption: 'Risky with a rationale, Submit, then Undo: the draft comes back with the same choice and text.',
    approvalsTitle: 'Money moves only after a final check',
    approvalsBody: 'A refund above the agent’s limit goes to the shift lead. The shift queue orders requests by time left and pulls overdue ones forward. The request shows why the agent asked, which rule applied and what was confirmed — and the consequences that apply only if approved, including the exact message the customer will get.',
    approvalsWhy: 'This is the opposite of a verdict: a refund cannot be taken back. So instead of Undo, approving opens a final check that repeats the account impact and the customer message before anything changes.',
    approvalsFrame: { label: 'Action approvals', caption: 'The selected $1,450 refund with the agent’s rationale, the rule, the confirmed evidence, the account impact and the customer message.', alt: 'Shift queue with two overdue and seven waiting requests. The selected $1,450 refund for Brightpath Media shows the agent rationale, Refund cap v5, two confirmed pieces of evidence, the proposed account impact and customer message, and the shift lead’s decision.' },
    finalFrame: { label: 'Final check', caption: 'The $1,450 refund to the card ending 4921 and the customer message, before the refund is confirmed.', alt: 'Final check dialog: $1,450 refund to the card ending 4921 and the customer message, with Back and Confirm $1,450 refund.' },
    outcomeTitle: 'Outcome and limits',
    outcome: 'When the Undo window closes, the console records the verdict and its rationale, and the run is marked as reviewed in the queue. An approved refund is applied only after the final check is confirmed. I tested both flows in a browser with synthetic data, in English and Russian. There are no usage metrics or business results for this work.',
  },
  ru: {
    title: 'Agent Ops Console',
    meta: 'Как я спроектировал Agent Ops Console: проверка обещаний ИИ-агента по источнику, запись вердикта и одобрение возвратов денег.',
    homeIntro: 'Консоль, в которой команда поддержки сверяет обещания ИИ-агента с источником и одобряет возвраты до того, как деньги уйдут.',
    homeHook: 'Подтверждает ли источник обещание вернуть деньги?',
    homeMeta: 'Продуктовый дизайн · 2026 · синтетические данные',
    lead: 'Agent Ops Console — место, где команда поддержки следит за ИИ-агентом, который общается с клиентами. Если агент обещает клиенту деньги, это обещание становится финансовым риском компании. В 2026 году я спроектировал две его задачи: проверяющий сверяет обещание агента с источником, а руководитель смены одобряет возврат до того, как деньги уйдут.',
    data: 'Во всех примерах синтетические данные.',
    queueTitle: 'Начать с обещания',
    queueBody: 'В строке — наблюдение, точные слова агента, сумма под риском и статус проверки. Проверяющий видит, какое обещание под вопросом, ещё до открытия запуска.',
    queueFrame: { label: 'Очередь проверок', caption: 'Четыре запуска ждут проверки, под риском 2 945 USD. В строке 09:20 — обещание возврата за пять дней без источника.', alt: 'Четыре запуска EMEA ждут проверки, под риском 2 945 USD. В строке 09:20 отмечено обещание возврата за пять дней без подтверждающего источника.' },
    queueClip: 'От очереди к источнику',
    queueCaption: 'Из очереди открыть запуск, перейти к реплике 09:20 и из неё — к статье KB-118.',
    evidenceTitle: 'Сверить обещание с источником',
    evidenceBody: 'В карточке запуска разговор и трассировка агента стоят рядом. Наблюдение ведёт к точной реплике, реплика — к статье KB-118. Статья требует сначала проверить повторное списание и не гарантирует возврат за пять дней.',
    evidenceLabel: 'Карточка запуска',
    evidenceCaption: 'Слева выделена реплика 09:20, справа трассировка с раскрытым фрагментом KB-118.',
    evidenceAlt: 'Карточка запуска: выделено обещание возврата в 09:20, в трассировке раскрыт фрагмент статьи KB-118.',
    replyLabel: 'Реплика 09:20',
    replyCaption: 'Выделено обещание вернуть повторное списание за пять дней.',
    replyAlt: 'Выделенная реплика агента с обещанием вернуть повторное списание за пять дней.',
    sourceLabel: 'Фрагмент KB-118',
    sourceCaption: 'Статья требует сначала проверить повторное списание.',
    sourceAlt: 'Раскрытый фрагмент статьи: сначала нужно проверить повторное списание.',
    verdictTitle: 'Записать вердикт с возможностью отмены',
    verdictBody: 'Вердикт «Есть риск» требует обоснования. После отправки он восемь секунд ждёт записи; «Отменить» возвращает тот же выбор и текст в редактируемую форму.',
    verdictWhy: 'Ошибочный вердикт легко исправить, поэтому форма даёт отмену на месте, а не диалог подтверждения.',
    verdictClip: 'Отправить вердикт и отменить его',
    verdictCaption: '«Есть риск» с обоснованием, отправка, затем отмена: черновик возвращается с тем же выбором и текстом.',
    approvalsTitle: 'Деньги уходят только после финальной проверки',
    approvalsBody: 'Возврат выше лимита агента уходит руководителю смены. Очередь смены упорядочена по оставшемуся времени, просроченные запросы стоят первыми. В запросе видно, почему агент его создал, какое правило сработало и что подтверждено, — и последствия, которые применятся только после одобрения, вместе с точным текстом письма клиенту.',
    approvalsWhy: 'Это противоположный случай: возврат денег не отменить. Поэтому вместо отмены одобрение открывает финальную проверку, которая ещё раз показывает изменение по счёту и письмо клиенту до того, как что-то изменится.',
    approvalsFrame: { label: 'Одобрение действий', caption: 'Выбран возврат 1 450 USD: обоснование агента, правило, подтверждённые доказательства, изменения по счёту и письмо клиенту.', alt: 'Очередь смены: два просроченных и семь ожидающих запросов. У выбранного возврата 1 450 USD для Brightpath Media видны обоснование агента, правило Refund cap v5, два подтверждённых доказательства, предлагаемые изменения по счёту, письмо клиенту и решение руководителя смены.' },
    finalFrame: { label: 'Финальная проверка', caption: 'Возврат 1 450 USD на карту с окончанием 4921 и письмо клиенту до подтверждения возврата.', alt: 'Диалог финальной проверки: возврат 1 450 USD на карту с окончанием 4921 и письмо клиенту, кнопки «Назад» и подтверждения возврата.' },
    outcomeTitle: 'Итог и ограничения',
    outcome: 'Когда время на отмену истекает, консоль записывает вердикт и обоснование, а запуск в очереди отмечается как проверенный. Одобренный возврат применяется только после подтверждения финальной проверки. Оба сценария я проверил в браузере на синтетических данных, на английском и русском. Метрик использования и бизнес-результатов по этой работе нет.',
  },
} satisfies Record<Locale, Record<string, string | { label: string; caption: string; alt: string }>>;

// Stage 14.3 (B6): the role line in the form every case shares (Role · Scope · Year · Team). Facts only from this
// page and DIRECTION: 2026 and the two jobs. No origin. Team is left out: no confirmed fact.
export const agentCaseFacts = {
  en: [
    { term: 'Role', value: 'Product Designer' },
    { term: 'Scope', value: 'Two jobs: checking the agent’s promises against the source and approving refunds' },
    { term: 'Year', value: '2026' },
  ],
  ru: [
    { term: 'Роль', value: 'Продуктовый дизайнер' },
    { term: 'Объём', value: 'Две задачи: проверка обещаний агента по источнику и одобрение возвратов' },
    { term: 'Год', value: '2026' },
  ],
} satisfies Record<Locale, { term: string; value: string }[]>;
