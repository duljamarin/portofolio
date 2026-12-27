// Shape of a guide (long-form article). Text supports three inline marks:
// `code`, **bold** and [label](href). Rendered by src/pages/GuidePage.tsx.

import type { RouteId } from '../../seo/site';

export type Block =
  | { type: 'text'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'code'; code: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  /** A question with its answer: an h3 followed by paragraphs. */
  | { type: 'question'; question: string; answer: string[]; code?: string };

export type GuideSection = { id: string; heading: string; blocks: Block[] };

export type Guide = {
  routeId: RouteId;
  h1: { before: string; highlight: string; after: string };
  lede: string;
  sections: GuideSection[];
  /** What the reader can do next, at the end of the guide. */
  next: { heading: string; text: string; cta: { label: string; href: string } };
  related: { routeId: RouteId; label: string }[];
};
