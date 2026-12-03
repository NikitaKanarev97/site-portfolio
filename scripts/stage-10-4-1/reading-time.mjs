// Reading estimate per case page from the built HTML: words in <main> (230 wpm), plus each video at 1×, plus 10 s per still.
import { readFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
const lock = JSON.parse(readFileSync('src/data/portfolio-media.json', 'utf8')).assets;
const dist = process.argv[2] ?? 'dist';
const pages = ['work/partner-portal', 'work/agent-ops', 'work/learn'];
for (const locale of ['en', 'ru']) for (const p of pages) {
  const html = await readFile(`${dist}/${locale === 'ru' ? 'ru/' : ''}${p}/index.html`, 'utf8');
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  const text = main.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
  const words = text.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
  const ids = [...new Set([...main.matchAll(/data-src="\/__portfolio-media\/(s10-[^".]+)\.mp4"/g)].map(m => m[1]))];
  const desktop = ids.filter(id => !id.endsWith('-mobile'));
  const videoS = desktop.reduce((s, id) => s + (lock[id]?.seconds ?? 0), 0);
  const stills = new Set([...main.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1].replace(/-mobile|-desktop/, ''))).size;
  const min = (words / 230 * 60 + videoS + stills * 10) / 60;
  console.log(`${locale} ${p}: ${words} words, ${desktop.length} videos ${videoS.toFixed(1)} s, ${stills} images → ${min.toFixed(1)} min`);
}
