import { createHash } from 'node:crypto';
import { createReadStream, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const prefix = '/__portfolio-media/';
const types = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };

const lock = JSON.parse(readFileSync(new URL('../src/data/portfolio-media.json', import.meta.url), 'utf8'));
const learn = JSON.parse(readFileSync(new URL('../audit/stage-8b-learn-case-closure/MEDIA-MANIFEST.json', import.meta.url), 'utf8'));
export const portfolioMediaLock = lock;
export const portfolioMediaDir = '.tmp/portfolio-media';

function verifiedFile(path, sha256) {
  const stat = statSync(path, { throwIfNoEntry: false });
  if (!stat?.isFile() || createHash('sha256').update(readFileSync(path)).digest('hex') !== sha256) {
    throw new Error(`Missing or changed portfolio original ${path}. See audit/stage-9-1-release-readiness/RELEASE-CHECKLIST.md for build inputs.`);
  }
  return stat;
}

// Stage 10 (B02): historical DSSL frames are not cleared for publication. They are read only for a local
// owner-review build (STAGE10_OWNER_REVIEW=1) from a gitignored list; the public build never sees them.
function ownerReviewMedia() {
  if (process.env.STAGE10_OWNER_REVIEW !== '1') return [];
  const list = JSON.parse(readFileSync(new URL('../.tmp/owner-review-media.json', import.meta.url), 'utf8'));
  return Object.entries(list).map(([id, asset]) => {
    const name = id + extname(asset.path);
    const { size, mtimeMs } = verifiedFile(asset.path, asset.sha256);
    return [name, { path: asset.path, sha256: asset.sha256, type: types[extname(asset.path)], size, mtimeMs, id, width: asset.width, height: asset.height, ownerReview: true }];
  });
}

export function readCandidateMedia() {
  for (const asset of learn.assets) verifiedFile(asset.destinationPath, asset.sha256);
  const owner = ownerReviewMedia();
  return new Map([...owner, ...Object.entries(lock.assets).map(([id, asset]) => {
    const ext = extname(asset.member);
    const name = id + ext;
    const path = `${portfolioMediaDir}/${name}`;
    const { size, mtimeMs } = verifiedFile(path, asset.sha256);
    return [name, { path, sha256: asset.sha256, type: types[ext], size, mtimeMs, id, width: asset.width, height: asset.height, seconds: asset.seconds }];
  })]);
}

export function writeCandidateMedia(assets, dir) {
  const target = new URL(`.${prefix}`, dir);
  mkdirSync(target, { recursive: true });
  for (const [name, asset] of assets) {
    const bytes = readFileSync(asset.path);
    if (createHash('sha256').update(bytes).digest('hex') !== asset.sha256) {
      throw new Error(`Portfolio original changed during build: ${asset.path}`);
    }
    writeFileSync(new URL(name, target), bytes);
  }
}

export function reviewMediaMetadata(assets) {
  return Object.fromEntries([...assets].map(([name, a]) => [a.id, { src: prefix + name, width: a.width, height: a.height, ...(a.seconds ? { seconds: a.seconds } : {}), ...(a.ownerReview ? { ownerReview: true } : {}) }]));
}

export function serveReviewMedia(assets) {
  return {
    name: 'portfolio-loopback-media',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const loopback = req.socket.localAddress === '127.0.0.1' && req.socket.remoteAddress === '127.0.0.1'
          && /^127\.0\.0\.1(?::\d+)?$/.test(req.headers.host ?? '');
        if (!loopback) {
          res.writeHead(404).end();
          return;
        }

        const url = req.url?.split('?')[0];
        if (!url?.startsWith(prefix)) return next();
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        const asset = assets.get(url.slice(prefix.length));
        if (!['GET', 'HEAD'].includes(req.method) || !asset) {
          res.writeHead(404).end();
          return;
        }

        const stat = statSync(asset.path, { throwIfNoEntry: false });
        if (!stat?.isFile() || stat.size !== asset.size || stat.mtimeMs !== asset.mtimeMs) {
          res.writeHead(404).end();
          return;
        }

        const size = asset.size;
        let start = 0;
        let end = size - 1;
        const range = req.headers.range;
        if (range) {
          const match = /^bytes=(\d*)-(\d*)$/.exec(range);
          if (match && (match[1] || match[2])) {
            if (match[1]) {
              start = Number(match[1]);
              if (match[2]) end = Math.min(end, Number(match[2]));
            } else {
              start = Math.max(size - Number(match[2]), 0);
            }
          }
          if (!match || (!match[1] && !match[2]) || start > end) {
            res.writeHead(416, { 'Content-Range': 'bytes */' + size }).end();
            return;
          }
          res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
        }
        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Content-Type', asset.type);
        res.setHeader('Content-Length', end - start + 1);
        res.writeHead(range ? 206 : 200);
        if (req.method === 'HEAD') return res.end();
        const stream = createReadStream(asset.path, { start, end });
        stream.on('error', () => res.destroy());
        res.on('close', () => stream.destroy());
        stream.pipe(res);
      });
    },
  };
}
