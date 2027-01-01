// Znak: nazwa firmy na zielonej tablicy z białą ramką, jak na drogowskazie.
export function Logo({ href, dokad }: { href: string; dokad: string }) {
  return (
    <a className="logo bez-tla" href={href}>
      <span className="logo-napis">
        <span>Transport</span> <span>Gabarytowy</span>
      </span>
      <span className="czytnik">, {dokad}</span>
    </a>
  );
}
