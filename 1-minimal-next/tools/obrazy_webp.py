"""Zdjęcia strony: warianty WebP w kilku szerokościach.

Źródła (oryginalne JPG) leżą w img-zrodla/. Skrypt zapisuje warianty do img/
w postaci NR-SZEROKOSC.webp i tworzy lib/obrazy.ts, z którego strona bierze
wymiary oryginału oraz listę szerokości. Uruchom z korzenia repozytorium:

    python3 1-minimal-next/tools/obrazy_webp.py
"""
import glob
import os

from PIL import Image, ImageOps

KORZEN = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
ZRODLA = os.path.join(KORZEN, 'img-zrodla')
CEL = os.path.join(KORZEN, 'img')
PLIK_TS = os.path.join(KORZEN, '1-minimal-next', 'lib', 'obrazy.ts')

SZEROKOSCI = [480, 960]  # plus największy wariant: oryginał, najwyżej MAX px
MAX = 1600
JAKOSC = 66
FILTR = getattr(Image, 'Resampling', Image).LANCZOS

os.makedirs(CEL, exist_ok=True)
wpisy = []
for sciezka in glob.glob(os.path.join(ZRODLA, '*.jpg')):
    nazwa = os.path.splitext(os.path.basename(sciezka))[0]
    im = ImageOps.exif_transpose(Image.open(sciezka)).convert('RGB')
    w0, h0 = im.size
    najwiekszy = min(MAX, w0)
    warianty = sorted({s for s in SZEROKOSCI if s < najwiekszy} | {najwiekszy})
    for s in warianty:
        kopia = im if s == w0 else im.resize((s, round(h0 * s / w0)), FILTR)
        kopia.save(os.path.join(CEL, f'{nazwa}-{s}.webp'), 'WEBP', quality=JAKOSC, method=6)
    wpisy.append((nazwa, w0, h0, warianty))

wpisy.sort(key=lambda x: int(x[0]))
with open(PLIK_TS, 'w', encoding='utf-8') as f:
    f.write('// Wygenerowane przez 1-minimal-next/tools/obrazy_webp.py. Nie edytować ręcznie.\n')
    f.write('// Dla każdego zdjęcia z img/: wymiary oryginału i szerokości wariantów WebP.\n')
    f.write('export const OBRAZY: Record<string, { w: number; h: number; warianty: number[] }> = {\n')
    for nazwa, w0, h0, warianty in wpisy:
        lista = ', '.join(str(s) for s in warianty)
        f.write(f"  '{nazwa}': {{ w: {w0}, h: {h0}, warianty: [{lista}] }},\n")
    f.write('};\n')

print(f'zdjęć: {len(wpisy)}, plików WebP: {sum(len(w[3]) for w in wpisy)}')
