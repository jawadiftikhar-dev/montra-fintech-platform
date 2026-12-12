export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: { name: string; role: string };
  date: string;
  readTime: number;
  featured?: boolean;
  accent: "lime" | "sky" | "violet" | "sand" | "clay" | "mint";
  cover: string;
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "budget-ratio-starting-point",
    title: "The 50/30/20 rule is a starting point, not a personality",
    excerpt:
      "The most famous budget ratio is a useful diagnostic and a terrible doctrine. Here is where it actually helps.",
    category: "Money",
    author: { name: "Sofia Lindqvist", role: "Head of Financial Insight" },
    date: "2026-12-08",
    readTime: 6,
    featured: true,
    accent: "lime",
    cover: "/images/blog-budget-ratio.webp",
    blocks: [
      {
        type: "p",
        text: "The 50/30/20 rule says to spend 50% of take-home pay on needs, 30% on wants, and 20% on savings and debt. It is memorable, it fits on a T-shirt, and for a lot of people it is the first time money ever looked like a structure instead of a mood.",
      },
      {
        type: "p",
        text: "It is also a blunt instrument. Rent in an expensive city can eat the entire 50% alone. A freelancer's income does not arrive in clean monthly units. And “wants” is a category wide enough to hold both a daily coffee and a new sofa.",
      },
      { type: "h2", text: "What the ratio is actually good at" },
      {
        type: "p",
        text: "Used as a diagnostic, it is genuinely useful. If your needs are at 78% of income, that is not a personal failure; it is a signal that the rest of the plan needs to shrink or the income needs to grow. The ratio gives you a shape to compare against, not a grade.",
      },
      {
        type: "list",
        items: [
          "It exposes when fixed costs have quietly become most of your month.",
          "It puts savings on the same page as spending, which most budgets fail to do.",
          "It gives two people sharing money a common vocabulary for a hard conversation.",
        ],
      },
      { type: "h2", text: "Where it breaks" },
      {
        type: "p",
        text: "The rule assumes a stable monthly paycheck and one household with one definition of “need”. Neither assumption survives contact with real life. Irregular income, shared custody, debt at 24% APR, or a business account in the same household all bend the ratio until it stops meaning anything.",
      },
      {
        type: "quote",
        text: "A budget is a description of your actual life, not a template you failed to fit into.",
      },
      { type: "h2", text: "Use it to diagnose, not to dictate" },
      {
        type: "p",
        text: "Take your last three months, not a hypothetical one. Put every rupee into needs, wants, or savings. Then look at the numbers with the ratio as a reference line. Which of the three is furthest from where you would like it? That is the only question worth answering.",
      },
      {
        type: "list",
        items: [
          "Needs above 60%? The lever is usually housing, transport or subscriptions, in that order.",
          "Wants above 35%? Find the two categories doing most of the damage; do not try to trim twelve at once.",
          "Savings below 15%? Automate the transfer on payday instead of relying on what is left.",
        ],
      },
      { type: "h2", text: "Then throw the rule away" },
      {
        type: "p",
        text: "Once you know your shape, build budgets around your actual categories. Keep the ones that change decisions. Merge the ones that only generate guilt. Revisit monthly, adjust deliberately, and stop checking daily. The ratio got you started; it does not need to come with you.",
      },
    ],
  },
  {
    slug: "reading-cashflow-without-finance-degree",
    title: "How to read your cashflow without a finance degree",
    excerpt:
      "Four numbers that tell you almost everything about a business's month, and where each one comes from.",
    category: "Business",
    author: { name: "Daniel Okafor", role: "Product Lead" },
    date: "2026-12-05",
    readTime: 8,
    accent: "sky",
    cover: "/images/blog-cashflow.webp",
    blocks: [
      {
        type: "p",
        text: "A cashflow statement sounds like something a CFO reads to you in a meeting. In practice it answers one very plain question: during this month, did more money come in than went out, and why?",
      },
      { type: "h2", text: "Start with the simple version" },
      {
        type: "p",
        text: "Take the balance at the start of the month, add everything that arrived, subtract everything that left. The result should equal the balance at the end. If it does not, something is missing: an untracked account, a pending transfer, or a fee you did not see. That mismatch is the most valuable number on the page.",
      },
      {
        type: "list",
        items: [
          "Opening balance: what you actually had available.",
          "Money in: revenue, refunds, transfers in.",
          "Money out: expenses, owner draws, transfers out.",
          "Closing balance: what the bank says you have.",
        ],
      },
      { type: "h2", text: "Separate operating from everything else" },
      {
        type: "p",
        text: "Operating cashflow is money from doing the thing you do: invoices collected, software paid, people paid. Everything else (a loan, a tax payment, moving money to savings) is a different kind of event. Mixing them makes a good month look bad, or a bad month look fine.",
      },
      {
        type: "quote",
        text: "Revenue is an opinion; cash is a fact. The gap between them is where most small businesses get surprised.",
      },
      { type: "h2", text: "Watch the timing, not just the total" },
      {
        type: "p",
        text: "A profitable month can still leave you short if invoices land on the 28th and payroll runs on the 15th. Plot money in and out by date, not just by month. If you have two weeks where the account dips below a comfortable floor, you have a timing problem, not a profitability problem, and they need different fixes.",
      },
      { type: "h2", text: "A five-minute monthly review" },
      {
        type: "list",
        items: [
          "Reconcile the closing balance against each account.",
          "Highlight the three largest outflows and check you expected them.",
          "Compare money in to last month and to the same month last year.",
          "Note the lowest point the balance reached, not just the end value.",
          "Decide one thing to change. Write it down. Revisit it next month.",
        ],
      },
      {
        type: "p",
        text: "That is the whole discipline. No degree required, just a consistent five minutes and the willingness to look at the mismatch instead of rounding it away.",
      },
    ],
  },
  {
    slug: "seven-minute-subscription-audit",
    title: "Subscriptions are the new clutter: a seven-minute audit",
    excerpt:
      "A quick, honest pass over every recurring charge, and a simple rule for deciding what stays.",
    category: "Spending",
    author: { name: "Sofia Lindqvist", role: "Head of Financial Insight" },
    date: "2026-12-02",
    readTime: 5,
    accent: "violet",
    cover: "/images/blog-subscriptions.webp",
    blocks: [
      {
        type: "p",
        text: "Subscriptions are designed to be forgotten. Small enough to ignore individually, large enough to matter in aggregate, and renewed automatically at moments you are not paying attention. A quarterly audit is the cheapest financial win available to most people.",
      },
      { type: "h2", text: "Minute one: list everything" },
      {
        type: "p",
        text: "Filter your transactions for repeating merchants over the last 90 days. Include annual charges, app stores, and anything billed through a payment processor rather than directly. Most people find 12 to 24 recurring charges, and are surprised by at least three.",
      },
      { type: "h2", text: "Minutes two to five: the honest questions" },
      {
        type: "list",
        items: [
          "Did I use this in the last 30 days? Not “might I”, not “I should”: did I?",
          "Could I name what I get from it without looking it up?",
          "Is there a cheaper tier that covers my actual use?",
          "Am I paying for two things that do the same job?",
        ],
      },
      { type: "h2", text: "Minute six: the keep rule" },
      {
        type: "p",
        text: "Keep a subscription if it saves you more time or money than it costs, or if it brings real joy you would pay for again today. Everything else goes on pause for one month first. If you do not miss it in 30 days, cancel it properly.",
      },
      {
        type: "quote",
        text: "The goal is not to cancel everything. It is to make every renewal a decision instead of a default.",
      },
      { type: "h2", text: "Minute seven: make it automatic" },
      {
        type: "p",
        text: "Set a recurring calendar note for the first Sunday of each quarter, and turn on merchant-level alerts for anything billed annually. The audit only works if it happens again.",
      },
    ],
  },
  {
    slug: "what-virtual-cards-protect",
    title: "What a virtual card actually protects you from",
    excerpt:
      "Virtual cards are not magic. Here is the specific threat model they help with, and the one they do not.",
    category: "Security",
    author: { name: "Priya Raman", role: "Guest contributor" },
    date: "2026-11-27",
    readTime: 6,
    accent: "mint",
    cover: "/images/blog-security.webp",
    blocks: [
      {
        type: "p",
        text: "A virtual card is a card number that exists only digitally, can be frozen or deleted instantly, and can be limited to a single merchant or a small ceiling. That is the whole feature set. Whether it helps depends entirely on what you are trying to prevent.",
      },
      { type: "h2", text: "What it helps with" },
      {
        type: "list",
        items: [
          "A merchant you do not fully trust: use a one-off card with a tight limit.",
          "A free trial that wants a card up front: a virtual card with a Rs 280 limit makes the renewal harmless.",
          "A breach at a company you paid once: a card used only there is worthless to an attacker.",
          "Shared team spending: separate cards per vendor make the accounting obvious.",
        ],
      },
      { type: "h2", text: "What it does not fix" },
      {
        type: "p",
        text: "A virtual card does not protect you from a merchant you gave your real billing details, a phishing site that asks for the code you just received, or your own decision to pay a deposit to someone you have not verified. The card is a blast radius tool, not a judgement replacement.",
      },
      {
        type: "quote",
        text: "Virtual cards limit the damage after a mistake. They do not stop you from making one.",
      },
      { type: "h2", text: "A practical setup" },
      {
        type: "list",
        items: [
          "One virtual card per subscription cluster, rotated yearly.",
          "A one-off card for any trial or unfamiliar checkout.",
          "Your physical card for trusted everyday spending only.",
          "Freeze first, investigate second, when something looks wrong.",
        ],
      },
      {
        type: "p",
        text: "Ten minutes of setup buys you a much smaller surface area. The rest is still attention, which no card can provide.",
      },
    ],
  },
  {
    slug: "freelance-income-lumpy-budget",
    title: "Freelance income is lumpy. Your budget shouldn't be.",
    excerpt:
      "How to budget on irregular income without pretending it is a salary or living off a monthly average that lies.",
    category: "Freelance",
    author: { name: "Maya Chen", role: "Founder, Fieldnote Studio" },
    date: "2026-11-21",
    readTime: 7,
    accent: "sand",
    cover: "/images/blog-freelance.webp",
    blocks: [
      {
        type: "p",
        text: "Salary budgeting advice assumes money arrives on the same day, in the same amount, forever. Freelancing breaks every part of that. A good month can fund three quiet ones, a late invoice can turn a comfortable month into a scramble, and tax is a bill you are personally responsible for remembering.",
      },
      { type: "h2", text: "Budget the floor, not the average" },
      {
        type: "p",
        text: "Your monthly average is a comforting number that hides the worst month. Instead, look at your lowest three months of the last year and split the difference. Budget core expenses against that floor. Anything above it is allocated deliberately, not absorbed by lifestyle.",
      },
      { type: "h2", text: "Build layers, in order" },
      {
        type: "list",
        items: [
          "One month of fixed costs, so a late invoice is annoying rather than scary.",
          "A tax reserve, funded the day each invoice is paid, not in April.",
          "Three months of living costs, the real stability layer.",
          "Then a “slow month” fund for the deliberate gaps between projects.",
        ],
      },
      {
        type: "quote",
        text: "Your income is irregular. Your obligations are not. Budget the obligations first and let the income catch up.",
      },
      { type: "h2", text: "Give every deposit a job on arrival" },
      {
        type: "p",
        text: "The dangerous moment is not the slow month; it is the big deposit. Split it the same day it lands: tax, fixed costs, savings, then what is actually spendable. A five-minute ritual prevents a very common three-month hangover.",
      },
      {
        type: "p",
        text: "None of this requires a perfect forecast. It requires refusing to treat your best month as your normal month.",
      },
    ],
  },
  {
    slug: "case-for-fewer-financial-apps",
    title: "The case for fewer financial apps",
    excerpt:
      "Why the average person's money setup is nine tools and one spreadsheet, and what a calmer alternative looks like.",
    category: "Product",
    author: { name: "Daniel Okafor", role: "Product Lead" },
    date: "2026-11-14",
    readTime: 5,
    accent: "clay",
    cover: "/images/blog-fewer-apps.webp",
    blocks: [
      {
        type: "p",
        text: "Somewhere along the way, managing money became a stack: a bank app, a budgeting app, a spreadsheet, an investment app, two payment apps, a subscriptions tracker, and a notes file with the passwords. Each one is reasonable. Together they are a second job.",
      },
      { type: "h2", text: "The real cost is not the subscriptions" },
      {
        type: "p",
        text: "It is the reconciliation. Every tool has a different number for what you have, because every tool sees a different slice of the truth. You end up maintaining the tools instead of understanding your money. The more dashboards you add, the less coherent the picture becomes.",
      },
      {
        type: "quote",
        text: "A financial tool should reduce the number of places you have to look, not add another one.",
      },
      { type: "h2", text: "What to consolidate first" },
      {
        type: "list",
        items: [
          "Transactions and budgeting, because they answer the same question.",
          "Subscriptions and cards, because the card is the subscription's source of truth.",
          "Personal and business expenses, if you are the only person running both.",
        ],
      },
      {
        type: "p",
        text: "Investments and tax can stay separate for now; they need different specialists. But the daily picture, the one you check before spending, should live in one place.",
      },
      { type: "h2", text: "A test for any new app" },
      {
        type: "p",
        text: "Before adding a tool, ask: what decision will this change? If the answer is “it will make me feel more organised”, it is probably another dashboard to maintain. If it replaces two existing tools and one spreadsheet, it is worth a try.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export const blogCategories = [
  "All",
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
];
