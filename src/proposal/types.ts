// Shape of the decrypted proposal. The text itself never lives in this repo:
// see scripts/encrypt-proposal.mjs.
export interface Package {
  name: string;
  tagline: string;
  price: string;
  duration: string;
  points: string[];
  note: string;
  payments: string[];
  recommended?: boolean;
}

export interface PdfKey {
  key: string;
  iv: string;
}

// What the password unlocks: the text, and the keys to the encrypted PDFs.
export interface Unlocked {
  proposal: Proposal;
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

// The two versions compared in the proposed experiment.
export interface PairIdea {
  own: {
    label: string;
    title: string;
    heading: string;
    bags: (Bag & { chosen: boolean })[];
    add: string;
    added: string;
    footer: string;
  };
  suggested: {
    label: string;
    title: string;
    heading: string;
    pairs: { name: string; bags: Bag[] }[];
    actions: string;
    footer: string;
  };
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
    // An email link: asking is never a booking.
    cta: string;
    ctaSubject: string;
    ctaNote: string;
  };
  fullLook: {
    title: string;
    tagline: string;
    body: string;
    question: string;
    pair: PairIdea;
    caption: string;
    stepsTitle: string;
    steps: { title: string; body: string }[];
    noteTitle: string;
    notes: string[];
  };
  timeline: {
    title: string;
    intro: string;
    columns: string[];
    items: { title: string; tag?: string; body: string; need: string }[];
    handoverTitle: string;
    handover: string[];
    supportTitle: string;
    support: string;
  };
  working: {
    title: string;
    points: { label: string; value: string }[];
    moreTitle: string;
    more: string[];
    agreementLead: string;
    agreementLabel: string;
  };
  close: { title: string; body: string; cta: string; version: string };
  agreement: Agreement;
}
