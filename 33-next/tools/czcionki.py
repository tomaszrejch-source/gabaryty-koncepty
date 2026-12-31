"""Przycina czcionki strony nr 33 do polskiego i angielskiego tekstu.
Oswald (nagłówki, menu, etykiety): grubości 400–600. Schibsted Grotesk (tekst): grubości 400–700.
Wejście: paczka @fontsource-variable/oswald i pliki z fonts/schibsted-grotesk w repozytorium.
Wyjście: fonts/oswald-pl/ i fonts/schibsted-pl/ w korzeniu repozytorium.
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
    f = TTFont(wejscie); f = instancer.instantiateVariableFont(f, {'wght': wagi})
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'tnum', 'case']; o.name_IDs = [1, 2, 4, 6, 13, 14]
    s = subset.Subsetter(o); s.populate(unicodes=zakres(zak)); s.subset(f); f.flavor = 'woff2'; f.save(wyjscie)
    print(os.path.relpath(wyjscie, REPO), os.path.getsize(wyjscie), 'B, znaków', len(TTFont(wyjscie).getBestCmap()))
for nazwa, folder, zrodla, wagi, licencja in (
    ('oswald', 'oswald-pl', (f'{ZR}/@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2', f'{ZR}/@fontsource-variable/oswald/files/oswald-latin-ext-wght-normal.woff2'), (400, 600), f'{ZR}/@fontsource-variable/oswald/LICENSE'),
    ('schibsted', 'schibsted-pl', (f'{REPO}/fonts/schibsted-grotesk/schibsted-grotesk-latin-wght-normal.woff2', f'{REPO}/fonts/schibsted-grotesk/schibsted-grotesk-latin-ext-wght-normal.woff2'), (400, 700), f'{REPO}/fonts/schibsted-grotesk/LICENSE.txt'),
):
    cel = os.path.join(REPO, 'fonts', folder); os.makedirs(cel, exist_ok=True)
    przytnij(zrodla[0], f'{cel}/{nazwa}-lacina.woff2', LAC, wagi); przytnij(zrodla[1], f'{cel}/{nazwa}-polskie.woff2', POL, wagi)
    shutil.copy(licencja, f'{cel}/LICENSE.txt')
