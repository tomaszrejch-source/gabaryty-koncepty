'use client';

// Galeria: siatka zdjęć, wybór rodzaju ładunku i powiększenie w okienku ze strzałkami.
// <dialog> sam pilnuje klawisza Esc i zaznaczania klawiaturą; strzałki na klawiaturze i przesunięcie palcem zmieniają zdjęcie.
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export type ZdjecieGalerii = { src: string; srcSet: string; width: number; height: number; alt: string; grupa: string };
type Napisy = { filtry: string; wszystkie: string; powieksz: string; poprzednie: string; nastepne: string; zamknij: string; licznik: string; doStrony: string };

export function Galeria({
  zdjecia,
  grupy,
  napisy,
}: {
  zdjecia: ZdjecieGalerii[];
  grupy: { klucz: string; nazwa: string; adres: string }[];
  napisy: Napisy;
}) {
  const [grupa, setGrupa] = useState<string | null>(null);
  const [otwarte, setOtwarte] = useState<number | null>(null);
  const okno = useRef<HTMLDialogElement>(null);
  const widoczne = grupa ? zdjecia.filter((z) => z.grupa === grupa) : zdjecia;
  const ile = widoczne.length;
  const z = otwarte === null ? null : widoczne[otwarte];

  useEffect(() => {
    const d = okno.current;
    if (!d) return;
    if (otwarte !== null && !d.open) d.showModal();
    if (otwarte === null && d.open) d.close();
  }, [otwarte]);

  const zmien = (krok: number) => setOtwarte((i) => (i === null ? i : (i + krok + ile) % ile));

  function klawisz(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') zmien(1);
    if (e.key === 'ArrowLeft') zmien(-1);
  }
  // Dotknięcie ciemnego tła zamyka powiększenie. Tłem są też puste pasy nad i pod zdjęciem, które należą do samego <img>.
  function tlo(e: MouseEvent) {
    const cel = e.target as HTMLElement;
    if (cel === okno.current || cel.tagName === 'FIGURE') {
      setOtwarte(null);
      return;
    }
    if (!(cel instanceof HTMLImageElement) || !cel.naturalWidth) return;
    const r = cel.getBoundingClientRect();
    const skala = Math.min(r.width / cel.naturalWidth, r.height / cel.naturalHeight);
    const sz = cel.naturalWidth * skala;
    const wys = cel.naturalHeight * skala;
    const x = e.clientX - (r.left + (r.width - sz) / 2);
    const y = e.clientY - (r.top + (r.height - wys) / 2);
    if (x < 0 || y < 0 || x > sz || y > wys) setOtwarte(null);
  }
  // Przesunięcie palcem w bok zmienia zdjęcie.
  const palec = useRef<{ x: number; y: number } | null>(null);
  function dotyk(e: TouchEvent) {
    palec.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }
  function puszczenie(e: TouchEvent) {
    const p = palec.current;
    palec.current = null;
    if (!p) return;
    const dx = e.changedTouches[0].clientX - p.x;
    const dy = e.changedTouches[0].clientY - p.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) zmien(dx < 0 ? 1 : -1);
  }

  const guzik = (klucz: string | null, nazwa: string) => (
    <button key={klucz ?? 'wszystkie'} type="button" aria-pressed={grupa === klucz} onClick={() => setGrupa(klucz)}>
      {nazwa}
    </button>
  );

  return (
    <>
      <div className="filtry" role="group" aria-label={napisy.filtry}>
        {guzik(null, napisy.wszystkie)}
        {grupy.map((g) => guzik(g.klucz, g.nazwa))}
      </div>
      <ul className="galeria">
        {widoczne.map((x, i) => (
          <li key={x.src}>
            <button type="button" className="bez-tla" aria-label={`${napisy.powieksz}: ${x.alt}`} onClick={() => setOtwarte(i)}>
              <img src={x.src} srcSet={x.srcSet} sizes="(max-width: 600px) 50vw, (max-width: 1099px) 33vw, 290px" width={x.width} height={x.height} alt="" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={okno} className="powiekszenie" aria-label={z?.alt} onClose={() => setOtwarte(null)} onClick={tlo} onKeyDown={klawisz} onTouchStart={dotyk} onTouchEnd={puszczenie}>
        {z && (
          <figure>
            <img src={z.src} srcSet={z.srcSet} sizes="(max-width: 1099px) 100vw, 1100px" width={z.width} height={z.height} alt={z.alt} />
            <figcaption>
              <span>{z.alt}</span>
              <a href={grupy.find((g) => g.klucz === z.grupa)?.adres}>{napisy.doStrony}</a>
              <span className="powiekszenie-licznik">{napisy.licznik.replace('{nr}', String((otwarte ?? 0) + 1)).replace('{ile}', String(ile))}</span>
            </figcaption>
            <button type="button" className="powiekszenie-zamknij" aria-label={napisy.zamknij} onClick={() => setOtwarte(null)}>
              <X className="ikona" aria-hidden="true" />
            </button>
            {ile > 1 && (
              <>
                <button type="button" className="powiekszenie-strzalka powiekszenie-strzalka--lewa" aria-label={napisy.poprzednie} onClick={() => zmien(-1)}>
                  <ChevronLeft className="ikona" aria-hidden="true" />
                </button>
                <button type="button" className="powiekszenie-strzalka powiekszenie-strzalka--prawa" aria-label={napisy.nastepne} onClick={() => zmien(1)}>
                  <ChevronRight className="ikona" aria-hidden="true" />
                </button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </>
  );
}
