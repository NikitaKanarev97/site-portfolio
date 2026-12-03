import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { extname, resolve, sep } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4',
};

// Inject faults at the HTTP layer because WebKit's media requests can bypass page.route().
export async function serveBuild(directory) {
  const root = resolve(directory);
  const requests = [];
  let fault;
  const server = createServer(async (req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://localhost');
      const path = resolve(root, '.' + decodeURIComponent(pathname), pathname.endsWith('/') ? 'index.html' : '');
      const file = path.startsWith(root + sep) && await stat(path).catch(() => null);
      const isVideo = extname(path) === '.mp4';
      const entry = isVideo ? { pathname, range: req.headers.range } : null;
      if (entry) requests.push(entry);
      const injected = pathname === fault?.asset && await fault.response;
      if (res.destroyed) return;
      if (injected || !file?.isFile()) {
        if (entry) entry.status = 404;
        res.writeHead(404, { 'cache-control': 'no-store' }).end();
        return;
      }

      const headers = { 'content-type': types[extname(path)] ?? 'application/octet-stream' };
      if (isVideo) {
        headers['accept-ranges'] = 'bytes';
        headers['cache-control'] = 'no-store';
      }
      const range = isVideo && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
      const start = range ? Number(range[1]) : 0;
      const end = range && range[2] ? Math.min(Number(range[2]), file.size - 1) : file.size - 1;
      if (start > end) {
        if (entry) entry.status = 416;
        res.writeHead(416, { 'content-range': `bytes */${file.size}` }).end();
        return;
      }
      const status = range ? 206 : 200;
      if (range) headers['content-range'] = `bytes ${start}-${end}/${file.size}`;
      headers['content-length'] = end - start + 1;
      if (entry) entry.status = status;
      res.writeHead(status, headers);
      if (req.method === 'HEAD') res.end();
      else createReadStream(path, { start, end }).on('error', () => res.destroy()).pipe(res);
    } catch (error) {
      res.destroy(error);
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    requests,
    setFault(asset, missing) {
      fault = { asset, response: Promise.resolve(missing) };
    },
    hold(asset, missing) {
      const { promise, resolve } = Promise.withResolvers();
      fault = { asset, response: promise };
      return () => resolve(missing);
    },
    async close() {
      server.closeAllConnections();
      await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    },
  };
}
