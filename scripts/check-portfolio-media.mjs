import { createHash } from 'node:crypto';
import { mkdir, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { unzipSync } from 'fflate';
import { portfolioMediaDir, portfolioMediaLock, readCandidateMedia } from './portfolio-review.mjs';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');

async function downloadPortfolioMedia() {
  const { PORTFOLIO_MEDIA_URL: endpoint, PORTFOLIO_MEDIA_TOKEN: token, VERCEL } = process.env;
  if (!endpoint && !token && VERCEL !== '1') return;
  if (!endpoint || !token) throw new Error('Set PORTFOLIO_MEDIA_URL and PORTFOLIO_MEDIA_TOKEN for the private portfolio media bundle.');

  const url = URL.parse(endpoint);
  if (url?.protocol !== 'https:' || url.username || url.password) {
    throw new Error('PORTFOLIO_MEDIA_URL must be an HTTPS bundle endpoint without embedded credentials.');
  }

  const { bundle, assets } = portfolioMediaLock;
  let bytes;
  try {
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      redirect: 'error',
      signal: AbortSignal.timeout(60000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = Buffer.alloc(bundle.bytes);
    let offset = 0;
    for await (const chunk of response.body) {
      if (offset + chunk.length > buffer.length) throw new Error('unexpected bundle size');
      buffer.set(chunk, offset);
      offset += chunk.length;
    }
    if (offset !== buffer.length) throw new Error('unexpected bundle size');
    bytes = buffer;
  } catch (error) {
    const detail = /^(HTTP \d{3}|unexpected bundle size)$/.test(error.message) ? ` (${error.message})` : '';
    throw new Error(`Could not download the private portfolio media bundle${detail}.`);
  }
  if (digest(bytes) !== bundle.sha256) throw new Error('Unexpected SHA-256 for the private portfolio media bundle.');

  const files = unzipSync(bytes);
  const originals = Object.entries(assets).map(([id, asset]) => {
    const name = id + extname(asset.member);
    const content = files[name];
    if (!content || digest(content) !== asset.sha256) throw new Error(`Missing or changed bundle original ${name}.`);
    return [name, content];
  });
  if (Object.keys(files).length !== originals.length) throw new Error('Unexpected files in the private portfolio media bundle.');

  await mkdir(portfolioMediaDir, { recursive: true });
  const staging = await mkdtemp(join(dirname(portfolioMediaDir), 'portfolio-media-'));
  try {
    for (const [name, content] of originals) await writeFile(join(staging, name), content);
    for (const [name] of originals) await rename(join(staging, name), join(portfolioMediaDir, name));
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

try {
  await downloadPortfolioMedia();
  const assets = readCandidateMedia();
  console.log(`Verified ${assets.size} Partner Portal and Agent Ops originals and the Stage 8B originals.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
