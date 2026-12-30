/** Alleen bekende routes en waarden. Bezoekersinvoer komt nooit in de paginacopy of meetvelden. */
export function audienceFor(path: string) {
  switch (path.replace(/\/+$/, '')) {
    case '/voor-boekhouders':
    case '/en/for-accounting-firms':
    case '/kennis/automatiseren-of-uitbesteden-administratiekantoor':
      return 'kantoor';
    case '/finance-hire':
    case '/en/finance-hire':
      return 'vacature';
    default:
      return 'bedrijf';
  }
}

export function bookingPath(lang: 'nl' | 'en', path: string) {
  const page = lang === 'en' ? '/en/book-a-call' : '/gesprek';
  const audience = audienceFor(path);
  return audience === 'bedrijf' ? page : page + '?voor=' + audience;
}

export function bookingAudience(url: URL) {
  const audience = url.searchParams.get('voor');
  return audience === 'kantoor' || audience === 'vacature' ? audience : 'bedrijf';
}
