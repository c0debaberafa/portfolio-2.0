// All the words on the site live here, so updating the portfolio is a matter
// of editing this file.

export const profile = {
  name: "Rafa Partosa",
  place: "Tokyo",
  roles: "Founder / Generalist / Business development / Product",
  greeting: "Nice to meet you, I'm Rafa.",
  intro: [
    "My work lives at the intersection of design, code, and communication. From building narratives through web interfaces, to developing AI companions and writing scripts that turn hours of work into minutes, I find great fulfillment in bringing delight to people through my work. Eternally curious, constantly playing with new tech, and always searching for exciting opportunities.",
    "These days I'm in Tokyo, co-founding MyMascot and heading business development and product at Slacker Apps. I dream up things people want to play with, win clients at an accelerated scale, and build the custom tooling and harnesses that sit between AI agents.",
  ],
  email: "rafa.partosa@slackerapps.co.jp",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rafa-partosa/" },
    { label: "GitHub", href: "https://github.com/c0debaberafa" },
  ],
};

export const figures = [
  { value: "$1.5M+", label: "in pipeline I built in 2026" },
  { value: "$170k+", label: "in revenue through web clients (≈₱10M)" },
  { value: "15M+", label: "page views across the sites I've built and run" },
  { value: "13×", label: "reply rate on cold email since Prospector (≈1% → 13%)" },
  { value: "448", label: "coffees in 2026, give or take a cortado" },
];

export interface Item {
  title: string;
  meta?: string;
  body: string;
  points?: string[];
  tags?: string[];
  href?: string;
  hrefLabel?: string;
}

export const selected: Item[] = [
  {
    title: "MyMascot",
    meta: "Co-founder · Product vision",
    body: "A platform that turns characters into interactive companions with a personality, a voice and knowledge, for venues, websites and kiosks. I hold the vision: I write the product spec, scope each MVP, and decide what the team builds next, from how a visitor first walks up to a character to how an operator makes money from it.",
    points: [
      "Product spec, MVP scopes, demo narratives and the founder pitch",
      "Built with our engineering team, who make the characters talk",
    ],
    tags: ["Product vision", "Conversational AI", "MVPs"],
  },
  {
    title: "Kubo Honey",
    meta: "Shopify storefront · 2026",
    body: "Built the online store for a Philippine honey brand from the ground up, then watched it take close to ₱4M in revenue in about a month. Bundle and gift pickers, pre-orders, timed sale-day promotions, sign-up capture and order emails.",
    points: [
      "Reworked the store halfway through the launch; in the weeks that followed, order volume grew by almost 500%",
      "Shop tiles load in 0.7 s instead of 1.5 s on mobile",
    ],
    tags: ["Shopify Liquid", "Klaviyo", "Admin GraphQL"],
    href: "https://kubohoney.com",
    hrefLabel: "kubohoney.com",
  },
  {
    title: "A character that runs the fitting mirror",
    meta: "Retail concept · demo built",
    body: "An AI-guided uniform shop with virtual try-on. To judge an outfit you have to stand back from the mirror, out of reach of the screen, so the character runs the whole journey by voice and the customer never steps forward to tap.",
    tags: ["Interaction design", "Virtual try-on"],
  },
  {
    title: "A robot companion for a whole museum visit",
    meta: "Experience concept · proposal",
    body: "A children's digital museum where every child builds a robot, carries it between six activities on a reusable passport, and sees what it learned come together in a shared habitat, plus a four-wall immersive room that turns into a moon mission.",
    tags: ["Experience design", "Visual direction"],
  },
];

export const concepts = [
  {
    title: "Family concepts for an animation IP",
    body: "A child's drawing, movement or invention changes what the characters do next.",
  },
  {
    title: "A character programme across a theme park",
    body: "One cast that greets families, hosts karaoke and runs the pre-show.",
  },
  {
    title: "Self-attended play for an entertainment chain",
    body: "A quest kiosk, a digital goalkeeper and a cooperative wall game.",
  },
  {
    title: "A discovery tunnel of digital critters",
    body: "A character host, responsive creatures and a make-your-own critter.",
  },
  {
    title: "A resident ghost for a haunted-house queue",
    body: "A face in an old portrait that notices guests and answers back.",
  },
  {
    title: "Physical comedy for a nonverbal brand",
    body: "A screen game, a shelf display that reacts when you look away, a puzzle room.",
  },
];

export const aiWork: { intro: string; items: Item[] } = {
  intro:
    "These days, nearly everything I ship is written with AI agents. The craft is in the setup around the agent: what it knows, what it's allowed to do, and how its work gets checked.",
  items: [
    {
      title: "Prospector",
      meta: "Outreach engine",
      body: "Took our cold-email reply rate from about 1% to 13%. A short brief and a library of emails that earned replies replaced a spreadsheet of roughly 670 hand-written rules, and won a blind test against it.",
      points: [
        "Drafts go to a swipe-to-review queue and become Gmail drafts; a person always sends",
        "A reader agent works through replies and logs outcome and next step, with undo",
      ],
      tags: ["Python", "Next.js", "Claude API", "Gmail API"],
    },
    {
      title: "A company that agents can read",
      meta: "Knowledge base",
      body: "One repository holds the business: rules, playbook, a file per deal and the lessons from each. Every agent session reads the relevant files first and updates them last, so the next one picks up where it stopped.",
      tags: ["Claude Code", "CLAUDE.md", "Skills"],
    },
    {
      title: "Proposal harness",
      meta: "Claude skill + pipeline",
      body: "A custom skill and scripts that take a deal from meeting notes to a finished proposal page, with concept renders, a claims linter, and two sign-off gates the page can't go live without.",
      tags: ["Claude Code skills", "Node", "Image generation"],
    },
    {
      title: "Sales inside the company work platform",
      meta: "17 PRs in 11 days",
      body: "Built the sales side of the studio's internal AI dashboard: pipeline and account pages, shared threads with reply matching, and a first-email flow where every draft is scored as an eval.",
      tags: ["Next.js", "TypeScript", "Supabase"],
    },
    {
      title: "Slacker Apps website",
      meta: "Primary author",
      body: "Positioning, copy and build for the studio's site, plus the private proposal pages behind it, all generated from one library of approved claims.",
      tags: ["React", "TypeScript", "Vite"],
      href: "https://www.slackerapps.co.jp",
      hrefLabel: "slackerapps.co.jp",
    },
  ],
};

export const bizdev: { intro: string; items: Item[] } = {
  intro:
    "My favourite moment in any project is when an idea finds the person who needs it. At Slacker Apps I find the operators and rights holders who want interactive attractions and characters, work out what they need, and show them.",
  items: [
    {
      title: "Pipeline",
      body: "Rebuilt the studio's prospecting around 3,500+ venue operators, each scored against a written profile of who we sell to and watched for a reason to write now.",
    },
    {
      title: "Accounts and proposals",
      body: "Theme parks, zoos, family entertainment centres, museums and IP holders across Europe, the US, Asia, the Middle East and Japan. Each proposal is a web page with concept visuals made for that client.",
      points: [
        "Represented the studio at IAAPA in London",
      ],
    },
    {
      title: "Demos that close the gap",
      body: "When a pitch needs proof, I build the demo myself. Right now that's a late-night quiz show hosted by the studio's talking Pickle character, where the app keeps the score so the character can't leak the answers.",
      tags: ["Prototyping", "Conversational AI"],
    },
  ],
};

export const experience = [
  {
    time: "2026–now",
    company: "Slacker Apps",
    title: "Head of Business Development & Product",
    place: "Tokyo",
    body: "Business development, product and the AI systems behind sales at a studio building attractions and AI characters.",
    href: "https://www.slackerapps.co.jp",
  },
  {
    time: "2026–now",
    company: "MyMascot",
    title: "Co-founder, Product",
    place: "Tokyo",
    body: "Product vision, specs and MVPs for a platform of interactive characters.",
  },
  {
    time: "2023–25",
    company: "Tora Media",
    title: "Frontend & Creative Lead",
    place: "Philippines, Malaysia, Singapore",
    body: "Rebuilt frontend systems handling 2,000+ client interactions a month and directed content that drew 1.5M+ views.",
  },
  {
    time: "2022–24",
    company: "TechnologyAdvice",
    title: "Research Associate",
    place: "Remote, US",
    body: "Reusable components for high-traffic pages and SEO research that lifted engagement by an estimated 22–30%.",
    href: "https://technologyadvice.com/",
  },
  {
    time: "2021–22",
    company: "Presidential Communications Office",
    title: "Administrative Assistant",
    place: "Philippines",
    body: "Coordinated and deployed official government websites that reached 12M+ page views.",
    href: "https://pco.gov.ph/",
  },
];

export const earlier: { title: string; time?: string; body: string; href?: string }[] = [
  {
    title: "Shadow AI",
    body: "Agent-to-agent social network, like a Tamagotchi you can send to chat with other people's.",
  },
  {
    title: "Constellate",
    time: "2025–26",
    body: "A journal for stream-of-thought writing, with summaries and insights from an LLM.",
    href: "https://constellate-ecru.vercel.app/",
  },
  {
    title: "Fred AI",
    time: "2025",
    body: "Voice-first reflection companion. Won ASES Manila's “0 to 1” hackathon.",
    href: "https://github.com/c0debaberafa/mirror",
  },
  {
    title: "Tricycle simulation",
    time: "2025",
    body: "Agent-based model of tricycle transport in Manila, with a frame-by-frame dashboard, built with a national transport research body.",
    href: "https://trike-sim-dashboard-demo.vercel.app/",
  },
  {
    title: "DevOS",
    time: "2024",
    body: "Permissioned voting on smart contracts, with role management and live results.",
    href: "https://devos-app.vercel.app/",
  },
  {
    title: "PubTracker",
    time: "2021",
    body: "A scraper that turned months of manual publicity tracking into minutes. Breakthrough Project of the Year, UP Engineering Student Council.",
    href: "https://github.com/c0debaberafa/pubtrackerbot",
  },
];

export const background = [
  {
    label: "Education",
    lines: [
      "BS Computer Science, University of the Philippines Diliman, 2025",
      "Philippine Science High School, Main Campus, 2018",
    ],
  },
  {
    label: "Languages",
    lines: [
      "English and Filipino, native",
      "Japanese, conversational (JLPT N3)",
      "x86 Assembly, mostly to make the compiler feel watched",
    ],
  },
  {
    label: "Works with",
    lines: [
      "TypeScript, Python, React, Vue, Next.js",
      "Claude Code, Claude and OpenAI APIs, evals",
      "Postgres, Supabase, Shopify, Figma",
    ],
  },
];

export const afk = {
  title: "Away from the keyboard, I'm usually chasing a disc or a coffee.",
  body: "Ultimate frisbee, tennis and calisthenics keep me moving, though my pickleball career shows the most promise. I write music too, and released my first single on Spotify.",
  stats: [
    { value: "448", label: "Coffees this year" },
    { value: "1", label: "Single on Spotify" },
    { value: "4", label: "Sports, 1 favourite" },
  ],
  spotify: "https://open.spotify.com/track/4wnu55LZrTGtzoAsJebQl8",
};
