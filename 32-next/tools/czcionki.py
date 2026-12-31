"""Przycina Barlow (strona nr 32) do polskiego i angielskiego tekstu, w dwóch grubościach: 400 i 700.
Wejście: pliki woff2 z paczki @fontsource/barlow. Wyjście: fonts/barlow-pl/ w korzeniu repozytorium.
Użycie: python3 tools/czcionki.py <folder node_modules z @fontsource>"""
import sys, os, shutil
from fontTools.ttLib import TTFont
from fontTools import subset
ZR = sys.argv[1]; CEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'fonts', 'barlow-pl')
LAC = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2192,U+2212'
POL = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C'
def zakres(s):
    w = set()
    for c in s.replace('U+', '').split(','):
        a, *b = c.split('-'); w |= set(range(int(a, 16), int(b[0] if b else a, 16) + 1))
    return w
os.makedirs(CEL, exist_ok=True)
for waga in (400, 700):
    for cz, plik, zak in (('lacina', 'latin', LAC), ('polskie', 'latin-ext', POL)):
        f = TTFont(f'{ZR}/@fontsource/barlow/files/barlow-{plik}-{waga}-normal.woff2')
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'tnum', 'case']; o.name_IDs = [1, 2, 4, 6, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=zakres(zak)); s.subset(f)
        w = f'{CEL}/barlow-{waga}-{cz}.woff2'; f.flavor = 'woff2'; f.save(w)
        print(os.path.basename(w), os.path.getsize(w), 'B, znaków', len(TTFont(w).getBestCmap()))
shutil.copy(f'{ZR}/@fontsource/barlow/LICENSE', f'{CEL}/LICENSE.txt')
