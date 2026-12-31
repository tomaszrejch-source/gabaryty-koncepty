import { obraz } from '../lib/zdjecia';

// Zdjęcie z folderu img/ w kilku rozmiarach (WebP). Przeglądarka sama wybiera wariant pod szerokość ekranu.
// Domyślnie ładuje się leniwie. Priorytet daje zdjęciu start od razu (zdjęcie główne).
// Leniwie=false wyłącza leniwe ładowanie (zdjęcia w obciętej, przesuwanej taśmie).
export function Obraz({
  plik,
  alt,
  sizes,
  priorytet = false,
  leniwie = true,
  className,
}: {
  plik: string;
  alt: string;
  sizes: string;
  priorytet?: boolean;
  leniwie?: boolean;
  className?: string;
}) {
  const o = obraz(plik);
  return (
    <img
      src={o.src}
      srcSet={o.srcSet}
      sizes={sizes}
      width={o.width}
      height={o.height}
      alt={alt}
      className={className}
      loading={priorytet || !leniwie ? 'eager' : 'lazy'}
      fetchPriority={priorytet ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
