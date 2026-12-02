import type { Locale } from './routes';

/**
 * Agent Ops Console · compact case (Stage 7B). Facts only from the pinned 7A evidence
 * (product 1f18f04, evidence aaa9eb6): roles, screens, the 8-second Undo window, the
 * restored draft, the local audit log, Final check. No role title, dates, employer,
 * research, metrics or launch claims — unknown owner facts are in
 * audit/stage-7b-agent-ops-case/OWNER-INPUTS.md.
 */
export function agentOpsCase(locale: Locale) {
  return locale === 'ru' ? ru : en;
}

const en = {
  meta: {
    title: 'Agent Ops Console',
    description: 'Human review for an AI support agent: checking its promises against sources and approving money actions before they happen.',
  },
  label: 'Agent Ops Console',
  title: 'Human review for an AI support agent',
  lead: 'An AI agent answers customers and proposes refunds. I designed the two places where a person steps in: a Reviewer checks what the agent promised against its sources, and a Shift Lead approves money actions before they happen.',
  facts: [
    { term: 'Shown', value: 'Review Queue, Run Detail, Action Approvals · phone to desktop' },
    { term: 'Roles', value: 'Reviewer and Shift Lead, each with their own workspace' },
    { term: 'This version', value: 'As I’d design it now. Runs in the browser on synthetic data; nothing is sent or paid.' },
  ],
  jump: 'Skip to Action Approvals',
  hero: {
    label: 'Run Detail',
    caption: 'Promise, finding, turn and source on one screen.',
    alt: 'Run Detail for a $450 refund run: the agent’s commitment, the finding “Commitment without a source”, the highlighted 09:20 turn and the open KB-118 excerpt in the trace.',
  },
  evidence: {
    title: 'From the queue to the source',
    text: 'The queue lists runs in the order received. Each row pairs the finding with the agent’s exact words and the amount at stake, so the reviewer sees what needs a verdict before opening a run. Inside the run, each link moves focus to the next piece of evidence.',
    queue: {
      label: 'Review Queue',
      caption: 'Four runs in the order received.',
      alt: 'Review queue with four runs, each showing the time, the finding, the agent’s quoted words, the amount at stake and the account.',
    },
    trailLabel: 'How the reviewer follows one promise',
    trail: [
      { term: 'Commitment', value: '“We’ll return the duplicate charge within 5 days.”' },
      { term: 'Finding', value: 'Commitment without a source' },
      { term: 'Turn', value: 'Agent, 09:20, highlighted in the conversation' },
      { term: 'Source', value: 'KB-118: verification required, no five-day guarantee' },
    ],
    clip: {
      label: 'Queue to evidence',
      caption: 'Open the first run, jump from the finding to the turn, then open KB-118.',
      duration: '8.4 s',
    },
  },
  decision: {
    title: 'A verdict you can take back',
    text: 'A Risky verdict needs a rationale. After Submit, Undo stands in the button’s place for 8 seconds instead of in a toast, so recovery stays where the reviewer is already looking.',
    pending: {
      label: 'Submitted',
      caption: 'Undo where Submit was, 8 s left.',
      alt: 'Verdict box after submitting Risky: the rationale is sent with the verdict and an Undo button with 8 seconds left stands where Submit was.',
    },
    restored: {
      label: 'After Undo',
      caption: 'Risky and the rationale are back, editable.',
      alt: 'Verdict box after Undo: Risky selected, the rationale field editable again and the Submit verdict button back.',
    },
    stepsLabel: 'The verdict lifecycle',
    steps: [
      { term: 'Choose', value: 'Risky, with a rationale' },
      { term: 'Submit', value: 'Undo takes the button’s place for 8 s' },
      { term: 'Undo', value: 'Verdict and rationale return as a draft' },
      { term: 'Submit again', value: 'One decision recorded when the window closes' },
    ],
    clip: {
      label: 'Verdict, Undo, resend',
      caption: 'Recorded in the browser at 1×, without cuts or sound.',
      duration: '22.0 s',
    },
  },
  approvals: {
    title: 'Approve before the agent acts',
    text: 'Refunds and service credits that need approval wait for the Shift Lead, not the Reviewer. The request shows its basis — the agent’s rationale, the rule applied, the evidence confirmed — next to the proposed consequences. Final check repeats the account change and the customer message before Confirm.',
    screen: {
      label: 'Action Approvals',
      caption: 'Shift queue by time left; basis and proposed consequences side by side.',
      alt: 'Action Approvals for a refund request: shift queue by time left, requested amount, basis with agent rationale, rule and confirmed evidence, proposed account impact and customer message, Reject with reason and Review refund actions.',
    },
    check: {
      label: 'Final check',
      caption: 'The account change and the customer message, before Confirm.',
      alt: 'Final check dialog: refund amount to the original card, the customer message, Back and Confirm buttons.',
    },
  },
  decisions: {
    title: 'Decisions',
    items: [
      { term: 'Evidence without searching', value: 'Finding, turn and source link to each other on one page.' },
      { term: 'Recovery in place', value: 'Undo stands where Submit was and returns an editable draft; the second half of a double-click is ignored there.' },
      { term: 'Consequence before Confirm', value: 'The Shift Lead reads the account change and the customer’s message before approving.' },
    ],
  },
  videoLanguage: undefined as string | undefined,
  next: 'Next case',
  contact: 'Get in touch',
};

const ru: typeof en = {
  meta: {
    title: 'Agent Ops Console',
    description: 'Проверка ИИ-агента поддержки человеком: сверка обещаний с источниками и согласование денежных действий до их выполнения.',
  },
  label: 'Agent Ops Console',
  // No «ИИ-агента» here: the hyphen either breaks the line or, unbreakable, overflows 360 px with the typograph's tail binding.
  title: 'Проверка человеком для ИИ в поддержке',
  lead: 'ИИ-агент отвечает клиентам и предлагает возвраты. Я спроектировал два места, где вмешивается человек: проверяющий сверяет обещания агента с источниками, а руководитель смены согласует денежные действия до того, как они выполнены.',
  facts: [
    { term: 'Показано', value: 'Очередь проверок, разбор запуска, согласования · от телефона до десктопа' },
    { term: 'Роли', value: 'Проверяющий и руководитель смены, у каждого своё рабочее место' },
    { term: 'Эта версия', value: 'Как спроектировал бы сейчас. Работает в браузере на синтетических данных; ничего не отправляется и не списывается.' },
  ],
  jump: 'Перейти к согласованиям',
  hero: {
    label: 'Разбор запуска',
    caption: 'Обещание, наблюдение, реплика и источник на одном экране.',
    alt: 'Разбор запуска с возвратом 450 USD: обещание агента, наблюдение «Обещание без подтверждающего источника», выделенная реплика 09:20 и открытая выдержка KB-118 в трассировке.',
  },
  evidence: {
    title: 'От очереди к источнику',
    text: 'Очередь показывает запуски в порядке получения. В строке рядом стоят наблюдение, точные слова агента и сумма под риском, поэтому проверяющий видит, где нужен вердикт, ещё до открытия запуска. Внутри запуска каждая ссылка переводит фокус к следующему доказательству.',
    queue: {
      label: 'Очередь проверок',
      caption: 'Четыре запуска в порядке получения.',
      alt: 'Очередь проверок из четырёх запусков: время, наблюдение, слова агента в кавычках, сумма под риском и клиент.',
    },
    trailLabel: 'Как проверяющий проходит одно обещание',
    trail: [
      { term: 'Обещание', value: '«Мы вернём повторное списание в течение 5 дней.»' },
      { term: 'Наблюдение', value: 'Обещание без подтверждающего источника' },
      { term: 'Реплика', value: 'Агент, 09:20, выделена в переписке' },
      { term: 'Источник', value: 'KB-118: нужна проверка списания, гарантии за пять дней нет' },
    ],
    clip: {
      label: 'От очереди к доказательству',
      caption: 'Открыть первый запуск, перейти от наблюдения к реплике, затем открыть KB-118.',
      duration: '8,4 с',
    },
  },
  decision: {
    title: 'Вердикт можно вернуть',
    text: 'Для вердикта «Есть риск» нужно обоснование. После отправки «Отменить» 8 секунд стоит на месте кнопки, а не во всплывающем уведомлении, поэтому исправление остаётся там, куда проверяющий уже смотрит.',
    pending: {
      label: 'Отправлено',
      caption: '«Отменить» на месте «Отправить», осталось 8 с.',
      alt: 'Блок вердикта после отправки «Есть риск»: обоснование отправлено с вердиктом, на месте кнопки отправки стоит «Отменить» и осталось 8 секунд.',
    },
    restored: {
      label: 'После отмены',
      caption: '«Есть риск» и обоснование вернулись, их можно править.',
      alt: 'Блок вердикта после отмены: выбран «Есть риск», поле обоснования снова редактируется, вернулась кнопка «Отправить вердикт».',
    },
    stepsLabel: 'Жизненный цикл вердикта',
    steps: [
      { term: 'Выбрать', value: '«Есть риск» с обоснованием' },
      { term: 'Отправить', value: '«Отменить» на месте кнопки на 8 с' },
      { term: 'Отменить', value: 'Вердикт и обоснование вернулись черновиком' },
      { term: 'Отправить снова', value: 'Одно решение записано, когда окно закрылось' },
    ],
    clip: {
      label: 'Вердикт, отмена, повторная отправка',
      caption: 'Запись в браузере на скорости 1×, без монтажа и звука.',
      duration: '22,0 с',
    },
  },
  approvals: {
    title: 'Согласовать до действия агента',
    text: 'Возвраты и начисления, которым нужно согласование, ждут руководителя смены, а не проверяющего. Рядом с предлагаемыми последствиями запрос показывает основание: обоснование агента, сработавшее правило, подтверждённые доказательства. Финальная проверка повторяет изменение по счёту и сообщение клиенту до подтверждения.',
    screen: {
      label: 'Согласования',
      caption: 'Очередь смены по оставшемуся времени; основание и последствия рядом.',
      alt: 'Согласование возврата: очередь смены по оставшемуся времени, запрошенная сумма, основание с обоснованием агента, правилом и подтверждёнными доказательствами, предлагаемое изменение по счёту и сообщение клиенту, действия «Отклонить с причиной» и «Проверить».',
    },
    check: {
      label: 'Финальная проверка',
      caption: 'Изменение по счёту и сообщение клиенту до подтверждения.',
      alt: 'Окно финальной проверки: сумма возврата на исходную карту, сообщение клиенту, кнопки «Назад» и «Подтвердить».',
    },
  },
  decisions: {
    title: 'Решения',
    items: [
      { term: 'Доказательства без поиска', value: 'Наблюдение, реплика и источник связаны ссылками на одной странице.' },
      { term: 'Отмена на месте', value: '«Отменить» стоит на месте «Отправить» и возвращает черновик для правки; вторая половина двойного клика там не срабатывает.' },
      { term: 'Последствие до подтверждения', value: 'Руководитель смены читает изменение по счёту и письмо клиенту до согласования.' },
    ],
  },
  videoLanguage: 'Видео на английском',
  next: 'Следующий кейс',
  contact: 'Связаться со мной',
};
