// Contentmodel van de homepage. De structuur staat in components/Home.astro en is voor alle talen
// gelijk; alleen de waarden hieronder verschillen per taal. Nederlands is leidend: komt er een
// sectie bij, dan wordt die in Home.astro gebouwd en krijgt elke taal hier een waarde.
export interface Link { href: string; label: string }

export interface HomeCopy {
  meta: { title: string; description: string };
  hero: {
    h1a: string; h1b: string;
    sub: string;
    cta: Link; secondary: Link;
    leadRole: string;
    teamLabel: string;
  };
  herken: { h2: string; aside: string; items: { h3: string; p: string; link: Link }[] };
  kantoren: { label: string; h2: string; p: string; cta: Link } | null;
  ervaring: { label: string };
  example: { label: string; title: string; body: string; link: Link; work: Link; steps: string[][] };
  team: { title: string; body: string; link: Link };
  pricing: { title: string; body: string; estimate: Link; compare: Link };
  case: {
    label: string; persoon: string;
    quoteA: string; quoteB: string;
    body: string; link: Link; fotoAlt: string;
  };
  faq: { label: string; items: { q: string; a: string; price?: boolean }[]; alle: Link };
  eind: {
    label: string; timAlt: string; h2: string; p: string;
    cta: Link; timNaam: string; timRol: string;
  };
}
