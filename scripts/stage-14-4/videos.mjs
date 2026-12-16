// Stage 14.4: every MP4 the site serves, frame by frame. Full decode (any decoder error fails the clip),
// stream facts, frozen spans longer than 3 s, black frames, and a contact sheet of 24 evenly spaced frames
// for a human look. Usage: node scripts/stage-14-4/videos.mjs <dist> <outdir>
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [dist = 'dist', out = 'D:/Claude-private/Stage-14-4-qa/videos'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const files = [];
(function walk(dir) { for (const f of readdirSync(dir)) { const p = path.join(dir, f); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith('.mp4')) files.push(p); } })(dist);

const run = (cmd, args) => { try { return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 << 20 }); } catch (e) { return (e.stdout ?? '') + (e.stderr ?? ''); } };
const report = [];
for (const file of files) {
  const rel = path.relative(dist, file).replaceAll('\\', '/');
  const probe = JSON.parse(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-count_frames', '-show_entries', 'stream=codec_name,profile,pix_fmt,width,height,r_frame_rate,nb_read_frames:format=duration,size', '-of', 'json', file]));
  const s = probe.streams[0], f = probe.format;
  const audio = run('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=codec_name', '-of', 'csv=p=0', file]).trim();
  const decode = run('ffmpeg', ['-v', 'error', '-i', file, '-f', 'null', '-']).trim();
  const filt = run('ffmpeg', ['-hide_banner', '-i', file, '-vf', 'freezedetect=n=0.001:d=3,blackdetect=d=0.1:pix_th=0.05', '-an', '-f', 'null', '-']);
  const freezes = [...filt.matchAll(/freeze_duration: ([\d.]+)/g)].map(m => Number(m[1]));
  const blacks = [...filt.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map(m => `${m[1]}–${m[2]}`);
  const duration = Number(f.duration);
  const frames = Number(s.nb_read_frames);
  const sheet = path.join(out, rel.replaceAll('/', '__').replace('.mp4', '.jpg'));
  const step = Math.max(1, Math.floor(frames / 24));
  run('ffmpeg', ['-v', 'error', '-y', '-i', file, '-vf', `select='not(mod(n\\,${step}))',scale=480:-2,tile=6x4:padding=4`, '-frames:v', '1', '-q:v', '4', sheet]);
  const entry = { file: rel, codec: `${s.codec_name} ${s.profile} ${s.pix_fmt}`, size: `${s.width}×${s.height}`, fps: s.r_frame_rate, duration: Number(duration.toFixed(2)), frames, bytes: Number(f.size), audio: audio || 'none', decodeErrors: decode ? decode.split('\n').length : 0, longestFreeze: freezes.length ? Math.max(...freezes) : 0, blacks };
  report.push(entry);
  console.log(`${rel}: ${entry.size} ${entry.fps} ${entry.duration}s ${frames}f ${entry.codec}, audio ${entry.audio}, decode errors ${entry.decodeErrors}, longest freeze ${entry.longestFreeze}s, black ${blacks.join(',') || '-'}`);
}
writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
