#!/usr/bin/env python3
"""Miniatury do galerii na podstronach ładunków: img/<nr>-240.webp z największego wariantu WebP.
Uruchom po dodaniu zdjęcia do lib/uslugi-pl.ts: python3 tools/miniatury.py"""
import re
from pathlib import Path
from PIL import Image

KORZEN = Path(__file__).resolve().parents[1]
IMG = KORZEN.parent / 'img'
numery = sorted(set(re.findall(r"plik: '(\d+)'", (KORZEN / 'lib/uslugi-pl.ts').read_text(encoding='utf-8'))), key=int)
razem = 0
for nr in numery:
    zrodlo = max(IMG.glob(f'{nr}-*.webp'), key=lambda p: int(p.stem.split('-')[1]))
    im = Image.open(zrodlo).convert('RGB')
    im.thumbnail((240, 400), Image.LANCZOS)
    cel = IMG / f'{nr}-240.webp'
    im.save(cel, 'WEBP', quality=74, method=6)
    razem += cel.stat().st_size
print(f'{len(numery)} miniatur, razem {razem / 1024:.0f} KB')
