// Znak: trzy pasy jak pokład naczepy widziany z boku i czerwony kogut pilota, obok nazwa firmy.
export function Logo({ href, dokad }: { href: string; dokad: string }) {
  return (
    <a className="logo bez-tla" href={href}>
      <svg viewBox="0 0 40 32" aria-hidden="true" focusable="false">
        <path className="logo-pasy" d="M2 8H26M2 16H34M10 24H38" />
        <circle className="logo-kogut" cx="33" cy="7" r="4.4" />
      </svg>
      <span className="logo-napis">
        <span>Transport</span> <span>Gabarytowy</span>
      </span>
      <span className="czytnik">, {dokad}</span>
    </a>
  );
}
