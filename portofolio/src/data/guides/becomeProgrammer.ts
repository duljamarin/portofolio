import { pathOf } from '../../seo/site';
import { formatMoney, mentoringPrices } from '../mentoring';
import type { Guide } from './types';

export const becomeProgrammer: Guide = {
  routeId: 'becomeProgrammer',
  h1: { before: 'Si të bëhesh ', highlight: 'programues', after: ' nga zero' },
  lede: 'Një plan i qartë për këdo që nis nga fillimi: çfarë të mësosh, në çfarë radhe, çfarë të ndërtosh dhe si të kërkosh punën e parë në Shqipëri, në Kosovë ose nga distanca.',
  sections: [
    {
      id: 'shkurt',
      heading: 'Përgjigjja e shkurtër',
      blocks: [
        { type: 'text', text: 'Zgjidh **një** gjuhë, mëso bazat, ndërto dy ose tre projekte të vërteta, vendosi në GitHub dhe fillo të aplikosh para se të ndihesh gati. Me 10 deri në 15 orë në javë, llogarit afërsisht 9 deri në 15 muaj derisa të jesh gati për intervistat e para. Është një vlerësim imi, jo një garanci: varet nga koha, nga baza që ke dhe nga tregu.' },
      ],
    },
    {
      id: 'gjuha',
      heading: 'Cilën gjuhë të zgjedhësh',
      blocks: [
        {
          type: 'table',
          head: ['Nëse të pëlqen', 'Nis me', 'Pse'],
          rows: [
            ['Faqe dhe aplikacione që shihen', 'JavaScript, pastaj React', 'E sheh rezultatin menjëherë në browser'],
            ['Sisteme për banka dhe kompani', 'Java, pastaj Spring Boot', 'Përdoret gjerësisht në sisteme të mëdha dhe të mëson mirë OOP'],
            ['Të dhëna dhe inteligjencë artificiale', 'Python', 'Sintaksë e thjeshtë dhe shumë librari'],
            ['Aplikacione për telefon', 'Kotlin ose Swift', 'Gjuhët kryesore për Android dhe iOS'],
          ],
        },
        { type: 'text', text: 'Unë punoj me Java, ndaj nuk jam krejt i paanshëm. Por gjuha e parë ka më pak rëndësi nga sa duket. Ndryshoret, kushtet, ciklet dhe funksionet janë pothuajse njësoj kudo. Gabimi i vërtetë është ta ndërrosh gjuhën çdo muaj.' },
        { type: 'text', text: 'Një këshillë praktike: hap njoftimet e punës në qytetin tënd dhe numëro cilat teknologji përsëriten. Ajo listë vlen më shumë se çdo video.' },
      ],
    },
    {
      id: 'plani',
      heading: 'Plani hap pas hapi, me Java si shembull',
      blocks: [
        { type: 'question', question: 'Muaji 1 dhe 2: bazat', answer: ['Ndryshore, kushte, cikle, metoda, vargje. Instalo JDK dhe IntelliJ IDEA dhe shkruaj kod çdo ditë, qoftë edhe 30 minuta. Programi yt i parë duket kështu:'], code: 'void main() {\n    String name = "Arta";\n    int age = 20;\n\n    if (age >= 18) {\n        IO.println(name + " mund të aplikojë.");\n    }\n}' },
        { type: 'text', text: 'Kjo formë e shkurtër punon nga Java 25 e lart. Në shumë kurse do të shohësh formën e vjetër, me `public static void main(String[] args)`. Të dyja bëjnë të njëjtën gjë.' },
        { type: 'question', question: 'Muaji 3 dhe 4: OOP dhe koleksionet', answer: ['Klasa, objekte, interface, `List`, `Map`, përjashtime. Ndërto një aplikacion në terminal, për shembull një regjistër shpenzimesh. Fillo të përdorësh Git që tani.'] },
        { type: 'question', question: 'Muaji 5 dhe 6: SQL dhe databaza', answer: ['Tabela, `SELECT`, `JOIN`, çelësa dhe indekse, me PostgreSQL. SQL e kërkon pothuajse çdo punë backend dhe shumë fillestarë e lënë pas dore.'] },
        { type: 'question', question: 'Muaji 7 deri në 9: Spring Boot', answer: ['Një REST API e plotë: krijo, lexo, ndrysho, fshi, me databazë, me hyrje të përdoruesit dhe me teste. Ky është projekti që do të tregosh në intervistë.'] },
        { type: 'question', question: 'Nga muaji 10: aplikime dhe intervista', answer: [`Vazhdo të ndërtosh, por fillo të aplikosh. Përgatitu me [20 pyetje interviste Java në shqip](${pathOf('interviewQuestions')}).`] },
      ],
    },
    {
      id: 'projektet',
      heading: 'Projekte që vlejnë për portofol',
      blocks: [
        { type: 'text', text: 'Një projekt i vetëm që punon vlen më shumë se dhjetë të kopjuara nga video. Zgjidh diçka nga jeta jote:' },
        { type: 'list', items: [
          'Rezervime për një berber ose klinikë dentare, ku dy klientë nuk marrin dot të njëjtin orar.',
          'Menaxhim shpenzimesh me lekë dhe euro, me kursin e këmbimit nga një API.',
          'Inventar për një dyqan, me njoftim kur një produkt po mbaron.',
        ] },
        { type: 'text', text: 'Shto një README që shpjegon çfarë bën projekti, si niset dhe cilin vendim teknik do ta merrje ndryshe sot. Vendose online që ta hapë kushdo me një klik.' },
      ],
    },
    {
      id: 'universitet-kurs',
      heading: 'Universitet, kurs apo vetë?',
      blocks: [
        {
          type: 'table',
          head: ['Rruga', 'Përparësia', 'Kujdes'],
          rows: [
            ['Universitet', 'Baza të forta dhe diplomë, e dobishme për disa punë dhe viza', 'Zgjat vite. Projektet duhet t’i bësh edhe vetë'],
            ['Kurs ose akademi', 'Strukturë dhe afate', 'Pyet kush jep mësim, çfarë ndërtohet dhe sa kanë gjetur punë'],
            ['Vetë', 'Pa kosto dhe me ritmin tënd', 'Kërkon disiplinë dhe dikë që ta shikojë kodin'],
          ],
        },
        { type: 'text', text: 'Rrugët mund të bashkohen. Për punën e parë, zakonisht ta kërkojnë të shpjegosh kodin tënd, cilëndo rrugë të kesh ndjekur.' },
        { type: 'text', text: 'Për të nisur falas: [dev.java](https://dev.java/learn/) nga Oracle, [kursi MOOC i Universitetit të Helsinkit](https://java-programming.mooc.fi/) dhe [guidat zyrtare të Spring](https://spring.io/guides). Janë në anglisht, dhe kjo është pjesë e përgatitjes: dokumentacioni që do të lexosh në punë është pothuajse gjithmonë në anglisht.' },
      ],
    },
    {
      id: 'ai',
      heading: 'A ia vlen ende, me inteligjencën artificiale?',
      blocks: [
        { type: 'text', text: 'Po, por ka ndryshuar çfarë pritet nga një junior. Mjetet e AI shkruajnë shpejt kod të thjeshtë. Dikush duhet ta kuptojë, ta kontrollojë dhe të përgjigjet kur nuk punon.' },
        { type: 'text', text: 'Kur mëson, përdore si mësues, jo si zëvendësues. Kërkoji të të shpjegojë një gabim, pastaj shkruaje zgjidhjen vetë. Nëse nuk e shpjegon dot një rresht të projektit tënd, ai rresht do të dalë në intervistë.' },
      ],
    },
    {
      id: 'puna-e-pare',
      heading: 'Si të gjesh punën e parë',
      blocks: [
        { type: 'list', ordered: true, items: [
          'CV me një faqe: projektet lart, me lidhje që hapen.',
          'Profil në LinkedIn në anglisht, me teknologjitë që përdor.',
          'Apliko edhe kur plotëson vetëm gjysmën e kërkesave. Njoftimet përshkruajnë kandidatin ideal.',
          'Kërko edhe praktika mësimore, dhe pyet për kohëzgjatjen, pagesën dhe kush do të jetë mentori yt.',
          'Pas çdo interviste, shkruaj pyetjet që nuk i dite. Ajo është lista e studimit për javën tjetër.',
        ] },
        { type: 'text', text: `Për të ditur çfarë të presësh nga ana financiare, lexo [sa është paga e programuesit në Shqipëri](${pathOf('programmerSalary')}).` },
      ],
    },
  ],
  next: {
    heading: 'Nuk e di nga t’ia nisësh?',
    text: `Seanca e parë e trajnimit 1:1 është falas. Flasim për qëllimin tënd dhe merr një plan studimi të ndërtuar për ty. Nëse vazhdon, një orë kushton ${formatMoney(mentoringPrices.training.local)} (${formatMoney(mentoringPrices.training.main)}).`,
    cta: { label: 'Rezervo seancën falas', href: `${pathOf('mentoringSq')}#book` },
  },
  related: [
    { routeId: 'interviewQuestions', label: '20 pyetje interviste Java, me përgjigje' },
    { routeId: 'programmerSalary', label: 'Paga e programuesit në Shqipëri' },
    { routeId: 'mentoringSq', label: 'Mentorim Java, një me një' },
  ],
};
