// Znak: sama nazwa firmy rozstrzelonymi wersalikami, z krótką kreską w kolorze koguta pilota.
export function Logo({ href, dokad }: { href: string; dokad: string }) {
  return (
    <a className="logo bez-tla" href={href}>
      <i aria-hidden="true" />
      <span className="logo-napis">
        <span>Transport</span> <span>Gabarytowy</span>
      </span>
      <span className="czytnik">, {dokad}</span>
    </a>
  );
}
