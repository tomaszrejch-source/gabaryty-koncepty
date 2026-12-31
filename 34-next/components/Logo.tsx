// Znak: niebieski kwadrat z pokładem niskiej naczepy, obok nazwa firmy.
export function Logo({ href, dokad }: { href: string; dokad: string }) {
  return (
    <a className="logo bez-tla" href={href}>
      <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">
        <rect className="logo-tlo" width="36" height="36" rx="9" />
        <path className="logo-poklad" d="M6.5 13.5h7l4 8.5h12" />
        <circle className="logo-kolo" cx="20.5" cy="25.5" r="2.3" />
        <circle className="logo-kolo" cx="26.5" cy="25.5" r="2.3" />
      </svg>
      <span className="logo-napis">
        <span>Transport</span> <span>Gabarytowy</span>
      </span>
      <span className="czytnik">, {dokad}</span>
    </a>
  );
}
