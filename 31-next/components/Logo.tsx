// Znak: nazwa firmy w dwóch wierszach podparta linią wymiarową ze strzałkami.
export function Logo({ href, dokad }: { href: string; dokad: string }) {
  return (
    <a className="logo bez-tla" href={href}>
      <span>transport </span>
      <span>gabarytowy</span>
      <span className="czytnik">, {dokad}</span>
      <svg viewBox="0 0 112 7" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M1 .6V6.4M111 .6V6.4M1 3.5H111M5.4 1.2L1.4 3.5L5.4 5.8M106.6 1.2L110.6 3.5L106.6 5.8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </a>
  );
}
