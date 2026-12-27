import { pathOf } from '../../seo/site';
import type { Guide } from './types';

const INSTAT_Q3 = 'https://ata.gov.al/2026/12/10/instat-paga-mesatare-bruto-arrin-ne-91-715-leke-rritje-101/';
const LEMON = 'https://lemon.io/rate-calculator/albania/';

export const programmerSalary: Guide = {
  routeId: 'programmerSalary',
  h1: { before: 'Paga e ', highlight: 'programuesit', after: ' në Shqipëri' },
  lede: 'Sektori i informacionit dhe komunikacionit ka pagë mesatare bruto 133.387 lekë në muaj, sipas INSTAT për tremujorin e tretë të 2026. Më poshtë: çfarë tregon ky numër, çfarë nuk tregon, dhe si ndryshon puna me kontratë.',
  sections: [
    {
      id: 'instat',
      heading: 'Çfarë thonë të dhënat zyrtare',
      blocks: [
        {
          type: 'table',
          head: ['Paga mesatare bruto, T3 2026', 'Lekë në muaj'],
          rows: [
            ['Aktivitete financiare dhe të sigurimit', '164.316'],
            ['**Informacioni dhe komunikacioni**', '**133.387**'],
            ['Specialistë me arsim të lartë, në të gjithë sektorët', '119.604'],
            ['Mesatarja e ekonomisë', '91.715'],
            ['Mediana e ekonomisë', '74.010'],
          ],
        },
        { type: 'text', text: `Burimi: [INSTAT, përmes Agjencisë Telegrafike Shqiptare](${INSTAT_Q3}), 10 dhjetor 2026.` },
        { type: 'text', text: 'Pra sektori paguan rreth 45% më shumë se mesatarja e ekonomisë. Por paga në këtë sektor u rrit me 6,5% në një vit, rritja më e ulët nga të gjithë sektorët.' },
      ],
    },
    {
      id: 'kujdes',
      heading: 'Pse kjo nuk është saktësisht paga jote',
      blocks: [
        { type: 'list', items: [
          '**Sektori nuk është vetëm programues.** Përfshin edhe telekomin, median, mbështetjen dhe administratën.',
          '**Është mesatare.** Pak paga të larta e ngrenë numrin. Në gjithë ekonominë, gjysma e punonjësve marrin më pak se 74.010 lekë, ndonëse mesatarja është 91.715.',
          '**Është bruto.** Në dorë merr më pak, pasi zbriten kontributet dhe tatimi mbi të ardhurat.',
          '**Nuk ndan junior nga senior.** INSTAT nuk publikon në këtë njoftim paga sipas përvojës ose teknologjisë.',
        ] },
        { type: 'text', text: 'Do të gjesh faqe që japin një shifër të saktë për “junior Java developer në Tiranë”. Shiko gjithmonë sa njerëz janë pyetur. Shpesh janë më pak se njëzet.' },
      ],
    },
    {
      id: 'kontrate',
      heading: 'Puna me kontratë nga distanca',
      blocks: [
        { type: 'text', text: 'Një pjesë e programuesve në Shqipëri punojnë si kontraktorë për kompani të huaja. Aty flitet për tarifë në orë:' },
        {
          type: 'table',
          head: ['Niveli', 'Mediana në orë'],
          rows: [
            ['Mid-level, 3 deri në 4 vjet', '26 dollarë'],
            ['Senior, 5 deri në 7 vjet', '35 dollarë'],
            ['Senior me 8+ vjet', '37 dollarë'],
          ],
        },
        { type: 'text', text: `Burimi: [Lemon.io](${LEMON}), T3 2026, 83 kontrata aktive në Shqipëri. Janë zhvillues që e kanë kaluar përzgjedhjen e një platforme, dhe juniorët nuk përfshihen. Mos e merr si mesatare të tregut.` },
        { type: 'text', text: 'Mos e shumëzo tarifën me 160 orë për ta krahasuar me një rrogë. Si kontraktor paguan vetë kontributet, tatimet, pajisjet, pushimet dhe ditët e sëmura, dhe mund të kesh muaj pa projekt.' },
        { type: 'text', text: 'Një llogari më e ndershme: numëro 10 muaj punë në vit në vend të 12, zbrit shpenzimet dhe detyrimet, pastaj krahaso shumën vjetore. Për tatimet pyet një kontabilist, sepse rregullat ndryshojnë.' },
      ],
    },
    {
      id: 'cfare-e-rrit',
      heading: 'Çfarë e rrit pagën',
      blocks: [
        { type: 'list', items: [
          '**Kalimi nga mid-level në senior.** Te tarifat më lart është rreth 35%. Nga senior në 8+ vjet është vetëm rreth 6%.',
          '**Anglishtja.** Hap punët nga distanca, ku konkurrenca dhe paga janë ndërkombëtare.',
          '**Përvoja në një fushë,** si banka, pagesa ose tregti elektronike.',
          '**Përgjegjësia.** Kush zgjidh një problem nga kërkesa deri në prodhim vlen më shumë se kush mbyll vetëm detyra.',
          '**Ndërrimi i punës.** Një ofertë tjetër në dorë është argumenti më i qartë në një bisedë për pagë.',
        ] },
      ],
    },
    {
      id: 'negociata',
      heading: 'Si të flasësh për pagën në intervistë',
      blocks: [
        { type: 'list', ordered: true, items: [
          'Pyet i pari për intervalin: “Cili është buxheti për këtë pozicion?”',
          'Sqaro menjëherë nëse shifra është **neto apo bruto**.',
          'Thuaj një interval ku edhe fundi i poshtëm të pranohet nga ty.',
          'Pyet për gjithë paketën: paga e trembëdhjetë, sigurimi, trajnimet, puna nga shtëpia, orët shtesë.',
          'Kërkoje ofertën me shkrim para se të japësh dorëheqjen nga puna aktuale.',
        ] },
      ],
    },
    {
      id: 'junior',
      heading: 'Po nëse je në fillim?',
      blocks: [
        { type: 'text', text: 'Për punën e parë, krahaso edhe çfarë do të mësosh: kush ta kontrollon kodin, a ka teste, sa shpejt prek një sistem real. Një vit me një ekip të mirë e ndryshon ofertën tënde të dytë.' },
        { type: 'text', text: `Nëse po nis nga zero, lexo [si të bëhesh programues](${pathOf('becomeProgrammer')}). Nëse po përgatitesh për intervista, shiko [20 pyetjet për Java](${pathOf('interviewQuestions')}).` },
      ],
    },
  ],
  next: {
    heading: 'Synon një pagë më të mirë me Java?',
    text: 'Bëjmë një intervistë provë dhe merr me shkrim çfarë të mungon për nivelin tjetër.',
    cta: { label: 'Shiko mentorimin', href: pathOf('mentoringSq') },
  },
  related: [
    { routeId: 'becomeProgrammer', label: 'Si të bëhesh programues nga zero' },
    { routeId: 'interviewQuestions', label: 'Pyetje interviste Java, me përgjigje' },
    { routeId: 'developerRates', label: 'Software developer rates in Albania' },
  ],
};
