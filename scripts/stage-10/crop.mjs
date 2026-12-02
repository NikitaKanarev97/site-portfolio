// Stage 10: cut a region from a screenshot for close review.
// Usage: node scripts/stage-10/crop.mjs <in.png> <out.png> <top> <height> [left=0] [width=full] [scale=1]
import sharp from 'sharp';
const [input, output, top, height, left = '0', width, scale = '1'] = process.argv.slice(2);
const meta = await sharp(input).metadata();
const w = width ? Number(width) : meta.width - Number(left);
const h = Math.min(Number(height), meta.height - Number(top));
let img = sharp(input).extract({ left: Number(left), top: Number(top), width: w, height: h });
if (scale !== '1') img = img.resize(Math.round(w * Number(scale)));
await img.toFile(output);
console.log(output, w, h);
