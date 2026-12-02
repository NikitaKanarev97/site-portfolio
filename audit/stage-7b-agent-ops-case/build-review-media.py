"""Stage 7B · Agent Ops case — derive review media from the pinned 7A evidence.

Usage: python -I build-review-media.py <agent-ops-checkout> <private-out-dir> <stage-6.2-allowlist.json>

Every source is read from Git at the evidence commit (not the working tree) and
checked against the SHA-256 in the 7A ASSET-MANIFEST.md. Derivatives are plain
crops of authentic captures (no scaling, no retouching, no re-render), written
as lossless WebP at the capture's 2x density. Clips and posters are copied
byte-for-byte. Output stays outside the public site checkout:

  <out>/media/*.webp|png|mp4          review assets
  <out>/review-allowlist.json         Stage 6.2 allowlist + Agent Ops entries
  <out>/SOURCE-MAP.json               asset id -> source path, commit, SHA-256, crop
"""
import hashlib, json, subprocess, sys
from io import BytesIO
from pathlib import Path
from PIL import Image

EVIDENCE = 'aaa9eb6f5ba46f67c952ca08456fcdef76a64e2e'
PRODUCT = '1f18f04a479355d12124ddff6af67a2b3107a139'
ROOT = 'audit/stage-7a-final-refinement/7a-6-1-final-interaction-closure/'

# id: (source path under ROOT, crop box in CSS px or None for the whole capture)
# Crops are in CSS px; captures are 2x device pixels.
STILLS = {}
for loc in ('en', 'ru'):
    STILLS.update({
        f'agent-hero-{loc}': (f'screenshots/desktop/p3-run-detail-evidence-{loc}-1440.png', None),
        f'agent-hero-full-{loc}': (f'screenshots/desktop/p3-run-detail-evidence-{loc}-1440-full.png', None),
        # Phone: commitment → finding with source → highlighted turn, from the full-page capture.
        f'agent-hero-mobile-{loc}': (f'screenshots/mobile/p3-run-detail-evidence-{loc}-390-full.png',
                                     (0, 260, 390, 838) if loc == 'en' else (0, 260, 390, 898)),
        f'agent-queue-{loc}': (f'screenshots/desktop/p2-review-queue-expanded-{loc}-1440.png', (0, 0, 1440, 620)),
        f'agent-queue-mobile-{loc}': (f'screenshots/mobile/p2-review-queue-expanded-{loc}-390.png', None),
        f'agent-pending-{loc}': (f'screenshots/states/state-verdict-pending-{loc}-1440.png', (40, 535, 1400, 835)),
        f'agent-pending-mobile-{loc}': (f'screenshots/states/state-verdict-pending-{loc}-390.png',
                                        (0, 345, 390, 725) if loc == 'en' else (0, 318, 390, 725)),
        f'agent-restored-{loc}': (f'screenshots/states/state-draft-restored-{loc}-1440.png', (40, 535, 1400, 835)),
        f'agent-restored-mobile-{loc}': (f'screenshots/states/state-draft-restored-{loc}-390.png',
                                         (0, 345, 390, 725) if loc == 'en' else (0, 318, 390, 725)),
        f'agent-approvals-{loc}': (f'screenshots/desktop/p1-approvals-{loc}-1440.png', (0, 0, 1440, 820)),
        f'agent-approvals-mobile-{loc}': (f'screenshots/mobile/p1-approvals-{loc}-390.png', None),
        f'agent-final-check-{loc}': (f'screenshots/states/state-final-check-{loc}-1440.png', (380, 250, 1060, 650)),
        f'agent-final-check-mobile-{loc}': (f'screenshots/states/state-final-check-{loc}-390.png', (0, 225, 390, 625)),
    })
COPIES = {
    'agent-clip-evidence': 'motion/delivery/m2-queue-to-evidence-en-1440.mp4',
    'agent-clip-evidence-poster': 'motion/posters/m2-queue-to-evidence-en-1440.png',
    'agent-clip-verdict': 'motion/delivery/m3-verdict-undo-restore-en-1440.mp4',
    'agent-clip-verdict-poster': 'motion/posters/m3-verdict-undo-restore-en-1440.png',
}


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def main(checkout: str, out: str, base_allowlist: str) -> None:
    out_dir = Path(out).resolve()
    media = out_dir / 'media'
    media.mkdir(parents=True, exist_ok=True)
    manifest = (Path(checkout) / ROOT / 'ASSET-MANIFEST.md').read_text(encoding='utf-8')
    git = lambda p: subprocess.run(['git', '-C', checkout, 'show', f'{EVIDENCE}:{ROOT}{p}'],
                                   check=True, capture_output=True).stdout
    allow = json.loads(Path(base_allowlist).read_text(encoding='utf-8'))
    source_map = {'evidenceCommit': EVIDENCE, 'productCommit': PRODUCT, 'root': ROOT, 'assets': {}}

    def record(asset_id, src, data, crop, out_path, img_size):
        assert sha(data) in manifest, f'{src} is not in the 7A manifest'
        body = out_path.read_bytes()
        allow[asset_id] = {'path': str(out_path), 'width': img_size[0], 'height': img_size[1], 'sha256': sha(body)}
        source_map['assets'][asset_id] = {'source': ROOT + src, 'sourceSha256': sha(data),
                                          'cropCssPx': crop, 'output': out_path.name, 'outputSha256': sha(body)}

    for asset_id, (src, crop) in STILLS.items():
        data = git(src)
        image = Image.open(BytesIO(data))
        if crop:
            image = image.crop(tuple(v * 2 for v in crop))
        target = media / f'{asset_id}.webp'
        image.save(target, 'WEBP', lossless=True, method=6)
        record(asset_id, src, data, crop, target, image.size)

    for asset_id, src in COPIES.items():
        data = git(src)
        target = media / (asset_id + Path(src).suffix)
        target.write_bytes(data)
        size = Image.open(BytesIO(data)).size if src.endswith('.png') else (1440, 900)
        record(asset_id, src, data, None, target, size)

    (out_dir / 'review-allowlist.json').write_text(json.dumps(allow, indent=2), encoding='utf-8')
    (out_dir / 'SOURCE-MAP.json').write_text(json.dumps(source_map, indent=2), encoding='utf-8')
    print(len(source_map['assets']), 'Agent Ops assets;', len(allow), 'allowlist entries')


if __name__ == '__main__':
    main(*sys.argv[1:4])
