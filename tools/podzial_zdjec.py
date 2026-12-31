"""Podział zdjęć między strony próbne: każda strona ma własny zestaw i żadne zdjęcie się nie powtarza.

Uruchom z korzenia repozytorium:

    python3 tools/podzial_zdjec.py           # wpisuje listy zdjęć do podstron ładunków stron 31–34 i sprawdza całość
    python3 tools/podzial_zdjec.py --sprawdz # tylko sprawdza (kod wyjścia 1, gdy coś się nie zgadza)

KATALOG: opis każdego zdjęcia po polsku i po angielsku (tekst alternatywny).
PODZIAL: które zdjęcia ma która strona. Pierwsze zdjęcie rodzaju ładunku jest główne (kafel i góra podstrony).
Strona 30 ma inny układ podstron (kafel, tło, zdjęcie w treści), więc jej pliki zmienia się ręcznie; skrypt tylko sprawdza.
"""
import glob
import os
import re
import sys

KORZEN = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

# nr: (opis po polsku, opis po angielsku)
KATALOG = {
    1: ('Duży ładunek pod folią i siatką na niskiej naczepie za czarną ciężarówką', 'Large load under film and netting on a low trailer behind a black truck'),
    3: ('Nasada łopaty wiatraka na czerwonej naczepie, widok z bliska', 'Root of a wind turbine blade on a red trailer, seen up close'),
    4: ('Parowóz na niskiej naczepie za zielono-niebieską ciężarówką', 'Steam locomotive on a low trailer behind a green and blue truck'),
    5: ('Dwie wywrotki kopalniane jadą jedna za drugą', 'Two mining trucks moving one behind the other'),
    6: ('Szary zbiornik za biało-granatową ciężarówką na mokrej ulicy', 'Grey tank behind a white and navy truck on a wet street'),
    7: ('Niebieski tramwaj na naczepie za zieloną ciężarówką', 'Blue tram on a trailer behind a green truck'),
    8: ('Dwa długie zbiorniki na dwóch zestawach', 'Two long tanks on two sets'),
    9: ('Czerwona ciężarówka z długim, niskim zestawem przy trawniku', 'Red truck with a long low set beside a lawn'),
    10: ('Wielka drewniana skrzynia za białą ciężarówką', 'Huge wooden crate behind a white truck'),
    11: ('Żółto-niebieska ciężarówka skręca z ciężką maszyną na wieloosiowej naczepie', 'Yellow and blue truck turning with a heavy machine on a multi-axle trailer'),
    12: ('Szerokie płyty na rozsuwanej naczepie za czarno-czerwoną ciężarówką', 'Wide panels on an extendable trailer behind a black and red truck'),
    13: ('Łopata wiatraka na czerwonym zestawie zimą', 'Wind turbine blade on a red set in winter'),
    14: ('Długa łopata wiatraka przejeżdża między kamiennymi domami', 'Long turbine blade passing between stone houses'),
    15: ('Transformator na wieloosiowej naczepie', 'Transformer on a multi-axle trailer'),
    16: ('Zielony zbiornik w żółtej ramie na czerwonej naczepie', 'Green tank in a yellow frame on a red trailer'),
    17: ('Ciężka maszyna budowlana na wieloosiowej naczepie za białą ciężarówką', 'Heavy construction machine on a multi-axle trailer behind a white truck'),
    19: ('Łopata uniesiona na specjalnym stelażu obok budynku', 'Blade raised on a special frame next to a building'),
    20: ('Dwa białe zbiorniki i samochód pilota na poboczu', 'Two white tanks and an escort van at the roadside'),
    21: ('Dwa niebieskie ciągniki na naczepie za białą ciężarówką', 'Two blue tractors on a trailer behind a white truck'),
    22: ('Biały segment wieży na wieloosiowej naczepie', 'White tower section on a multi-axle trailer'),
    23: ('Segment wieży wiatraka jedzie wąską drogą między polami', 'Wind turbine tower section on a narrow road between fields'),
    24: ('Część wiatraka w niebieskiej osłonie na wieloosiowej naczepie, jesienią', 'Wind turbine part in a blue cover on a multi-axle trailer in autumn'),
    26: ('Szary dom za niebieską ciężarówką na autostradzie, obok samochód pilota', 'Grey house behind a blue truck on a motorway, with an escort van alongside'),
    27: ('Czarna stalowa maszyna na niskiej naczepie za białą ciężarówką', 'Black steel machine on a low trailer behind a white truck'),
    28: ('Kolumna zestawów z gondolą i segmentami wieży', 'Column of sets with a nacelle and tower sections'),
    29: ('Maszyna na gąsienicach za czerwoną ciężarówką na drodze szybkiego ruchu, widok z góry', 'Tracked machine behind a red truck on a motorway, seen from above'),
    30: ('Kratownice żurawia na żółtej naczepie, widok od tyłu', 'Crane lattice sections on a yellow trailer, seen from behind'),
    31: ('Czerwone części żurawia i koła na żółtej naczepie', 'Red crane sections and wheels on a yellow trailer'),
    32: ('Żółta ładowarka kołowa na czerwonej niskiej naczepie', 'Yellow wheel loader on a red low trailer'),
    33: ('Łódź na długim zestawie na drodze szybkiego ruchu, widok z góry', 'Boat on a long set on a motorway, seen from above'),
    34: ('Szara maszyna przemysłowa na czerwonej naczepie za białą ciężarówką', 'Grey industrial unit on a red trailer behind a white truck'),
    35: ('Wielki stalowy zbiornik na niskiej naczepie nocą, obok pracownik w kamizelce', 'A huge steel tank on a low trailer at night, a worker in a hi-vis vest beside it'),
    36: ('Zielone wagony kolejowe na niskich naczepach o zachodzie słońca', 'Green railway wagons on low trailers at sunset'),
    37: ('Zielony ciągnik gąsienicowy na naczepie za szarą ciężarówką, wieczorem', 'Green tracked tractor on a trailer behind a grey truck in the evening'),
    38: ('Stalowy dźwigar na czerwonej naczepie, widok od tyłu', 'Steel girder on a red trailer, seen from behind'),
    39: ('Niebieski zbiornik w czerwonej ramie na naczepie w porcie', 'Blue tank in a red frame on a trailer in a port'),
    40: ('Duża zielona maszyna do zbiorów na niskiej naczepie', 'Large green harvester on a low trailer'),
    41: ('Szare moduły na naczepie za srebrną ciężarówką w porcie, po deszczu', 'Grey modules on a trailer behind a silver truck in a port after rain'),
    42: ('Biały dom na niskiej naczepie skręca na rondzie o zachodzie słońca', 'White house on a low trailer turning at a roundabout at sunset'),
    43: ('Żółty samochód pilota prowadzi zestaw ze zbiornikiem o zachodzie słońca', 'Yellow escort van leading a set with a tank at sunset'),
    44: ('Samochód pilota jedzie za zestawem ze zbiornikiem na łuku drogi', 'Escort van following a set with a tank on a bend in the road'),
    45: ('Silos ze stalową konstrukcją na czerwonej naczepie', 'Silo with its steel frame on a red trailer'),
    46: ('Żółta koparka gąsienicowa na wieloosiowej naczepie, widok z boku', 'Yellow tracked excavator on a multi-axle trailer, seen from the side'),
    47: ('Zielony ciągnik na niebieskiej naczepie w czasie jazdy', 'Green tractor on a blue trailer on the move'),
    48: ('Żółty opryskiwacz na czerwonej naczepie', 'Yellow sprayer on a red trailer'),
    49: ('Pomarańczowa maszyna rolnicza na czerwonej naczepie', 'Orange farm machine on a red trailer'),
    50: ('Zielony ciągnik na niskiej naczepie o zachodzie słońca', 'Green tractor on a low trailer at sunset'),
    51: ('Żółta koparka na niskiej naczepie za zieloną ciężarówką', 'Yellow excavator on a low trailer behind a green truck'),
    52: ('Zielona sieczkarnia na naczepie na drodze szybkiego ruchu, widok z góry', 'Green forage harvester on a trailer on a motorway, seen from above'),
    55: ('Jacht żaglowy na czerwonej wieloosiowej naczepie', 'Sailing yacht on a red multi-axle trailer'),
    56: ('Łódź owinięta białą folią na niebieskiej naczepie', 'Boat wrapped in white film on a blue trailer'),
    57: ('Złożony żuraw na niskiej naczepie', 'Folded crane on a low trailer'),
    58: ('Żółto-szary kombajn na żółtej naczepie', 'Yellow and grey combine on a yellow trailer'),
    59: ('Dwa ciągniki rolnicze na jednej naczepie', 'Two tractors on one trailer'),
    60: ('Czerwona ciężarówka wiezie koparkę z długim ramieniem', 'Red truck carrying an excavator with a long arm'),
    61: ('Jasnozielony kombajn na niebieskiej naczepie', 'Light green combine on a blue trailer'),
    62: ('Zielony ciągnik na naczepie za czerwoną ciężarówką', 'Green tractor on a trailer behind a red truck'),
    63: ('Zielony kombajn na niskiej naczepie, za nim heder', 'Green combine on a low trailer with its header behind'),
    64: ('Zielony kombajn na naczepie z opuszczonymi najazdami', 'Green combine on a trailer with its ramps down'),
    65: ('Złożony żuraw budowlany na zielonej naczepie', 'Folded construction crane on a green trailer'),
    66: ('Drewniany jacht motorowy na niskiej naczepie', 'Wooden motor yacht on a low trailer'),
    67: ('Biało-granatowa motorówka na czerwonej naczepie', 'White and navy motor yacht on a red trailer'),
    68: ('Zielono-szara sieczkarnia i jej koła na niebieskiej naczepie', 'Green and grey forage harvester and its wheels on a blue trailer'),
    69: ('Żółto-niebieski kombajn za czerwoną ciężarówką', 'Yellow and blue combine behind a red truck'),
    71: ('Jacht żaglowy na niebieskiej naczepie w porcie', 'Sailing yacht on a blue trailer in a harbour'),
    72: ('Niebieskie podnośniki koszowe na naczepie za biało-niebieską ciężarówką', 'Blue aerial work platforms on a trailer behind a white and blue truck'),
    73: ('Zielony harwester na niebieskiej naczepie, w tle las', 'Green harvester on a blue trailer with a forest behind'),
    74: ('Biały autobus miejski na czerwonej naczepie', 'White city bus on a red trailer'),
    75: ('Wóz asenizacyjny na niskiej naczepie z najazdami', 'Slurry tanker on a low trailer with ramps'),
    76: ('Biały silos z lejem na czerwonej naczepie', 'White silo with a cone on a red trailer'),
    77: ('Biała stalowa konstrukcja na naczepie za czerwoną ciężarówką', 'White steel structure on a trailer behind a red truck'),
    78: ('Długie stalowe rury na czerwonej naczepie na pustej drodze', 'Long steel pipes on a red trailer on an empty road'),
    79: ('Dwa terenowe wózki widłowe na czerwonej naczepie, zimą', 'Two rough-terrain forklifts on a red trailer in winter'),
    80: ('Srebrny zbiornik na niskiej naczepie, widok z góry', 'Silver tank on a low trailer, seen from above'),
    81: ('Żółta koparka gąsienicowa na niskiej naczepie', 'Yellow tracked excavator on a low trailer'),
    82: ('Biała stalowa rama na czerwonej naczepie za białą ciężarówką', 'White steel frame on a red trailer behind a white truck'),
    83: ('Biało-czerwony autobus na czerwonej niskiej naczepie', 'White and red bus on a red low trailer'),
    84: ('Beżowe zasobniki na kruszywo na czerwonej naczepie', 'Beige aggregate hoppers on a red trailer'),
    85: ('Zielona koparka na naczepie za białą ciężarówką', 'Green excavator on a trailer behind a white truck'),
    86: ('Czerwona maszyna rolnicza na naczepie za czarną ciężarówką', 'Red farm machine on a trailer behind a black truck'),
    87: ('Żółta koparko-ładowarka na żółtej naczepie z najazdami', 'Yellow backhoe loader on a yellow trailer with ramps'),
    88: ('Niebieski harwester na czerwonej naczepie za zieloną ciężarówką', 'Blue harvester on a red trailer behind a green truck'),
    89: ('Niebieska maszyna przemysłowa z wielkim kołem na długiej naczepie', 'Blue industrial machine with a huge wheel on a long trailer'),
    90: ('Długa stalowa belka na czerwonej naczepie', 'Long steel beam on a red trailer'),
    91: ('Żółte wozidło przegubowe na czerwonej naczepie', 'Yellow articulated dump truck on a red trailer'),
    92: ('Szara maszyna drogowa na czerwonej naczepie za białą ciężarówką', 'Grey road machine on a red trailer behind a white truck'),
    93: ('Zielony harwester na czerwonej naczepie w słoneczny dzień', 'Green harvester on a red trailer on a sunny day'),
    94: ('Łódź robocza za czerwoną ciężarówką', 'Workboat behind a red truck'),
    101: ('Dwa domy modułowe na niskich naczepach', 'Two modular homes on low trailers'),
    102: ('Łopata wiatraka za zieloną ciężarówką na łuku drogi', 'Wind turbine blade behind a green truck on a bend'),
    103: ('Śmigłowiec owinięty białą folią na niskiej naczepie', 'Helicopter wrapped in white film on a low trailer'),
    104: ('Łódź owinięta białą folią na przyczepie', 'Boat wrapped in white film on a boat trailer'),
    105: ('Maszyny owinięte białą folią na czerwonej wieloosiowej naczepie', 'Machines wrapped in white film on a red multi-axle trailer'),
    106: ('Dwa niebieskie zbiorniki na czerwonych naczepach', 'Two blue tanks on red trailers'),
    107: ('Łódź pod białą folią na naczepie za białą ciężarówką', 'Boat under white film on a trailer behind a white truck'),
    108: ('Nasada łopaty wiatraka w pomarańczowej ramie na naczepie', 'Wind turbine blade root in an orange frame on a trailer'),
    109: ('Segment wieży wiatraka na wieloosiowej naczepie na placu', 'Wind turbine tower section on a multi-axle trailer in a yard'),
    110: ('Harwester przy pracy w lesie', 'Harvester at work in a forest'),
    111: ('Żółta koparka na naczepie za czarną ciężarówką na ulicy', 'Yellow excavator on a trailer behind a black truck in a street'),
    112: ('Zielony kombajn na czerwonej naczepie za białą ciężarówką', 'Green combine on a red trailer behind a white truck'),
}

# strona: rodzaj ładunku -> zdjęcia (pierwsze jest główne); „inne” to zdjęcia używane poza podstronami ładunków
PODZIAL = {
    '1-minimal-next': {
        'budowlane': [81, 111, 57], 'rolnicze': [49, 112, 40, 59], 'zbiorniki': [76, 80, 16], 'wiatraki': [22, 28, 109],
        'jachty': [94, 71], 'domy': [26], 'fabryki': [15, 89, 105], 'lesne': [37], 'inne': [74],
    },
    '31-next': {
        'budowlane': [60, 87, 30, 72], 'rolnicze': [50, 69, 75, 86], 'zbiorniki': [35, 43], 'wiatraki': [24, 108],
        'jachty': [66, 107], 'domy': [42], 'fabryki': [34, 27, 38], 'lesne': [73], 'inne': [36],
    },
    '32-next': {
        'budowlane': [29, 46, 31], 'rolnicze': [52, 63, 47], 'zbiorniki': [8, 39], 'wiatraki': [23, 13],
        'jachty': [33, 56], 'domy': [41], 'fabryki': [10, 90, 78], 'lesne': [88], 'inne': [103],
    },
    '33-next': {
        'budowlane': [51, 32, 65, 85], 'rolnicze': [58, 21, 68, 48], 'zbiorniki': [44, 45], 'wiatraki': [14, 3],
        'jachty': [67], 'domy': [101], 'fabryki': [11, 77, 84], 'lesne': [93], 'inne': [4, 83],
    },
    '34-next': {
        'budowlane': [91, 17, 92, 79, 5], 'rolnicze': [64, 62, 61], 'zbiorniki': [106, 6, 20], 'wiatraki': [19, 102],
        'jachty': [55, 104], 'domy': [1], 'fabryki': [12, 82, 9], 'lesne': [110], 'inne': [7],
    },
}
RODZAJE = ['budowlane', 'rolnicze', 'zbiorniki', 'wiatraki', 'jachty', 'domy', 'fabryki', 'lesne']


def zestaw(strona):
    return {n for lista in PODZIAL[strona].values() for n in lista}


def apostrof(s):
    return s.replace("\\", "\\\\").replace("'", "\\'")


def wpisz_listy(strona):
    """Podmienia bloki „zdjecia: [...]” w lib/uslugi-pl.ts i lib/uslugi-en.ts."""
    zmiany = 0
    for jezyk, kol in (('pl', 0), ('en', 1)):
        sciezka = os.path.join(KORZEN, strona, 'lib', f'uslugi-{jezyk}.ts')
        tekst = open(sciezka, encoding='utf-8').read()
        nowy = tekst
        for rodzaj in RODZAJE:
            # Lista może stać w jednym wierszu albo w kilku. W opisach zdjęć nie ma nawiasów kwadratowych.
            wzor = re.compile(r"(klucz: '" + rodzaj + r"',.*?zdjecia: \[)([^\]]*)(\],)", re.S)
            m = wzor.search(nowy)
            if not m:
                raise SystemExit(f'{sciezka}: nie znalazłem listy zdjęć dla „{rodzaj}”')
            wiersze = ''.join(
                f"\n      {{ plik: '{n}', alt: '{apostrof(KATALOG[n][kol])}' }}," for n in PODZIAL[strona][rodzaj]
            )
            nowy = nowy[: m.start(2)] + wiersze + '\n    ' + nowy[m.end(2):]
        if nowy != tekst:
            open(sciezka, 'w', encoding='utf-8').write(nowy)
            zmiany += 1
    return zmiany


WZORY = [
    r"plik:\s*'(\d+)'", r"foto\d?:\s*'(\d+)'", r"zdjecie\d?:\s*'(\d+)'", r"(?:kafel|tlo|tresc)Foto:\s*'(\d+)'",
    r"obraz\('(\d+)'\)",
    # zdjęcia wpisane wprost w komponentach: <Obraz plik="37" />, <Baner foto="42" />
    r'plik="(\d+)"', r'foto\d?="(\d+)"', r"plik=\{'(\d+)'\}", r"foto\d?=\{'(\d+)'\}",
]


def uzyte(strona):
    """Numery zdjęć, do których odwołują się źródła strony."""
    numery = set()
    pliki = glob.glob(os.path.join(KORZEN, strona, 'lib', '*.ts')) + glob.glob(os.path.join(KORZEN, strona, 'components', '**', '*.tsx'), recursive=True)
    for p in pliki:
        if p.endswith('obrazy.ts') or p.endswith('.test.ts'):
            continue
        tekst = open(p, encoding='utf-8').read()
        for w in WZORY:
            numery |= {int(x) for x in re.findall(w, tekst)}
        for m in re.finditer(r"ZDJECIA\s*=\s*\[([^\]]*)\]", tekst):
            numery |= {int(x) for x in re.findall(r"'(\d+)'", m.group(1))}
    return numery


def sprawdz():
    bledy = []
    strony = list(PODZIAL)
    for i, a in enumerate(strony):
        for b in strony[i + 1:]:
            wspolne = zestaw(a) & zestaw(b)
            if wspolne:
                bledy.append(f'{a} i {b} mają te same zdjęcia: {sorted(wspolne)}')
    zrodla = {int(os.path.splitext(f)[0]) for f in os.listdir(os.path.join(KORZEN, 'img-zrodla'))}
    for s in strony:
        brak = zestaw(s) - set(KATALOG)
        if brak:
            bledy.append(f'{s}: brak opisu zdjęć {sorted(brak)}')
        bez_pliku = zestaw(s) - zrodla
        if bez_pliku:
            bledy.append(f'{s}: brak pliku w img-zrodla dla {sorted(bez_pliku)}')
        obce = uzyte(s) - zestaw(s)
        if obce:
            bledy.append(f'{s}: w źródłach są zdjęcia spoza zestawu strony: {sorted(obce)}')
        nieuzyte = zestaw(s) - uzyte(s)
        print(f'{s}: w zestawie {len(zestaw(s))}, w użyciu {len(uzyte(s) & zestaw(s))}' + (f', nieużyte {sorted(nieuzyte)}' if nieuzyte else ''))
    wolne = zrodla - {n for s in strony for n in zestaw(s)}
    if wolne:
        print('zdjęcia bez strony:', sorted(wolne))
    for b in bledy:
        print('BŁĄD:', b)
    return not bledy


if __name__ == '__main__':
    if '--sprawdz' not in sys.argv:
        for s in ('31-next', '32-next', '33-next', '34-next'):
            print(s, 'zmienione pliki:', wpisz_listy(s))
    sys.exit(0 if sprawdz() else 1)
