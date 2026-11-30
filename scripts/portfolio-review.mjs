import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, realpathSync, statSync } from 'node:fs';
import { extname, isAbsolute, relative, sep } from 'node:path';

const prefix = '/__portfolio-media/';
const types = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.mp4': 'video/mp4' };

/**
 * The operator supplies an asset-level allowlist with hashes outside the
 * checkout. Build and preview never read it. The dev server sends files by
 * approved ID, without a static directory mount or asset imports.
 */
export function readReviewMedia(manifestPath) {
  const assets = new Map();
  if (!manifestPath) return assets;

  const outsideCheckout = (path) => {
    if (typeof path !== 'string' || !isAbsolute(path)) throw new Error('Review paths must be absolute.');
    const resolved = realpathSync(path);
    const fromCheckout = relative(realpathSync(process.cwd()), resolved);
    if (!isAbsolute(fromCheckout) && fromCheckout !== '..' && !fromCheckout.startsWith('..' + sep)) {
      throw new Error('Keep the local media allowlist and assets outside this checkout.');
    }
    return resolved;
  };

  for (const [id, item] of Object.entries(JSON.parse(readFileSync(outsideCheckout(manifestPath), 'utf8')))) {
    if (!/^[a-z][a-z0-9-]*$/.test(id) || !Number.isSafeInteger(item?.width) || item.width < 1
      || !Number.isSafeInteger(item?.height) || item.height < 1 || !/^[a-f0-9]{64}$/.test(item.sha256)) {
      throw new Error('Invalid review media entry.');
    }
    const path = outsideCheckout(item.path);
    const ext = extname(path).toLowerCase();
    const stat = statSync(path);
    const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
    if (!types[ext] || !stat.isFile() || hash !== item.sha256) throw new Error('Review media integrity check failed for ' + id);
    assets.set(id + ext, { path, type: types[ext], size: stat.size, mtimeMs: stat.mtimeMs, id, width: item.width, height: item.height });
  }
  return assets;
}

export function reviewMediaMetadata(assets) {
  return Object.fromEntries([...assets].map(([name, a]) => [a.id, { src: prefix + name, width: a.width, height: a.height }]));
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
