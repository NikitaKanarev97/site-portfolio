import { readCandidateMedia } from './portfolio-review.mjs';

try {
  const assets = readCandidateMedia();
  console.log(`Verified ${assets.size} external assets and the Stage 8B originals.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
