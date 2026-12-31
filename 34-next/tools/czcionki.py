"""Przycina czcionkę strony nr 34 do polskiego i angielskiego tekstu.
DM Sans (cała strona): grubości 400–700.
Wejście: paczka @fontsource-variable/dm-sans (licencja OFL).
Wyjście: fonts/dm-sans-pl/ w korzeniu repozytorium.
Użycie: python3 tools/czcionki.py <folder node_modules z @fontsource-variable>"""
import sys, os, shutil
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.varLib import instancer
ZR = sys.argv[1]; REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
LAC = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2192,U+2212'
POL = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C'
def zakres(s):
    w = set()
    for c in s.replace('U+', '').split(','):
        a, *b = c.split('-'); w |= set(range(int(a, 16), int(b[0] if b else a, 16) + 1))
    return w
def przytnij(wejscie, wyjscie, zak, wagi):
    f = TTFont(wejscie); osie = {a.axisTag for a in f['fvar'].axes}
    ogr = {'wght': wagi}
    if 'opsz' in osie: ogr['opsz'] = 14  # jedna wielkość optyczna: plik jest mniejszy, a różnicy nie widać
    f = instancer.instantiateVariableFont(f, ogr)
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'tnum', 'case']; o.name_IDs = [1, 2, 4, 6, 13, 14]
    s = subset.Subsetter(o); s.populate(unicodes=zakres(zak)); s.subset(f); f.flavor = 'woff2'; f.save(wyjscie)
    print(os.path.relpath(wyjscie, REPO), os.path.getsize(wyjscie), 'B, znaków', len(TTFont(wyjscie).getBestCmap()))
P = f'{ZR}/@fontsource-variable/dm-sans'
cel = os.path.join(REPO, 'fonts', 'dm-sans-pl'); os.makedirs(cel, exist_ok=True)
przytnij(f'{P}/files/dm-sans-latin-wght-normal.woff2', f'{cel}/dm-sans-lacina.woff2', LAC, (400, 700))
przytnij(f'{P}/files/dm-sans-latin-ext-wght-normal.woff2', f'{cel}/dm-sans-polskie.woff2', POL, (400, 700))
shutil.copy(f'{P}/LICENSE', f'{cel}/LICENSE.txt')
