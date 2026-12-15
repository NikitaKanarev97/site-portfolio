"""Stage 14.3 (B9, CV07): single-file fonts for the Russian CV.

The site ships Manrope and JetBrains Mono as variable woff2 subsets (latin, cyrillic). When the Russian CV used
both subsets through unicode-range, Chrome embedded two fonts and every Latin glyph inside Russian text (the full
stop, comma, hyphen, digits) came from another font than the word before it. Some PDF text extractors (pypdf,
and ATS parsers built on it) then insert a space at each font switch: "дизайнер .", "B2B- сценарии".

fontTools cannot merge variable fonts, so this script makes a static instance of each weight the CV uses, merges
the latin and cyrillic instances of that weight into one font and writes cv/fonts/<family>-<weight>.woff2.
build-ru.mjs embeds only these files. Run: python cv/fonts-ru.py
"""
from io import BytesIO
from pathlib import Path

from fontTools.merge import Merger
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'cv' / 'fonts'
# The computed weights of the Russian CV (every text element, Chromium).
NAMES = {'manrope': 'Manrope', 'jetbrains-mono': 'JetBrains Mono'}
WEIGHTS = {
    'manrope': [400, 450, 680, 700, 720, 760, 800],
    'jetbrains-mono': [400, 700],
}


def instance(family, subset, weight, tmp):
    font = TTFont(ROOT / 'public' / 'fonts' / f'{family}-{subset}-wght-normal.woff2')
    static = instantiateVariableFont(font, {'wght': weight}, updateFontNames=False)
    static.flavor = None
    path = tmp / f'{family}-{subset}-{weight}.ttf'
    static.save(path)
    return path


def main():
    import tempfile
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as name:
        tmp = Path(name)
        for family, weights in WEIGHTS.items():
            for weight in weights:
                merged = Merger().merge([instance(family, s, weight, tmp) for s in ('latin', 'cyrillic')])
                # Name the instance by its weight, so the PDF does not list every face as the default instance.
                display = NAMES[family]
                for record in merged['name'].names:
                    if record.nameID in (4, 6):
                        record.string = f"{display.replace(' ', '')}-{weight}" if record.nameID == 6 else f"{display} {weight}"
                merged.flavor = 'woff2'
                target = OUT / f'{family}-{weight}.woff2'
                merged.save(target)
                print(target.relative_to(ROOT), target.stat().st_size, len(merged.getBestCmap()))


if __name__ == '__main__':
    main()
