// Everything sold or given away on Gumroad. The Books section reads only this file.

export const gumroadUrl = 'https://marindulja.gumroad.com/';

export const guide = {
  heading: 'You know Java. Can you explain it out loud?',
  intro:
    'I sat in 50+ interviews as the candidate, and English is not my first language. So I wrote the answers I would give today: short, simple, and with the trade-off.',
  full: {
    title: 'Explain It Out Loud: 200 Java Interview Questions',
    text: 'Java, Spring Boot, JPA, SQL, design patterns and system design, plus 12 bugs to find and explain. PDF and EPUB.',
    cover: { src: '/explain-it-out-loud-200.webp', width: 1280, height: 720, alt: 'Cover of Explain It Out Loud, 200 Java backend interview questions' },
    price: '€19',
    /** Launch offer. The page goes back to the full price by itself after `lastDay`. */
    launch: { price: '€13', lastDay: '2027-01-22', note: 'for the first 10 readers, until 22 January.' },
    cta: 'Get the guide',
    href: `${gumroadUrl}l/wbogi`,
  },
  sample: {
    title: '20 Java Interview Questions, Explained Out Loud',
    text: '20 of the 200 questions from the guide. Every answer has the trade-off and a common mistake.',
    cover: { src: '/explain-it-out-loud-sample-20.webp', width: 1280, height: 720, alt: 'Cover of the free sample with 20 questions' },
    price: 'Free',
    note: 'PDF and EPUB.',
    cta: 'Read 20 answers',
    href: `${gumroadUrl}l/bafdyh`,
  },
};

/** The book page is in Albanian, like the book. */
export const book = {
  title: 'Eksperimenti',
  text: 'Rrëfimi tronditës i një udhëtimi përmes mjegullës së realitetit dhe mendjes njerëzore. Një histori e vërtetë.',
  cover: { src: '/eksperimenti.webp', width: 633, height: 973, alt: 'Kopertina e librit Eksperimenti nga Marin Dulja' },
  price: '10 €',
  cta: 'Lexo librin',
  href: `${gumroadUrl}l/nzlxz`,
  note: 'My first book. In Albanian, 91 pages, PDF and EPUB.',
  /** Checked on Gumroad on 24 December 2026. */
  rating: { value: '5.0', stars: 5, count: 11 },
  /** Verified buyers on Gumroad, quoted as written. */
  reviews: [
    'Eshte nje liber interesant, qe te ben te mendosh thelle.',
    'E pergezoj autorin per menyren teper te natyrshme dhe te çilter te shpalosjes se ngjarjes dhe ndjesive te personazhit.',
    'Ky liber tregon nje pjekuri dhe shkalle guximi qytetar!',
    '‘Eksperimenti’ eshte nje rrefim i GUXIMSHEM per te cilin jam shume mirenjohese.',
    'Sugjeroj kedo qe ta lexoj me vemendje.',
  ],
};
