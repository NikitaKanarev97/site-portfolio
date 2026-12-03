import { defineMiddleware } from 'astro:middleware';

/**
 * Типограф: короткие служебные слова привязываются к следующему слову
 * неразрывным пробелом, тире — к предыдущему.
 *
 * Висячий предлог в русском наборе — ошибка, а не вкус; в английском
 * заголовке висящий артикль «a» читается так же. Через копирайт это не
 * закрыть: строка рвётся по-разному на 1440, 1024 и 390, и одна фраза
 * висит на одной ширине и стоит ровно на другой (замер 06.10.2026 —
 * больше сотни мест по EN+RU).
 *
 * Работает только по текстовым узлам готового HTML: теги, атрибуты,
 * <script>, <style>, <textarea>, <pre>, <code> и <svg> не трогаются.
 * Статическая сборка исполняет middleware при пререндере, поэтому в
 * dist/ уходит уже обработанный текст, а в браузер — ни строки JS.
 */

// Stage 10 (H04): «я» and «же» joined the list — the owner saw them hanging at line ends.
const RU = 'в|во|и|а|к|ко|с|со|у|о|об|на|не|ни|по|из|за|от|до|но|для|при|без|под|над|что|как|или|это|я|же';
const EN = 'a|an|the|I|of|to|in|on|at|by';
const SHORT = new RegExp(`(^|[\\s(«“"—])(${RU}|${EN})[ ](?=\\S)`, 'gi');
const DASH = /[ ](—|–)(?=\s)/g;

// Короткая фраза от четырёх слов — заголовок, лид, подпись: последнее слово
// не остаётся в строке одно. Длинные абзацы сюда не попадают, их держит
// text-wrap: pretty роли; узкая колонка в три строки — нет, balance там
// бессилен. Склеенный хвост не длиннее TAIL_MAX знаков: «a stable document»
// одним куском в узкой колонке выталкивал одним уже первое слово.
const LAST = /((?:[^\s]+ )*[^\s]+)[ ]([^\s]{1,12})(\s*)$/;
const PHRASE_MAX = 70;
const PHRASE_MIN_WORDS = 4;
const TAIL_MAX = 14;
const NBSP = String.fromCharCode(0xa0);
// Stage 10 (H04): article and document codes (KX-7608NXI-K2, KB-118) never break at their hyphens.
// U+2060 WORD JOINER is default-ignorable, so it needs no glyph (Onest has no U+2011).
const CODE_HYPHEN = /([A-Z]{2,}[A-Z0-9]*)-(?=[A-Z0-9])/g;
const JOIN = String.fromCharCode(0x2060);

function typeset(text: string): string {
  // Два прохода: «в и с» подряд — второе слово открывается только
  // после того, как первое уже привязано.
  let out = text.replace(SHORT, `$1$2${NBSP}`).replace(SHORT, `$1$2${NBSP}`).replace(DASH, `${NBSP}$1`)
    .replace(CODE_HYPHEN, `$1-${JOIN}`).replace(CODE_HYPHEN, `$1-${JOIN}`);
  const trimmed = out.trim();
  const words = trimmed.split(/\s+/).length;
  if (trimmed.length <= PHRASE_MAX && words >= PHRASE_MIN_WORDS) {
    // before — предпоследний кусок вместе со словами, уже привязанными к нему.
    // Предел длины хвоста — только для четырёх слов: в длинной фразе
    // остальным словам есть где встать.
    // Stage 10 (H04): the glued tail is the last word plus the chunk already bound before it
    // («с возможностью»). Longer than TAIL_MAX it cannot fit a narrow heading column, and the
    // browser then breaks inside a word («отмен/ы») — so a long tail is never glued.
    out = out.replace(LAST, (all, before: string, last: string, tail: string) => {
      const chunk = before.slice(before.lastIndexOf(' ') + 1);
      const limit = words > PHRASE_MIN_WORDS ? TAIL_MAX + 4 : TAIL_MAX;
      return chunk.length + 1 + last.length <= limit ? `${before}${NBSP}${last}${tail}` : all;
    });
  }
  return out;
}

function processHtml(html: string): string {
  const out: string[] = [];
  const re = /<(script|style|textarea|pre|code|svg)\b[\s\S]*?<\/\1>|<h1\b[^>]*\bdata-verbatim\b[^>]*>[^<]*<\/h1>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const chunk = m[0];
    if (chunk[0] === '<') out.push(chunk);
    else out.push(typeset(chunk));
  }
  return out.join('');
}

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  const type = response.headers.get('content-type') ?? '';
  if (!type.includes('text/html')) return response;
  const html = await response.text();
  return new Response(processHtml(html), {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
});
