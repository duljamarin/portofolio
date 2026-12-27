import { pathOf } from '../../seo/site';
import { MOCK_MINUTES, formatMoney, mentoringPrices } from '../mentoring';
import type { Guide } from './types';

/** English version of interviewQuestions.ts: keep both in step. */
export const interviewQuestionsEn: Guide = {
  routeId: 'interviewQuestionsEn',
  h1: { before: '', highlight: 'Java', after: ' interview questions, with answers' },
  lede: '20 questions that often come up in Java and Spring Boot technical interviews, with answers short enough to say out loud. Each one goes past the definition, to the reason and the trade-off.',
  sections: [
    {
      id: 'how-to-answer',
      heading: 'How to answer',
      blocks: [
        { type: 'text', text: 'Many candidates know the answer but cannot explain it. Use this order:' },
        { type: 'list', ordered: true, items: [
          '**The definition**, in one sentence.',
          '**The reason:** which problem it solves.',
          '**An example** from a project of yours, even a university one.',
          '**The limit:** when you would not use it.',
        ] },
        { type: 'text', text: 'The fourth point makes the difference. It shows that you have used the thing, not only read about it. And if you do not know an answer, say so and explain how you would find it.' },
      ],
    },
    {
      id: 'java-basics',
      heading: 'Java basics and OOP',
      blocks: [
        { type: 'question', question: '1. What is the difference between == and equals()?', answer: [
          'On objects, `==` compares references: are they the same object in memory? `equals()` compares content, if the class overrides it. On primitive types, `==` compares the value.',
        ], code: 'String a = new String("java");\nString b = new String("java");\n\na == b;       // false: two different objects\na.equals(b);  // true: the same content' },
        { type: 'question', question: '2. Why must you override hashCode() when you override equals()?', answer: [
          'Because equal objects must have the same hash code. `HashMap` and `HashSet` use the hash to find where an object is stored. If you override only `equals()`, an object can be in the `HashSet` while `contains()` returns `false`.',
          'A `record` generates both for you.',
        ] },
        { type: 'question', question: '3. Why is String immutable?', answer: [
          'The value of a `String` never changes after it is created. That allows texts to be reused in the String pool, makes them safe to share between threads, and makes them reliable keys in a `HashMap`.',
          'The limit: joining with `+` inside a loop creates many objects. Use `StringBuilder` there.',
        ] },
        { type: 'question', question: '4. When do you use an interface and when an abstract class?', answer: [
          'An interface describes what a class can do, and a class can implement many of them. An abstract class also holds state and shared code, but you can extend only one.',
          'I would start with an interface. I move to an abstract class only when several classes share the same fields and logic.',
        ] },
        { type: 'question', question: '5. What are the four principles of OOP?', answer: [
          '**Encapsulation:** hide the state and change it only through methods. **Inheritance:** a class takes the behaviour of another. **Polymorphism:** the same call behaves differently depending on the object. **Abstraction:** show what something does, not how.',
          'Do not just recite the list. Give an example: `PaymentMethod` as an interface, with `CardPayment` and `CashPayment` as implementations.',
        ] },
        { type: 'question', question: '6. What is the difference between final, finally and finalize?', answer: [
          '`final` prevents change: of a variable, of a method being overridden, or of a class being extended. `finally` is the block that runs after `try`, with or without an error. `finalize()` was a method called before garbage collection. It is deprecated and should not be used.',
        ] },
      ],
    },
    {
      id: 'collections',
      heading: 'Collections, exceptions and streams',
      blocks: [
        { type: 'question', question: '7. ArrayList or LinkedList?', answer: [
          '`ArrayList`, almost always. Reading by index is O(1) and the elements sit next to each other in memory. `LinkedList` has to walk element by element to reach a position. Even for a queue, `ArrayDeque` is usually the better choice.',
        ] },
        { type: 'question', question: '8. How does HashMap work?', answer: [
          'It computes the hash of the key and uses it to pick a bucket in an internal array. If two keys land in the same bucket, `equals()` tells them apart. A lookup is O(1) on average.',
          'Since Java 8, a bucket with many entries turns from a list into a tree, so the worst case is O(log n). `HashMap` is not thread-safe. With several threads, use `ConcurrentHashMap`.',
        ] },
        { type: 'question', question: '9. What are checked and unchecked exceptions?', answer: [
          'Checked exceptions, such as `IOException`, are enforced by the compiler: you catch them or declare them with `throws`. Unchecked ones extend `RuntimeException`, such as `NullPointerException`, and usually point to a bug in the code.',
          'The follow-up: how do they affect `@Transactional`? See question 15.',
        ] },
        { type: 'question', question: '10. What is the difference between map() and flatMap()?', answer: [
          '`map()` turns one element into one other element. `flatMap()` turns each element into a stream and joins them all into a single one.',
        ], code: 'List<String> emails = orders.stream()\n    .map(Order::customerEmail)\n    .toList();\n\nList<Item> items = orders.stream()\n    .flatMap(order -> order.items().stream())\n    .toList();' },
        { type: 'question', question: '11. Why does Optional exist?', answer: [
          'To say clearly that a method may return no result. Use it as a return type. Do not use it as an entity field or a parameter, and do not call `get()` without a check: `orElseThrow()` shows the intent better.',
        ] },
        { type: 'question', question: '12. What is a race condition?', answer: [
          'When the result depends on the order in which two or more threads run. The classic example is `counter++`: it looks like one step but it is three (read, add, write). Fix it with `AtomicInteger`, with `synchronized`, or better, by not sharing the state between threads.',
          '`volatile` is not enough here. It guarantees that threads see the latest value, but it does not make the three steps one.',
        ] },
      ],
    },
    {
      id: 'spring-boot',
      heading: 'Spring Boot questions',
      blocks: [
        { type: 'question', question: '13. What is dependency injection?', answer: [
          'A class does not create the objects it needs, it receives them from outside. Spring creates them (beans) and connects them. In a test you can then pass in a different implementation.',
          'Prefer constructor injection: the fields can be `final` and the dependencies are visible at once.',
        ] },
        { type: 'question', question: '14. What does Spring Boot add to Spring?', answer: [
          'Auto-configuration, starters with versions that work together, and an embedded server. Spring Boot looks at what is on the classpath and sets sensible defaults, which you can override.',
        ] },
        { type: 'question', question: '15. What does @Transactional do?', answer: [
          'Spring puts a proxy around the bean. The proxy opens the transaction before the method and commits or rolls back after it. By default, only unchecked exceptions roll back.',
          `The well-known trap: if you call the method from the same class, the proxy is skipped and no transaction starts. I explain it with code in [7 reasons why @Transactional does not work](${pathOf('transactional')}).`,
        ] },
        { type: 'question', question: '16. What is the difference between @Component and @Bean?', answer: [
          '`@Component` goes on your own class and Spring finds it by itself. `@Bean` goes on a method in a `@Configuration` class. Use it when the class comes from a library or when creating the object needs logic.',
        ] },
        { type: 'question', question: '17. PUT, PATCH or POST?', answer: [
          '`POST` usually creates a new resource, and sending it twice can create two. `PUT` replaces the resource and is idempotent: two calls give the same result. `PATCH` changes only a part.',
        ] },
      ],
    },
    {
      id: 'database',
      heading: 'JPA and SQL',
      blocks: [
        { type: 'question', question: '18. What is the N+1 problem?', answer: [
          'One query loads 100 orders, then one more query runs per order to load its customer. That is 101 queries instead of one or two. You see it by turning on the SQL log.',
          'Fix it with `join fetch`, with `@EntityGraph`, or with a DTO that selects only the columns you need.',
        ], code: '@Query("select o from Order o join fetch o.customer")\nList<Order> findAllWithCustomer();' },
        { type: 'question', question: '19. What does an index do, and why not put one everywhere?', answer: [
          'An index finds the row without reading the whole table, like the index of a book. But it takes space and slows down `INSERT`, `UPDATE` and `DELETE`, because it has to be updated too. Put it on columns you often use in `WHERE` and `JOIN`, and check with `EXPLAIN` that it is used.',
        ] },
        { type: 'question', question: '20. INNER JOIN or LEFT JOIN?', answer: [
          '`INNER JOIN` returns only the rows that match in both tables. `LEFT JOIN` returns every row of the left table, with `NULL` where nothing matches. Example: you find customers without any order with a `LEFT JOIN` and `WHERE orders.id IS NULL`.',
        ] },
      ],
    },
    {
      id: 'week-before',
      heading: 'The week before the interview',
      blocks: [
        { type: 'list', items: [
          'Answer these questions **out loud**, not in your head. Record yourself and listen.',
          'Prepare two projects you can explain in two minutes: the problem, your solution, what you would change.',
          'Write code without the help of an IDE for half an hour a day.',
          'Read the job ad and mark every technology you do not know.',
          'Prepare two questions for them: how code review works and what the first three months look like.',
        ] },
      ],
    },
  ],
  next: {
    heading: 'Try it before it counts',
    text: `I run mock interviews for Java and Spring Boot, online, ${MOCK_MINUTES} minutes long. Afterwards you get your strengths and gaps in writing. The price is ${formatMoney(mentoringPrices.mock.main)}.`,
    cta: { label: 'See how it works', href: pathOf('mentoring') },
  },
  related: [
    { routeId: 'transactional', label: 'Spring @Transactional not working: 7 causes' },
    { routeId: 'becomeProgrammerEn', label: 'How to become a programmer in Albania' },
    { routeId: 'mentoring', label: 'Java mentoring, one to one' },
  ],
};
