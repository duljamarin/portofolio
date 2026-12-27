// /sq/libri-eksperimenti/: copy of the book page, in Albanian. What the book is
// about, the readers it is for and the excerpt are the author's own words from the
// Gumroad page. The diagnosis is named only on Gumroad, by the author's choice. Price, rating, cover and reviews come from publications.ts.

import type { FaqItem } from '../types';
import { book } from './publications';

export const BOOK_PAGES = 91;
export const BOOK_FORMATS = ['PDF', 'EPUB'];
const formats = BOOK_FORMATS.join(' dhe ');

export const bookPage = {
  h1: { before: '', highlight: 'Eksperimenti', after: ', libër psikologjik në shqip' },
  lede: 'Një histori e vërtetë mbi mendjen njerëzore, perceptimin, dashurinë dhe luftën për të mos humbur arsyen.',

  aboutHeading: 'Për çfarë flet libri',
  about: [
    book.text,
    'Një dëshmi për forcën e shpirtit njerëzor për të mbijetuar, për të kuptuar, dhe për të treguar të vërtetën.',
    'Shumë libra psikologjikë e shpjegojnë mendjen nga jashtë, me teori dhe këshilla. Ky e tregon nga brenda, me fjalët e atij që e ka jetuar.',
  ],

  readersHeading: 'Për kë është ky libër',
  readers: [
    {
      title: 'Ke dikë pranë që po e kalon',
      text: 'Një familjar ose mik që përballet me ankthin, depresionin, OCD-në ose sindromën Asperger. Shpesh më e vështira është të kuptosh çfarë po përjeton. Ky libër të fut brenda një historie të vërtetë dhe mund të të ndihmojë ta kuptosh më mirë njeriun që ke pranë.',
    },
    {
      title: 'Të intereson psikologjia',
      text: 'Nëse lexon për psikologjinë ose shëndetin mendor, këtu gjen përvojën e vërtetë, jo vetëm teorinë.',
    },
    {
      title: 'Kërkon histori të vërteta në shqip',
      text: `Një rrëfim i shkurtër, ${BOOK_PAGES} faqe, i shkruar drejtpërdrejt në shqip nga një autor shqiptar.`,
    },
  ],

  excerptHeading: 'Një fragment nga libri',
  excerpt: [
    'Hyra në market, gjithnjë duke u ndier i vëzhguar nga kamera të padukshme, sikur po xhirohej një film […]',
    'Në market kërkova të blija ujë. Ndërkohë, një kliente e marketit, që po blinte në ato momente tha:',
    '- Na habiti ky çuni në televizor.',
    'Aty u binda se kisha qenë gjithë kohës i vëzhguar dhe se nuk mund të dorëzohesha.',
  ],
  excerptSource: 'Nga kapitulli “Spaçi”',

  reviewsHeading: 'Çfarë thonë lexuesit',
  reviewsNote: `${book.rating.count} vlerësime në Gumroad, të gjitha me ${book.rating.stars} yje. Fjalët janë të blerësve të verifikuar, ashtu si i kanë shkruar.`,

  authorHeading: 'Autori: Marin Dulja',
  author: [
    'Marin Dulja është nga Elbasani. “Eksperimenti” është libri i tij i parë.',
    'Në jetën profesionale është zhvillues softuerësh dhe mentor për programues të rinj.',
  ],
  authorLink: 'Më shumë për autorin (në anglisht)',

  faqHeading: 'Pyetje për librin',
  faq: [
    { q: 'A është histori e vërtetë?', a: 'Po. Është një rrëfim personal, i treguar nga ai që e ka jetuar.' },
    { q: 'Si e marr librin?', a: `Është ebook në shqip, në ${formats}. E blen në Gumroad për ${book.price} dhe e shkarkon menjëherë pas blerjes.` },
    { q: 'Ku mund ta lexoj?', a: 'Në telefon, tablet ose kompjuter. EPUB përshtatet me madhësinë e ekranit, PDF ruan faqosjen e librit.' },
    { q: 'A e zëvendëson ndihmën e një specialisti?', a: 'Jo. Libri është një rrëfim personal dhe nuk zëvendëson ndihmën e një mjeku ose psikologu.' },
  ] satisfies FaqItem[],
};
