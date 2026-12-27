import { pathOf } from '../../seo/site';
import { MOCK_MINUTES, formatMoney, mentoringPrices } from '../mentoring';
import type { Guide } from './types';

export const interviewQuestions: Guide = {
  routeId: 'interviewQuestions',
  h1: { before: 'Pyetje interviste ', highlight: 'Java', after: ', me përgjigje' },
  lede: '20 pyetje që dalin shpesh në intervistat teknike për Java dhe Spring Boot, me përgjigje të shkurtra që mund t’i thuash me zë. Termat teknikë i kam lënë në anglisht, sepse ashtu do t’i dëgjosh edhe në intervistë.',
  sections: [
    {
      id: 'si-te-pergjigjesh',
      heading: 'Si të përgjigjesh',
      blocks: [
        { type: 'text', text: 'Shumë kandidatë e dinë përgjigjen, por nuk e shpjegojnë dot. Përdor këtë radhë:' },
        { type: 'list', ordered: true, items: [
          '**Përkufizimi**, me një fjali.',
          '**Arsyeja:** cilin problem zgjidh.',
          '**Një shembull** nga një projekt yti, qoftë edhe projekt universiteti.',
          '**Kufizimi:** kur nuk do ta përdorje.',
        ] },
        { type: 'text', text: 'Pika e katërt bën diferencën. Tregon se e ke përdorur vërtet, jo vetëm e ke lexuar. Dhe nëse nuk e di një përgjigje, thuaje hapur dhe shpjego si do ta gjeje.' },
      ],
    },
    {
      id: 'java-baza',
      heading: 'Bazat e Java dhe OOP',
      blocks: [
        { type: 'question', question: '1. Cili është ndryshimi mes == dhe equals()?', answer: [
          '`==` te objektet krahason referencat: a janë i njëjti objekt në memorie. `equals()` krahason përmbajtjen, nëse klasa e ka mbishkruar. Te tipat primitivë, `==` krahason vlerën.',
        ], code: 'String a = new String("java");\nString b = new String("java");\n\na == b;       // false: dy objekte të ndryshme\na.equals(b);  // true: e njëjta përmbajtje' },
        { type: 'question', question: '2. Pse duhet të mbishkruash hashCode() kur mbishkruan equals()?', answer: [
          'Sepse dy objekte të barabarta duhet të kenë të njëjtin hash code. `HashMap` dhe `HashSet` e përdorin hash-in për të gjetur vendin e objektit. Nëse mbishkruan vetëm `equals()`, objekti mund të jetë në `HashSet` dhe `contains()` të kthejë `false`.',
          'Një `record` i gjeneron të dyja vetë.',
        ] },
        { type: 'question', question: '3. Pse String është immutable?', answer: [
          'Vlera e një `String` nuk ndryshon pasi krijohet. Kjo lejon ripërdorimin e teksteve në String pool, i bën të sigurta mes thread-eve dhe të besueshme si çelësa në `HashMap`.',
          'Kufizimi: bashkimi me `+` brenda një cikli krijon shumë objekte. Aty përdor `StringBuilder`.',
        ] },
        { type: 'question', question: '4. Kur përdor interface dhe kur abstract class?', answer: [
          'Interface përshkruan çfarë di të bëjë një klasë, dhe një klasë mund të implementojë shumë prej tyre. Abstract class mban edhe gjendje dhe kod të përbashkët, por mund të trashëgosh vetëm një.',
          'Unë do të nisja me interface. Kaloj te abstract class vetëm kur disa klasa ndajnë fusha dhe logjikë të njëjtë.',
        ] },
        { type: 'question', question: '5. Cilat janë katër parimet e OOP?', answer: [
          '**Encapsulation:** fsheh gjendjen dhe e ndryshon vetëm me metoda. **Inheritance:** një klasë merr sjelljen e një tjetre. **Polymorphism:** e njëjta thirrje sillet ndryshe sipas objektit. **Abstraction:** tregon çfarë bën diçka, jo si e bën.',
          'Mos i thuaj vetëm si listë. Jep një shembull: `PaymentMethod` si interface, me `CardPayment` dhe `CashPayment` si implementime.',
        ] },
        { type: 'question', question: '6. Cili është ndryshimi mes final, finally dhe finalize?', answer: [
          '`final` ndalon ndryshimin: e një ndryshoreje, e mbishkrimit të një metode ose e trashëgimit të një klase. `finally` është blloku që ekzekutohet pas `try`, me ose pa gabim. `finalize()` ishte një metodë para garbage collection, sot është deprecated dhe nuk duhet përdorur.',
        ] },
      ],
    },
    {
      id: 'koleksionet',
      heading: 'Koleksionet, përjashtimet dhe streams',
      blocks: [
        { type: 'question', question: '7. ArrayList apo LinkedList?', answer: [
          '`ArrayList` pothuajse gjithmonë. Leximi me indeks është O(1) dhe elementet rrinë pranë njëri-tjetrit në memorie. `LinkedList` duhet të kalojë element pas elementi për të gjetur një pozicion. Edhe për një radhë, zakonisht `ArrayDeque` është zgjedhje më e mirë.',
        ] },
        { type: 'question', question: '8. Si funksionon HashMap?', answer: [
          'Llogarit hash-in e çelësit dhe me të zgjedh një bucket në një varg të brendshëm. Nëse dy çelësa bien në të njëjtin bucket, i dallon me `equals()`. Kërkimi është mesatarisht O(1).',
          'Që nga Java 8, një bucket me shumë elemente kthehet nga listë në pemë, që rasti më i keq të jetë O(log n). `HashMap` nuk është thread-safe. Për disa thread-e përdor `ConcurrentHashMap`.',
        ] },
        { type: 'question', question: '9. Çfarë janë checked dhe unchecked exceptions?', answer: [
          'Checked, si `IOException`, kontrollohen nga kompilatori: duhet t’i kapësh ose t’i deklarosh me `throws`. Unchecked trashëgojnë `RuntimeException`, si `NullPointerException`, dhe zakonisht tregojnë një gabim në kod.',
          'Pyetja që vjen pas: si ndikojnë te `@Transactional`? Shiko pyetjen 15.',
        ] },
        { type: 'question', question: '10. Cili është ndryshimi mes map() dhe flatMap()?', answer: [
          '`map()` kthen një element në një element tjetër. `flatMap()` kthen çdo element në një stream dhe i bashkon të gjithë në një të vetëm.',
        ], code: 'List<String> emails = orders.stream()\n    .map(Order::customerEmail)\n    .toList();\n\nList<Item> items = orders.stream()\n    .flatMap(order -> order.items().stream())\n    .toList();' },
        { type: 'question', question: '11. Pse ekziston Optional?', answer: [
          'Për të thënë qartë se një metodë mund të mos kthejë rezultat. Përdore si tip kthimi. Mos e përdor si fushë të një entiteti ose si parametër, dhe mos thirr `get()` pa kontroll: `orElseThrow()` e tregon më mirë qëllimin.',
        ] },
        { type: 'question', question: '12. Çfarë është një race condition?', answer: [
          'Kur rezultati varet nga radha në të cilën punojnë dy ose më shumë thread-e. Shembulli klasik është `counter++`: duket si një hap, por janë tre (lexo, shto, shkruaj). Zgjidhje: `AtomicInteger`, `synchronized`, ose më mirë, mos e ndaj gjendjen mes thread-eve.',
          '`volatile` nuk mjafton këtu. Garanton që thread-et shohin vlerën e fundit, por nuk i bën tre hapat një të vetëm.',
        ] },
      ],
    },
    {
      id: 'spring-boot',
      heading: 'Pyetje për Spring Boot',
      blocks: [
        { type: 'question', question: '13. Çfarë është dependency injection?', answer: [
          'Klasa nuk i krijon vetë objektet që i duhen, i merr nga jashtë. Spring i krijon (beans) dhe i lidh me njëra-tjetrën. Kështu, në teste mund të vendosësh një implementim tjetër.',
          'Prefero constructor injection: fushat mund të jenë `final` dhe varësitë shihen menjëherë.',
        ] },
        { type: 'question', question: '14. Çfarë shton Spring Boot mbi Spring?', answer: [
          'Auto-configuration, starters me versione që përputhen, dhe një server të integruar. Spring Boot shikon çfarë ke në classpath dhe konfiguron vlera të arsyeshme, të cilat mund t’i ndryshosh.',
        ] },
        { type: 'question', question: '15. Çfarë bën @Transactional?', answer: [
          'Spring vendos një proxy rreth bean-it. Proxy hap transaksionin para metodës dhe bën commit ose rollback pas saj. Si parazgjedhje, rollback bëhet vetëm për unchecked exceptions.',
          `Kurthi i njohur: nëse e thërret metodën nga e njëjta klasë, proxy anashkalohet dhe transaksioni nuk hapet. E kam shpjeguar me kod te [7 arsyet pse @Transactional nuk punon](${pathOf('transactional')}) (në anglisht).`,
        ] },
        { type: 'question', question: '16. Cili është ndryshimi mes @Component dhe @Bean?', answer: [
          '`@Component` vendoset mbi klasën tënde dhe Spring e gjen vetë. `@Bean` vendoset mbi një metodë në një klasë `@Configuration`, dhe e përdor kur klasa vjen nga një librari ose kur krijimi kërkon logjikë.',
        ] },
        { type: 'question', question: '17. PUT, PATCH apo POST?', answer: [
          '`POST` zakonisht krijon një burim të ri dhe, nëse e dërgon dy herë, mund të krijojë dy. `PUT` zëvendëson burimin dhe është idempotent: dy thirrje japin të njëjtin rezultat. `PATCH` ndryshon vetëm një pjesë.',
        ] },
      ],
    },
    {
      id: 'databaza',
      heading: 'JPA dhe SQL',
      blocks: [
        { type: 'question', question: '18. Çfarë është problemi N+1?', answer: [
          'Një query merr 100 porosi, pastaj për çdo porosi niset një query tjetër për klientin. Gjithsej 101 query në vend të një ose dy. E sheh duke ndezur logun e SQL.',
          'E zgjidh me `join fetch`, me `@EntityGraph`, ose me një DTO që merr vetëm kolonat që të duhen.',
        ], code: '@Query("select o from Order o join fetch o.customer")\nList<Order> findAllWithCustomer();' },
        { type: 'question', question: '19. Çfarë bën një indeks dhe pse nuk vendosim kudo?', answer: [
          'Indeksi e gjen rreshtin pa lexuar gjithë tabelën, si treguesi i një libri. Por zë vend dhe ngadalëson `INSERT`, `UPDATE` dhe `DELETE`, sepse duhet përditësuar edhe ai. Vendose te kolonat që i përdor shpesh në `WHERE` dhe `JOIN`, dhe kontrollo me `EXPLAIN` nëse përdoret.',
        ] },
        { type: 'question', question: '20. INNER JOIN apo LEFT JOIN?', answer: [
          '`INNER JOIN` kthen vetëm rreshtat që kanë përputhje në të dyja tabelat. `LEFT JOIN` kthen të gjithë rreshtat e tabelës së majtë, me `NULL` ku nuk ka përputhje. Shembull: klientët që nuk kanë bërë asnjë porosi gjenden me `LEFT JOIN` dhe `WHERE orders.id IS NULL`.',
        ] },
      ],
    },
    {
      id: 'para-intervistes',
      heading: 'Një javë para intervistës',
      blocks: [
        { type: 'list', items: [
          'Përgjigju këtyre pyetjeve **me zë**, jo me mendje. Regjistrohu dhe dëgjoje veten.',
          'Përgatit dy projekte që i shpjegon në dy minuta: problemi, zgjidhja jote, çfarë do të ndryshoje.',
          'Shkruaj kod pa ndihmën e IDE-së për gjysmë ore në ditë.',
          'Lexo njoftimin e punës dhe shëno çdo teknologji që nuk e njeh.',
          'Përgatit dy pyetje për ata: si bëhet code review dhe si duken tre muajt e parë.',
        ] },
      ],
    },
  ],
  next: {
    heading: 'Provoje para se të jetë e vërtetë',
    text: `Bëj me ty një intervistë provë për Java dhe Spring Boot, online, për ${MOCK_MINUTES} minuta. Pas saj merr me shkrim pikat e forta dhe mangësitë. Çmimi është ${formatMoney(mentoringPrices.mock.local)} (${formatMoney(mentoringPrices.mock.main)}).`,
    cta: { label: 'Shiko si funksionon', href: pathOf('mentoringSq') },
  },
  related: [
    { routeId: 'becomeProgrammer', label: 'Si të bëhesh programues nga zero' },
    { routeId: 'programmerSalary', label: 'Paga e programuesit në Shqipëri' },
    { routeId: 'mentoringSq', label: 'Mentorim Java, një me një' },
  ],
};
