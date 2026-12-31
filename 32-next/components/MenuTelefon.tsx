'use client';

// Menu na telefonie: przycisk i menu na cały ekran. Jego treść przychodzi gotowa z serwera.
// <dialog> sam pilnuje klawisza Esc i zaznaczania klawiaturą.
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';

export function MenuTelefon({ otworz, zamknij, logo, children }: { otworz: string; zamknij: string; logo: ReactNode; children: ReactNode }) {
  const okno = useRef<HTMLDialogElement>(null);

  function klik(e: MouseEvent<HTMLDialogElement>) {
    // Link do bieżącej strony nie przeładowuje jej, więc też zamyka menu.
    const cel = e.target as Element;
    if (cel === okno.current || cel.closest('a')) okno.current?.close();
  }

  return (
    <>
      <button type="button" className="burger" aria-label={otworz} aria-haspopup="dialog" onClick={() => okno.current?.showModal()}>
        <Menu className="ikona" aria-hidden="true" />
      </button>
      <dialog ref={okno} className="szuflada" aria-label={otworz} onClick={klik}>
        <div className="szuflada-in">
          <div className="szuflada-gora">
            {logo}
            <button type="button" aria-label={zamknij} onClick={() => okno.current?.close()}>
              <X className="ikona" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
