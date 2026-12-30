import type { HomeCopy } from './home';

export const nl: HomeCopy = {
  meta: {
    title: 'Finable | Finance-as-a-Service voor groeiende bedrijven',
    description: 'Een extern finance-team voor groeiende bedrijven in Nederland. Financiële administratie, maandafsluiting, controlling en rapportage voor een vaste maandprijs.',
  },
  hero: {
    h1a: 'Wij runnen je finance.',
    h1b: 'Elke maand.',
    sub: 'Voor groeiende bedrijven verzorgen we de administratie, maandafsluiting, controlling en rapportage. Start met één onderdeel, één aanspreekpunt in Nederland en een vaste maandprijs.',
    cta: { href: '/gesprek', label: 'Plan een gesprek' },
    secondary: { href: '/hoe-het-werkt', label: 'Bekijk hoe Finable werkt' },
    leadRole: 'Jouw aanspreekpunt in Nederland',
    teamLabel: 'Finance-team',
  },
  herken: {
    h2: 'Herken je dit?',
    aside: 'Kies de situatie die bij je past.',
    items: [
      { h3: 'Je financevacature blijft open.', p: 'Welk werk kun je nu al overdragen en welke rol houd je intern?', link: { href: '/finance-hire#vergelijking', label: 'Vergelijk de drie opties' } },
      { h3: 'Alles hangt aan één persoon.', p: 'Bekijk wie het werk uitvoert, de cijfers controleert en vragen oppakt.', link: { href: '/aanpak#team', label: 'Ontmoet het team' } },
      { h3: 'Je cijfers komen te laat.', p: 'Wat ligt er op tafel zodra de boeken dicht zijn? Bekijk een voorbeeld met open punten en afspraken.', link: { href: '/hoe-het-werkt#maandvoorbeeld', label: 'Bekijk een maandafsluiting' } },
    ],
  },
  kantoren: {
    label: 'Voor boekhoud- en accountantskantoren',
    h2: 'Probeer het met één administratie.',
    p: 'Bekijk hoe het dossier eruitziet en welke vragen jouw kantoor nog beoordeelt.',
    cta: { href: '/voor-boekhouders#pilot-dossier', label: 'Bekijk het voorbeelddossier' },
  },
  ervaring: { label: 'Ervaring van het team achter Finable' },
  example: {
    label: 'Een voorbeeld',
    title: 'Je boekhouder blijft. Wij sluiten de maand af.',
    body: 'Je kunt met één onderdeel beginnen. Samen bepalen we vooraf welke rekeningen we controleren en wanneer je het dossier ontvangt.',
    work: { href: '/finance-uitbesteden#werkpakketten', label: 'Bekijk welke financiële werkzaamheden je kunt uitbesteden' },
    steps: [
      ['Je boekhouder', 'Verwerkt de facturen en bankmutaties in je eigen pakket.'],
      ['Finable', 'Sluit de bank en de afgesproken balansrekeningen aan. We zoeken verschillen uit en lichten ze toe.'],
      ['Jij', 'Ontvangt de aansluitingen, een lijst met open punten en per punt wie het oppakt.'],
    ],
    link: { href: '/hoe-het-werkt#maandvoorbeeld', label: 'Bekijk het maanddossier' },
  },
  team: {
    title: 'Wie werkt er aan jouw cijfers?',
    body: 'Tim is je aanspreekpunt in Nederland. Het team in India verzorgt de afgesproken werkzaamheden. Waar nodig kijkt een senior Chartered Accountant mee. Je weet vooraf wie het werk doet en wie akkoord geeft.',
    link: { href: '/aanpak#team', label: 'Bekijk de mensen en hun rol' },
  },
  pricing: {
    title: 'Wat kost het per maand?',
    body: 'De maandprijs hangt af van de taken, het aantal boekingen en de complexiteit. Je ontvangt binnen twee werkdagen een persoonlijke indicatie.',
    estimate: { href: '/indicatie', label: 'Vraag een prijsindicatie aan' },
    compare: { href: '/finance-hire#vergelijking', label: 'Aannemen, interim of uitbesteden?' }
  },
  case: {
    label: 'Klantcase · The Good Roll',
    persoon: 'Sander de Klerk',
    quoteA: 'Van sceptisch naar ',
    quoteB: '“ik zou het iedereen aanraden.”',
    body: 'Sander begon met inboeken. Inmiddels verzorgt Finable ook de maandafsluiting en managementrapportages.',
    link: { href: '/cases/the-good-roll', label: 'Bekijk de case' },
    fotoAlt: 'Sander de Klerk van The Good Roll',
  },
  faq: {
    label: 'Veelgestelde vragen',
    items: [
      { q: 'Voor welke bedrijven is Finable bedoeld?', a: 'We werken met groeiende bedrijven die meer boekingen, meerdere administraties of terugkerende rapportagevragen krijgen. Soms ontbreekt er tijd, soms de kennis om de maand af te sluiten.' },
      { q: 'Kunnen we met één taak beginnen?', a: 'Ja. We kunnen bijvoorbeeld alleen de inkoopfacturen verwerken of de maandafsluiting verzorgen. Vooraf leggen we vast wat je overdraagt, wie controleert en wat je terugkrijgt.' },
      { q: 'Kunnen we onze boekhouder of accountant houden?', a: 'Ja. Je boekhouder kan de administratie blijven doen en je accountant kan betrokken blijven bij de jaarrekening en belastingzaken. We spreken met elkaar af waar ieders verantwoordelijkheid begint en eindigt.' },
      { q: 'Hoe bepalen jullie de maandprijs?', a: 'We kijken naar het werk dat je wilt overdragen, het volume en de complexiteit. Je ontvangt binnen twee werkdagen een eerste indicatie.', price: true },
    ],
    alle: { href: '/hoe-het-werkt#faq', label: 'Bekijk alle veelgestelde vragen' },
  },
  eind: {
    label: 'Persoonlijk kennismaken',
    timAlt: 'Tim Samsom, oprichter van Finable',
    h2: 'Benieuwd of Finable bij jouw organisatie past?',
    p: 'Plan 30 minuten met Tim om te bespreken hoe je finance nu is georganiseerd en waar Finable kan overnemen of versterken.',
    cta: { href: '/gesprek', label: 'Plan een gesprek' },
    timNaam: 'Tim Samsom',
    timRol: 'Oprichter Finable',
  },
};
