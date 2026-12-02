from pathlib import Path
from hashlib import file_digest, sha256
from argparse import ArgumentParser
import json
from zipfile import ZipFile, ZipInfo


ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'src/data/portfolio-media.json'
MEDIA_DIR = ROOT / '.tmp/portfolio-media'


def stage_archive(archive_path, expected, assets):
    with archive_path.open('rb') as source:
        if file_digest(source, 'sha256').hexdigest() != expected:
            raise ValueError(f'Unexpected SHA-256 for {archive_path.name}. Use the original handoff ZIP.')
        source.seek(0)
        with ZipFile(source) as archive:
            for asset_id, asset in assets:
                data = archive.read(asset['member'])
                if sha256(data).hexdigest() != asset['sha256']:
                    raise ValueError(f'Unexpected SHA-256 for {asset["member"]}')
                name = asset_id + Path(asset['member']).suffix
                target = MEDIA_DIR / name
                pending = target.with_suffix(target.suffix + '.part')
                pending.write_bytes(data)
                pending.replace(target)


def main():
    manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
    parser = ArgumentParser(description='Prepare verified originals from the two closed review archives.')
    for key, archive in manifest['archives'].items():
        parser.add_argument('--' + key, type=Path, required=True, help=archive['name'])
    parser.add_argument('--bundle', type=Path, help='Also write a deterministic ZIP of only the 74 build inputs.')
    args = parser.parse_args()
    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    for key, archive in manifest['archives'].items():
        assets = [(asset_id, asset) for asset_id, asset in manifest['assets'].items() if asset['archive'] == key]
        stage_archive(getattr(args, key), archive['sha256'], assets)
        print(f'{archive["name"]}: {len(assets)} verified files')
    if args.bundle:
        with ZipFile(args.bundle, 'x') as bundle:
            for asset_id, asset in sorted(manifest['assets'].items()):
                name = asset_id + Path(asset['member']).suffix
                bundle.writestr(ZipInfo(name), (MEDIA_DIR / name).read_bytes())
        with args.bundle.open('rb') as source:
            print(f'Build bundle SHA-256: {file_digest(source, "sha256").hexdigest()}')


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError, KeyError) as error:
        raise SystemExit(f'Portfolio media setup failed: {error}') from None
