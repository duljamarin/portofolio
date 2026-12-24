// "How I build" animation: copy, diagram geometry and timeline.
// SOURCE OF TRUTH: one clock (seconds). LEGS says when a packet travels between two
// nodes; every arrival, lit node, line and progress bar is derived from it.

export type NodeId = 'client' | 'gateway' | 'a' | 'db' | 'queue' | 'b' | 'c';
export type LegId = 'client-gateway' | 'gateway-a' | 'a-db' | 'a-queue' | 'queue-b' | 'queue-c';

type Point = readonly [number, number];
export type Geometry = { width: number; height: number; nodeW: number; nodeH: number; at: Record<NodeId, Point> };

export const WIDE: Geometry = {
  width: 1200, height: 400, nodeW: 172, nodeH: 84,
  at: { client: [88, 170], gateway: [342, 170], a: [600, 170], db: [600, 346], queue: [858, 170], b: [1112, 62], c: [1112, 278] },
};
export const TALL: Geometry = {
  width: 350, height: 560, nodeW: 154, nodeH: 68,
  at: { client: [79, 36], gateway: [79, 158], a: [79, 280], db: [271, 280], queue: [79, 402], b: [79, 524], c: [271, 524] },
};

export const LEG_ENDS: Record<LegId, readonly [NodeId, NodeId]> = {
  'client-gateway': ['client', 'gateway'],
  'gateway-a': ['gateway', 'a'],
  'a-db': ['a', 'db'],
  'a-queue': ['a', 'queue'],
  'queue-b': ['queue', 'b'],
  'queue-c': ['queue', 'c'],
};
export const LEG_IDS = Object.keys(LEG_ENDS) as LegId[];

/** `back` runs the same line in reverse; `packet` 1 is the second packet after the fork. */
export type Leg = { id: LegId; from: number; to: number; back?: boolean; packet: 0 | 1 };
export const LEGS: Leg[] = [
  { id: 'client-gateway', from: 0.5, to: 2.1, packet: 0 },
  { id: 'gateway-a', from: 4.9, to: 6.4, packet: 0 },
  { id: 'a-db', from: 7.1, to: 8.4, packet: 0 },
  { id: 'a-db', from: 9.3, to: 10.6, back: true, packet: 0 },
  { id: 'a-queue', from: 11.2, to: 12.8, packet: 0 },
  { id: 'queue-b', from: 15.8, to: 17.5, packet: 0 },
  { id: 'queue-c', from: 15.8, to: 17.5, packet: 1 },
];
/** The loop restarts after this many seconds. */
export const END = 26;

const arrival = (id: LegId) => LEGS.find((leg) => leg.id === id && !leg.back)!.to;

/** In arrival order: the first n nodes are lit once n arrivals have passed. */
export const NODES: { id: NodeId; name: string; sub: string; done: string; litAt: number }[] = [
  { id: 'client', name: 'Client', sub: 'React', done: 'request sent', litAt: 0 },
  { id: 'gateway', name: 'API Gateway', sub: 'Spring Cloud', done: 'routed', litAt: arrival('client-gateway') },
  { id: 'a', name: 'Service A', sub: 'Spring Boot', done: 'validated', litAt: arrival('gateway-a') },
  { id: 'db', name: 'PostgreSQL', sub: 'one transaction', done: 'committed', litAt: arrival('a-db') },
  { id: 'queue', name: 'Queue', sub: 'RabbitMQ, Kafka', done: 'event stored', litAt: arrival('a-queue') },
  { id: 'b', name: 'Service B', sub: 'Spring Boot', done: 'handled once', litAt: arrival('queue-b') },
  { id: 'c', name: 'Service C', sub: 'Spring Boot', done: 'handled once', litAt: arrival('queue-c') },
];

export const STEPS: { title: string; start: number; text: string }[] = [
  { title: 'Edge', start: 0, text: 'The API gateway authenticates, rate-limits and routes the request. Spring Cloud Gateway for REST, or a Kotlin GraphQL layer.' },
  { title: 'Service', start: 4.8, text: 'Service A validates it and commits the change to PostgreSQL in one transaction.' },
  { title: 'Event', start: 11, text: 'After the commit, Service A publishes an event. The outbox pattern makes sure it is never lost.' },
  { title: 'Consumers', start: 15.6, text: 'Services B and C consume the event on their own. Idempotent handlers make retries safe.' },
  { title: 'Delivered', start: 20.4, text: 'Committed once, published once, processed safely by every service that needs it. The same pattern I worked with in banking.' },
];
export const stepEnd = (i: number) => STEPS[i + 1]?.start ?? END;

/** SVG path of a leg: straight when the nodes line up, a smooth curve otherwise. */
export function legPath(geometry: Geometry, id: LegId): string {
  const [from, to] = LEG_ENDS[id];
  const [x1, y1] = geometry.at[from];
  const [x2, y2] = geometry.at[to];
  if (x1 === x2 || y1 === y2) return `M${x1} ${y1}L${x2} ${y2}`;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return geometry.width > geometry.height
    ? `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`
    : `M${x1} ${y1}C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
}
