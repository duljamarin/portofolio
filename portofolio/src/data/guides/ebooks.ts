import { pathOf } from '../../seo/site';
import { BOOK_FORMATS, BOOK_PAGES, bookPage } from '../bookPage';
import { book } from '../publications';
import type { Guide } from './types';

// Shops and counts checked on 27 December 2026.
const SHTEPIA = 'https://www.shtepiaelibrit.com/store/sq/';
const SHTEPIA_EBOOKS = `${SHTEPIA}93-ebooks-shqip`;
const SHTEPIA_PSYCHOLOGY = `${SHTEPIA}46-psikologjia`;
const BUKINIST = 'https://bukinist.al/sq/';
const BUKINIST_PSYCHOLOGY = `${BUKINIST}265-psikologjik`;
const ADRION = 'https://www.adrionltd.com/';
const DUDAJ = 'https://botimedudaj.com/';
const ALBAS = 'https://albas.al/';
const DUKAGJINI = 'https://dukagjinibooks.com/';
const WIKISOURCE = 'https://wikisource.org/wiki/';
const ARCHIVE = 'https://archive.org/search?query=language%3Aalb+AND+mediatype%3Atexts';

export const ebooks: Guide = {
  routeId: 'ebooks',
  h1: { before: '', highlight: 'Ebook shqip', after: ' dhe libra shqip online' },
  lede: 'Ku të blesh ebook në shqip, cilat librari dërgojnë libra shqip jashtë vendit, ku gjen klasikë falas dhe të ligjshëm, dhe si t’i lexosh në telefon ose Kindle.',
  sections: [
    {
      id: 'ebook',
      heading: 'Ku të blesh ebook në shqip',
      blocks: [
        { type: 'text', text: 'Zgjedhja është ende e vogël. Shumica e botuesve shqiptarë shesin vetëm libra në letër, ndaj ia vlen të dish ku të kërkosh:' },
        { type: 'list', items: [
          `**[Shtëpia e Librit, kategoria eBooks shqip](${SHTEPIA_EBOOKS}).** Kishte 22 tituj në dhjetor 2026, me romane të përkthyera dhe autorë shqiptarë. Çmimet janë në lekë.`,
          '**Direkt nga autori.** Disa autorë i shesin vetë ebook-ët, në platforma si Gumroad, Payhip ose Lulu. Kërko emrin e autorit bashkë me fjalën “ebook”.',
          `**[“${book.title}” nga Marin Dulja](${pathOf('book')}).** Libri im: një histori e vërtetë mbi mendjen njerëzore, ${BOOK_PAGES} faqe, në ${BOOK_FORMATS.join(' dhe ')}, ${book.price}.`,
        ] },
        { type: 'text', text: 'Para se të blesh, kontrollo formatin, gjuhën dhe a mund ta shkarkosh sërish nëse ndërron telefonin.' },
      ],
    },
    {
      id: 'librari',
      heading: 'Libra shqip në letër, me porosi online',
      blocks: [
        {
          type: 'table',
          head: ['Libraria', 'Çfarë gjen'],
          rows: [
            [`[Shtëpia e Librit](${SHTEPIA})`, 'Libra shqip me dërgesë në të gjithë botën, prej vitit 2007'],
            [`[Bukinist](${BUKINIST})`, 'Libra shqip dhe antikuar, me dërgesë në të gjithë botën'],
            [`[Adrion](${ADRION})`, 'Libra shqip dhe të huaj, me çmime në lekë ose euro'],
            [`[Botime Dudaj](${DUDAJ})`, 'Botuesi vetë: autorë shqiptarë, letërsi botërore, biografi dhe kujtime'],
            [`[Albas](${ALBAS})`, 'Botuesi vetë: libra për fëmijë, letërsi, tekste shkollore'],
            [`[Libraria Dukagjini](${DUKAGJINI})`, 'Letërsi shqiptare dhe botërore, nga Kosova'],
          ],
        },
        { type: 'text', text: 'Nëse jeton jashtë vendit, krahaso koston e postës para se të porositësh. Për një libër të vetëm, posta mund të kushtojë më shumë se libri. Porosit disa bashkë, ose zgjidh ebook kur ekziston.' },
      ],
    },
    {
      id: 'falas',
      heading: 'Libra shqip falas dhe të ligjshëm',
      blocks: [
        { type: 'text', text: 'Veprat e autorëve që kanë vdekur prej më shumë se 70 vjetësh zakonisht janë pronë publike, dhe mund t’i lexosh pa paguar:' },
        { type: 'list', items: [
          `**Wikisource:** [“Bagëti e Bujqësija”](${WIKISOURCE}Bag%C3%ABti_e_Bujq%C3%ABsija) dhe [“Historia e Skënderbeut”](${WIKISOURCE}Historia_e_Sk%C3%ABnderbeut) nga Naim Frashëri, si dhe [tekste të tjera në shqip](${WIKISOURCE}Main_Page/Shqip).`,
          `**Internet Archive:** mbi 3.000 [tekste të shënuara si shqip](${ARCHIVE}). I ngarkojnë përdoruesit, ndaj kontrollo të drejtat e secilit.`,
          '**Biblioteka e qytetit ose e universitetit:** pyet nëse ofrojnë edhe materiale digjitale.',
        ] },
        { type: 'text', text: 'Kujdes me faqet që premtojnë “libra shqip PDF falas” për tituj të rinj. Shpesh janë kopje pa leje, dhe disa të kërkojnë të instalosh programe të dyshimta. Edhe për autorin, në një treg kaq të vogël, çdo kopje e blerë ka peshë.' },
      ],
    },
    {
      id: 'psikologjike',
      heading: 'Libra psikologjikë në shqip',
      blocks: [
        { type: 'text', text: 'Nën këtë emër gjen tri lloje librash, dhe ia vlen të dish cilin kërkon:' },
        { type: 'list', items: [
          `**Tekste dhe studime,** për studentë e profesionistë. Shiko [psikologjinë te Shtëpia e Librit](${SHTEPIA_PSYCHOLOGY}).`,
          `**Romane psikologjike dhe vetëndihmë.** Bukinist ka një [kategori të veçantë](${BUKINIST_PSYCHOLOGY}).`,
          `**Histori të vërteta,** ku dikush tregon përvojën e vet. Këtu bën pjesë [“${book.title}”](${pathOf('book')}).`,
        ] },
      ],
    },
    {
      id: 'si-lexohet',
      heading: 'PDF apo EPUB, dhe si t’i lexosh',
      blocks: [
        {
          type: 'table',
          head: ['Formati', 'Kur e zgjedh'],
          rows: [
            ['EPUB', 'Në telefon ose lexues elektronik. Teksti përshtatet me ekranin dhe shkronjat i zmadhon'],
            ['PDF', 'Në kompjuter ose tablet, ose kur do ta printosh. Faqja mbetet gjithmonë njësoj'],
          ],
        },
        { type: 'list', items: [
          '**iPhone dhe iPad:** hape skedarin me aplikacionin Books.',
          '**Android:** ngarkoje në Google Play Books, ose përdor një lexues EPUB.',
          '**Kindle:** dërgoje me shërbimin “Send to Kindle”, që pranon EPUB dhe PDF.',
          '**Kompjuter:** PDF hapet në browser. Për EPUB, programi falas Calibre punon mirë.',
        ] },
      ],
    },
  ],
  next: {
    heading: `Fillo me “${book.title}”`,
    text: bookPage.lede,
    cta: { label: 'Lexo një fragment falas', href: `${pathOf('book')}#fragment` },
  },
  related: [
    { routeId: 'book', label: 'Libri Eksperimenti nga Marin Dulja' },
    { routeId: 'home', label: 'Rreth autorit (në anglisht)' },
  ],
};
