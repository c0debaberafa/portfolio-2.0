// Shape of the decrypted proposal. The text itself never lives in this repo:
// see scripts/encrypt-proposal.mjs. Strings may contain [label](https://…) links.
export interface Package {
  name: string;
  price: string;
  duration: string;
  body: string;
  modules: string;
  recommended?: boolean;
}

// What the password unlocks: the text, and the key to the encrypted PDF.
export interface Unlocked {
  proposal: Proposal;
  pdf: { key: string; iv: string };
}

// Images are data URIs, so they stay inside the encrypted payload.
export interface CartIdea {
  title: string;
  item: { name: string; detail: string; price: string; image: string };
  prompt: string;
  options: { name: string; image: string }[];
  add: string;
  checkout: string;
  total: string;
}

export interface DashboardIdea {
  title: string;
  stats: { label: string; value: string }[];
  stockTitle: string;
  // level: how full the bar is, 0 to 100.
  stock: { name: string; left: string; level: number }[];
  promoTitle: string;
  promos: { name: string; when: string; on: boolean }[];
}

export interface Proposal {
  client: string;
  pageTitle: string;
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
  findings: {
    title: string;
    intro: string;
    items: { image: string; alt: string; title: string; body: string }[];
    note: string;
    idea: { title: string; body: string; caption: string; cart: CartIdea };
  };
  modules: {
    title: string;
    intro: string;
    items: { name: string; body: string }[];
    flexTitle: string;
    flex: string;
  };
  packages: {
    title: string;
    intro: string;
    columns: { name: string; covers: string; duration: string; price: string };
    items: Package[];
    terms: { label: string; value: string }[];
  };
  scope: {
    title: string;
    firstColumn: string;
    // One value per package, in the same order as packages.items.
    rows: { label: string; values: string[] }[];
    allTitle: string;
    all: string[];
    noteTitle: string;
    note: string;
  };
  fullLook: {
    title: string;
    intro: string;
    points: { title: string; body: string }[];
    limits: string;
    caption: string;
    dashboard: DashboardIdea;
    nextTitle: string;
    next: string;
  };
  direction: {
    title: string;
    body: string;
    references: string;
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
  proof: { title: string; name: string; href: string; body: string; points: string[] };
  terms: {
    summary: { label: string; value: string }[];
    title: string;
    intro: string;
    items: { q: string; a: string[] }[];
  };
  close: {
    title: string;
    steps: string[];
    ask: string;
    note: string;
    version: string;
  };
}
