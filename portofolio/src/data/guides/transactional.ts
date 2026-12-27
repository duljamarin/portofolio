import { guide as javaGuide } from '../publications';
import type { Guide } from './types';

export const transactional: Guide = {
  routeId: 'transactional',
  h1: { before: 'Spring ', highlight: '@Transactional', after: ' not working' },
  lede: 'The annotation is there, the data is still half saved. Almost every case is one of seven causes, and most of them come from one fact: @Transactional works through a proxy.',
  sections: [
    {
      id: 'quick-check',
      heading: 'Find your cause in one minute',
      blocks: [
        {
          type: 'table',
          head: ['What you see', 'Likely cause'],
          rows: [
            ['No transaction starts when another method of the same class calls it', '[Self-invocation](#self-invocation)'],
            ['An exception is thrown but the data is committed', '[Checked exception](#checked-exception) or [caught exception](#caught-exception)'],
            ['`UnexpectedRollbackException` at the end', '[Caught exception in an inner method](#caught-exception)'],
            ['Nothing happens on a private or final method', '[The proxy cannot override it](#private-final)'],
            ['Work in another thread is not rolled back', '[Transactions are bound to a thread](#threads)'],
            ['It never works, on any method', '[Not a Spring bean](#not-a-bean) or [wrong transaction manager](#wrong-manager)'],
          ],
        },
        { type: 'text', text: 'Before you change code, look at what Spring really does. Turn on the transaction log and call the method once:' },
        { type: 'code', code: 'logging.level.org.springframework.transaction.interceptor=TRACE\nlogging.level.org.springframework.orm.jpa.JpaTransactionManager=DEBUG' },
        { type: 'text', text: 'You should see `Getting transaction for [...]` when the method starts and `Completing transaction for [...]` when it ends. If the first line is missing, the proxy was never called. If both lines are there but the data stayed, the problem is the rollback rule.' },
        { type: 'text', text: 'You can also ask directly, inside the method: `TransactionSynchronizationManager.isActualTransactionActive()` returns `true` only when a real transaction is open.' },
      ],
    },
    {
      id: 'self-invocation',
      heading: '1. Self-invocation: the method is called from the same class',
      blocks: [
        { type: 'text', text: 'This is the most common cause. Spring wraps your bean in a proxy, and the proxy opens the transaction. A call through `this` stays inside the object and never touches the proxy.' },
        { type: 'code', code: '@Service\npublic class OrderService {\n\n    public void importOrders(List<Order> orders) {\n        orders.forEach(this::saveOrder); // no proxy, no transaction\n    }\n\n    @Transactional\n    public void saveOrder(Order order) {\n        orderRepository.save(order);\n        stockRepository.decrease(order.productId(), order.quantity());\n    }\n}' },
        { type: 'text', text: 'The cleanest fix is to move the transactional method to its own bean, so the call has to go through the proxy:' },
        { type: 'code', code: '@Service\npublic class OrderImporter {\n\n    private final OrderService orderService;\n\n    public OrderImporter(OrderService orderService) {\n        this.orderService = orderService;\n    }\n\n    public void importOrders(List<Order> orders) {\n        orders.forEach(orderService::saveOrder); // one transaction per order\n    }\n}' },
        { type: 'text', text: 'If a second class feels like too much, use `TransactionTemplate` and make the boundary visible:' },
        { type: 'code', code: 'orders.forEach(order ->\n    transactionTemplate.executeWithoutResult(status -> saveOrder(order)));' },
        { type: 'text', text: 'Putting `@Transactional` on `importOrders` also starts a transaction, but it changes the meaning: now one bad order rolls back the whole import. Decide which behaviour you want first.' },
      ],
    },
    {
      id: 'checked-exception',
      heading: '2. A checked exception does not roll back',
      blocks: [
        { type: 'text', text: 'By default Spring rolls back on `RuntimeException` and `Error`. A checked exception, such as `IOException`, leaves the method and the transaction still **commits**.' },
        { type: 'code', code: '@Transactional\npublic void registerInvoice(Invoice invoice) throws IOException {\n    invoiceRepository.save(invoice);\n    pdfStorage.upload(invoice); // throws IOException: the invoice stays saved\n}' },
        { type: 'text', text: 'Name the exceptions that must roll back:' },
        { type: 'code', code: '@Transactional(rollbackFor = Exception.class)' },
        { type: 'text', text: 'From Spring Framework 6.2 you can change the default for the whole application with `@EnableTransactionManagement(rollbackOn = RollbackOn.ALL_EXCEPTIONS)`. That is worth it in Kotlin projects, where the compiler does not separate checked from unchecked exceptions and this bug is easy to miss.' },
      ],
    },
    {
      id: 'caught-exception',
      heading: '3. The exception is caught before the proxy sees it',
      blocks: [
        { type: 'text', text: 'The proxy decides to roll back when an exception leaves the method. If you catch it and only log it, the method ends normally and the transaction commits.' },
        { type: 'code', code: '@Transactional\npublic void transfer(Transfer transfer) {\n    try {\n        accounts.withdraw(transfer);\n        accounts.deposit(transfer);\n    } catch (RuntimeException exception) {\n        log.error("Transfer failed", exception); // committed anyway\n    }\n}' },
        { type: 'text', text: 'Let the exception go up, or rethrow it after logging. If you must return normally, mark the transaction yourself with `TransactionAspectSupport.currentTransactionStatus().setRollbackOnly()`.' },
        { type: 'text', text: 'The opposite surprise has the same root. When an inner `@Transactional` method on another bean throws, it marks the shared transaction as rollback-only. If the outer method catches that exception and carries on, the commit fails at the end with `UnexpectedRollbackException`. Use `Propagation.REQUIRES_NEW` on the inner method only if its work should really succeed or fail on its own. Note that it takes a second database connection while the first one waits.' },
      ],
    },
    {
      id: 'private-final',
      heading: '4. The method is private, final or static',
      blocks: [
        { type: 'text', text: 'A class-based proxy is a subclass of your bean, so it can only add behaviour to methods it can override. On a private, final or static method the annotation is silently ignored.' },
        { type: 'list', items: [
          '**Spring 6 and later:** public, protected and package-visible methods work with class-based proxies.',
          '**Interface-based proxies:** the method must be public and declared in the interface.',
          '**Kotlin:** classes and methods are final by default. The `kotlin-spring` compiler plugin opens Spring classes for you. Projects from start.spring.io include it, hand-made builds often do not.',
        ] },
      ],
    },
    {
      id: 'not-a-bean',
      heading: '5. The object is not a Spring bean',
      blocks: [
        { type: 'text', text: 'If you create the object with `new`, there is no proxy and the annotation is only a comment. The same goes for a call from the constructor or from `@PostConstruct`: the bean is still being built and the proxy is not around it yet.' },
        { type: 'text', text: 'Inject the bean instead of creating it. For work at startup, use an `ApplicationRunner` or a listener for `ApplicationReadyEvent` that calls the transactional method on another bean.' },
      ],
    },
    {
      id: 'threads',
      heading: '6. The work runs in another thread',
      blocks: [
        { type: 'text', text: 'With the usual transaction managers, the transaction is stored in a `ThreadLocal`. Code inside `CompletableFuture.runAsync`, a parallel stream or an `@Async` method does not see it. It runs outside the transaction, commits on its own, and cannot be rolled back by the caller.' },
        { type: 'text', text: 'Keep the database work in one thread. If the other task should start only after the data is safe, for example sending an email, publish an event and handle it after the commit:' },
        { type: 'code', code: '@TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)\npublic void sendConfirmation(OrderSaved event) {\n    mailer.sendConfirmation(event.orderId());\n}' },
      ],
    },
    {
      id: 'wrong-manager',
      heading: '7. Wrong transaction manager, or the wrong import',
      blocks: [
        { type: 'text', text: 'With two data sources you have two transaction managers. `@Transactional` uses the primary one, so writes to the second database are not covered. Name it:' },
        { type: 'code', code: '@Transactional(transactionManager = "reportingTransactionManager")' },
        { type: 'text', text: 'Check the import too. Spring supports `jakarta.transaction.Transactional`, but its attributes are different: `rollbackOn` instead of `rollbackFor`, and no `readOnly`. Use `org.springframework.transaction.annotation.Transactional` and stay with one.' },
        { type: 'text', text: 'Finally, the storage has to support transactions. A MySQL table on the MyISAM engine ignores rollback, whatever Spring does.' },
      ],
    },
    {
      id: 'test',
      heading: 'Prove the fix with a test',
      blocks: [
        { type: 'text', text: 'Do not put `@Transactional` on this test. The test would open its own transaction, roll everything back, and hide the bug you are looking for.' },
        { type: 'code', code: '@SpringBootTest\nclass OrderServiceTest {\n\n    @Autowired OrderService orderService;\n    @Autowired OrderRepository orderRepository;\n\n    @Test\n    void savesNothingWhenStockIsMissing() {\n        Order order = orderForProductWithoutStock();\n\n        assertThrows(OutOfStockException.class, () -> orderService.saveOrder(order));\n\n        assertEquals(0, orderRepository.count());\n    }\n}' },
      ],
    },
    {
      id: 'interview',
      heading: 'How to explain it in an interview',
      blocks: [
        { type: 'text', text: 'Interviewers like this topic because it shows whether you know what the annotation does. A short answer that works:' },
        { type: 'text', text: '**“Spring puts a proxy around the bean. The proxy opens the transaction before my method and commits or rolls back after it. So the call must come from outside the bean, and the exception must leave the method. By default only unchecked exceptions roll back.”**' },
        { type: 'text', text: 'Expect the follow-up: “What happens if I call it from the same class?” You now have the answer. For the exact rules, see the [Spring reference documentation](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html).' },
      ],
    },
  ],
  next: {
    heading: 'Can you explain the rest out loud?',
    text: javaGuide.sample.text,
    cta: { label: `${javaGuide.sample.cta} for free`, href: javaGuide.sample.href },
  },
  related: [
    { routeId: 'mentoring', label: 'Java mock interviews and 1:1 Spring Boot training' },
    { routeId: 'freelance', label: 'Hire me for a Spring Boot project' },
  ],
};

