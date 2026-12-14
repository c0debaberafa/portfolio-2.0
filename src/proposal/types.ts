// Shape of the decrypted proposal. The text itself never lives in this repo:
// see scripts/encrypt-proposal.mjs. Strings may contain [label](https://…) links.
export interface Package {
  name: string;
  price: string;
  duration: string;
  body: string;
  best: string;
  cta: string;
  recommended?: boolean;
}

export interface Proposal {
  client: string;
  preparedFor: string;
  kind: string;
  title: string;
  intro: string;
  heroCta: string;
  facts: { label: string; value: string }[];
  recommendation: {
    label: string;
    name: string;
    price: string;
    priceNote: string;
    terms: string;
    body: string;
  };
  benefits: { title: string; items: { title: string; body: string }[] };
  packages: { title: string; intro: string; items: Package[] };
  essentials: { title: string; items: string[] };
  scope: {
    title: string;
    firstColumn: string;
    // One value per package, in the same order as packages.items.
    rows: { label: string; values: string[] }[];
    noteTitle: string;
    note: string;
  };
  direction: {
    title: string;
    body: string;
    journeyTitle: string;
    journey: { title: string; body: string }[];
    note: string;
  };
  timeline: {
    title: string;
    intro: string;
    weeks: number;
    reviewLabel: string;
    needLabel: string;
    items: { title: string; target: string; from: number; to: number; review: string; need: string }[];
    note: string;
  };
  handover: {
    title: string;
    items: string[];
    supportTitle: string;
    support: string[];
  };
  terms: { title: string; intro: string; items: { q: string; a: string[] }[] };
  close: {
    title: string;
    body: string;
    choose: string;
    ask: string;
    note: string;
    version: string;
  };
}
