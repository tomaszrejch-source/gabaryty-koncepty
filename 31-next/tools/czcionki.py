"""Przycina czcionki strony 31 do polskiego i angielskiego tekstu i do używanych grubości.
Wejście: pliki woff2 z paczek @fontsource-variable. Wyjście: fonts/<nazwa>/ w korzeniu repozytorium.
Użycie: python3 tools/czcionki.py <folder node_modules z @fontsource-variable>"""
import sys, os, shutil
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
ZR = sys.argv[1]; CEL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'fonts')
LAC = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2192,U+2212'
POL = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C'
def zakres(s):
    w = set()
    for c in s.replace('U+', '').split(','):
        a, *b = c.split('-'); w |= set(range(int(a, 16), int(b[0] if b else a, 16) + 1))
    return w
for nazwa, rodzina, waga in (('gabarito', 'Gabarito', (500, 800)), ('figtree', 'Figtree', (400, 700))):
    kat = os.path.join(CEL, nazwa + '-pl'); os.makedirs(kat, exist_ok=True); css = [f'/* {rodzina}: podzbiór do polskiego i angielskiego tekstu, grubości {waga[0]}-{waga[1]}. Źródło: @fontsource-variable, licencja OFL (LICENSE.txt). */']
    for cz, plik, zak in (('lacina', 'latin', LAC), ('polskie', 'latin-ext', POL)):
        f = TTFont(f'{ZR}/@fontsource-variable/{nazwa}/files/{nazwa}-{plik}-wght-normal.woff2')
        o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'tnum', 'case']; o.name_IDs = [1, 2, 4, 6, 13, 14]
        s = subset.Subsetter(o); s.populate(unicodes=zakres(zak)); s.subset(f)
        f = instancer.instantiateVariableFont(f, {'wght': waga})  # po przycięciu znaków
        w = f'{kat}/{nazwa}-{cz}.woff2'; f.flavor = 'woff2'; f.save(w)
        css.append(f"@font-face {{\n  font-family: '{rodzina}';\n  font-style: normal;\n  font-display: swap;\n  font-weight: {waga[0]} {waga[1]};\n  src: url(./{nazwa}-{cz}.woff2) format('woff2');\n  unicode-range: {zak};\n}}")
        print(w.split('fonts/')[-1], os.path.getsize(w), 'B, znaków', len(TTFont(w).getBestCmap()))
    open(f'{kat}/fonts.css', 'w', encoding='utf-8').write('\n\n'.join(css) + '\n'); shutil.copy(f'{ZR}/@fontsource-variable/{nazwa}/LICENSE', f'{kat}/LICENSE.txt')
