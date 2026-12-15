// Shape of the decrypted proposal. The text itself never lives in this repo:
// see scripts/encrypt-proposal.mjs.
export interface Package {
  name: string;
  tagline: string;
  price: string;
  // Quoted separately, so there is no figure to show large.
  custom?: boolean;
  duration: string;
  body?: string;
  points: string[];
  note: string;
  payments: string[];
  recommended?: boolean;
}

export interface PdfKey {
  key: string;
  iv: string;
}

// What the password unlocks: the text, the keys to the
// encrypted PDFs, and the token that lets the page report it was opened.
export interface Unlocked {
  proposal: Proposal;
  openToken: string;
  pdfs: { proposal: PdfKey; agreement: PdfKey };
}

// Images are data URIs, so they stay inside the encrypted payload.
export interface Bag {
  name: string;
  image: string;
}

export interface CartIdea {
  title: string;
  item: { name: string; detail: string; price: string; image: string };
  prompt: string;
  options: Bag[];
  add: string;
  checkout: string;
  total: string;
}

export interface Agreement {
  // Full address, for the printed proposal.
  url: string;
  pageTitle: string;
  title: string;
  kind: string;
  status: string;
  intro: string;
  back: string;
  items: { title: string; body: string[] }[];
}

export interface Proposal {
  client: string;
  files: { proposal: string; agreement: string };
  pageTitle: string;
  preparedFor: string;
  kind: string;
  preparedBy: string;
  title: string;
  intro: string[];
  heroCta: string;
  facts: { label: string; value: string }[];
  findings: {
    title: string;
    intro: string;
    items: { image: string; alt: string; title: string; body: string }[];
    note: string;
    idea: { title: string; body: string; caption: string; cart: CartIdea };
  };
  proof: { title: string; name: string; href: string; body: string };
  packages: {
    title: string;
    intro: string;
    recommended: string;
    items: Package[];
    shared: string;
    flexible: string;
  };
  partnership: {
    title: string;
    tagline: string;
    body: string[];
    areasTitle: string;
    areas: { title: string; body: string }[];
    areasNote: string;
    stepsTitle: string;
    steps: { title: string; body: string }[];
    testing: string;
  };
  timeline: {
    title: string;
    intro: string;
    columns: string[];
    items: { title: string; body: string; need: string }[];
    handoverTitle: string;
    handover: string[];
    supportTitle: string;
    support: string[];
  };
  working: {
    title: string;
    points: { label: string; value: string }[];
    moreTitle: string;
    more: string[];
    agreementLead: string;
    agreementLabel: string;
  };
  close: {
    title: string;
    body: string;
    whatsapp: { label: string; number: string; href: string };
    cta: string;
    subject: string;
    version: string;
  };
  agreement: Agreement;
}
