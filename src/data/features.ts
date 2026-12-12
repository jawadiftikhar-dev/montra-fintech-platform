export type FeatureIcon =
  | "wallet"
  | "receipt"
  | "send"
  | "card"
  | "chart"
  | "target"
  | "sparkles"
  | "layers";

export type Feature = {
  slug: string;
  name: string;
  category: "Money" | "Spending" | "Movement" | "Growth";
  icon: FeatureIcon;
  tagline: string;
  short: string;
  description: string;
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  demo: "overview" | "receipt" | "transfer" | "card" | "chart" | "budget" | "insight" | "accounts";
};

export const features: Feature[] = [
  {
    slug: "money-management",
    name: "Smart money management",
    category: "Money",
    icon: "wallet",
    tagline: "Every account, one clear picture.",
    short:
      "See balances, upcoming bills and available cash across every account before you decide anything.",
    description:
      "MONTRA pulls your accounts into a single, legible view, then does the arithmetic you would otherwise do in your head. Available balance accounts for pending charges. Upcoming bills are surfaced before they land. And a running forecast shows where you will be at month end, not just where you are today.",
    benefits: [
      { title: "One true balance", body: "All accounts, in one number that already accounts for pending activity." },
      { title: "Bill radar", body: "Recurring charges and due dates surfaced a week ahead." },
      { title: "Month-end forecast", body: "A projection based on your actual patterns, not optimistic guesses." },
    ],
    steps: [
      { title: "Connect or add accounts", body: "Bring checking, savings, business and investment accounts into one workspace." },
      { title: "Set your cadence", body: "Tell MONTRA when you get paid and which bills repeat." },
      { title: "Decide with context", body: "Every purchase shows its effect on available cash, not just the total." },
    ],
    demo: "overview",
  },
  {
    slug: "expense-tracking",
    name: "Expense tracking",
    category: "Spending",
    icon: "receipt",
    tagline: "Every charge, already understood.",
    short:
      "Transactions are enriched, categorised and searchable, with receipts and notes attached where you need them.",
    description:
      "Manual expense trackers fail for one reason: upkeep. MONTRA enriches each transaction with a merchant, a category and a running effect on your budget the moment it posts. You can correct a category once and the correction sticks. Split a charge. Add a note. Export the lot for your accountant.",
    benefits: [
      { title: "Automatic enrichment", body: "Merchant names, categories and recurring flags applied as charges post." },
      { title: "Search that works", body: "Find any charge by merchant, amount, category, account or note." },
      { title: "Splits and notes", body: "Divide a charge across categories and keep the context attached." },
    ],
    steps: [
      { title: "Spend as usual", body: "Use your card, Apple Pay or a transfer as you normally would." },
      { title: "Review the feed", body: "Charges arrive categorised, with anything unusual flagged." },
      { title: "Correct once", body: "Fix a category and MONTRA remembers the merchant next time." },
    ],
    demo: "receipt",
  },
  {
    slug: "instant-transfers",
    name: "Instant transfers",
    category: "Movement",
    icon: "send",
    tagline: "Money that arrives when it should.",
    short:
      "Send between accounts or to people and businesses, with clear fees, limits and arrival times up front.",
    description:
      "A transfer should never feel like a guess. MONTRA shows the exact amount leaving, the fee, and when it lands before you confirm. Internal transfers are instant. External transfers use the fastest rail available for the destination, and scheduled payments can be edited or paused at any time.",
    benefits: [
      { title: "No surprises", body: "Fees, limits and arrival time shown before you send." },
      { title: "Recurring and scheduled", body: "Set a payment once, then pause, edit or skip it anytime." },
      { title: "Saved recipients", body: "Verified payees with a full history of what you sent and when." },
    ],
    steps: [
      { title: "Choose who", body: "Pick a saved recipient or add new details once." },
      { title: "See the whole picture", body: "Amount, fee and expected arrival are shown together." },
      { title: "Confirm and track", body: "Follow the transfer from queued to completed." },
    ],
    demo: "transfer",
  },
  {
    slug: "cards",
    name: "Virtual and physical cards",
    category: "Money",
    icon: "card",
    tagline: "One card, exactly the limits you set.",
    short:
      "Create virtual cards for subscriptions, freeze a card instantly, and set per-card spending limits.",
    description:
      "Cards are where most money anxiety lives. MONTRA makes them legible: a physical card for daily spending, virtual cards for subscriptions and one-off vendors, and a business card with its own limit. Freeze anything instantly. Changes apply in seconds, not business days.",
    benefits: [
      { title: "Virtual by default", body: "Spin up a card for a trial or vendor and delete it when you're done." },
      { title: "Instant freeze", body: "Lock a card in one tap if it goes missing. Unfreeze just as fast." },
      { title: "Limits that hold", body: "Per-card monthly limits with live spend against them." },
    ],
    steps: [
      { title: "Create the card", body: "Pick physical or virtual, name it, and set a limit." },
      { title: "Use it anywhere", body: "Works with contactless, online checkout and wallets." },
      { title: "Adjust in seconds", body: "Freeze, edit limits or rotate details whenever you need." },
    ],
    demo: "card",
  },
  {
    slug: "financial-analytics",
    name: "Financial analytics",
    category: "Growth",
    icon: "chart",
    tagline: "Numbers that answer questions.",
    short:
      "Income against expenses, category trends and monthly comparisons, drawn from your real activity.",
    description:
      "A chart is only useful if it changes a decision. MONTRA's analytics are built around three questions: where did the money go, is that normal for me, and what happens next if nothing changes? Every view is filterable by account and period, and every number is traceable back to the transactions that made it.",
    benefits: [
      { title: "Income vs. expenses", body: "See net flow by month, with the exact charges behind each bar." },
      { title: "Category trends", body: "Spot the category that quietly grew three months running." },
      { title: "Period comparison", body: "Compare this month to last, or any two periods you choose." },
    ],
    steps: [
      { title: "Choose a period", body: "This month, last quarter, or a custom range." },
      { title: "Read the shape", body: "Trend lines and comparisons surface what changed." },
      { title: "Drill in", body: "Click any point to see the transactions behind it." },
    ],
    demo: "chart",
  },
  {
    slug: "budget-planning",
    name: "Budget planning",
    category: "Spending",
    icon: "target",
    tagline: "A budget you will actually keep.",
    short:
      "Flexible monthly budgets with live progress, rollover and clear alerts before you overspend.",
    description:
      "Static budgets are abandoned by February. MONTRA's budgets are living limits: they update as charges post, warn you at 80%, and let you move money between categories when life changes. Rollover is optional. Everything is opt-in, editable, and reversible.",
    benefits: [
      { title: "Live progress", body: "Every budget reflects spending the moment it happens." },
      { title: "Early warnings", body: "A gentle nudge at 80%, not a scolding after the fact." },
      { title: "Flexible months", body: "Move budget between categories or roll over what's left." },
    ],
    steps: [
      { title: "Start from your average", body: "MONTRA suggests a limit based on your last three months." },
      { title: "Tune the categories", body: "Keep the ones that matter, merge or drop the rest." },
      { title: "Review weekly", body: "A five-minute check keeps the month honest." },
    ],
    demo: "budget",
  },
  {
    slug: "insights",
    name: "Automated financial insights",
    category: "Growth",
    icon: "sparkles",
    tagline: "The thing you would have noticed later.",
    short:
      "Plain-language observations about subscriptions, unusual charges, savings rate and cashflow.",
    description:
      "Insights are not a chatbot bolted onto a dashboard. They are small, specific observations generated from your activity: a subscription that increased, a category that broke its pattern, a savings rate worth protecting. Each one is explainable, dismissible, and links to the evidence behind it.",
    benefits: [
      { title: "Specific, not vague", body: "“Figma increased to Rs 4,480” beats “review your subscriptions.”" },
      { title: "Explainable", body: "Every insight opens the transactions and maths behind it." },
      { title: "Quiet by default", body: "A short weekly digest, not a stream of interruptions." },
    ],
    steps: [
      { title: "Use MONTRA normally", body: "Insights build from your actual activity over time." },
      { title: "Read the weekly digest", body: "Three to five observations, ranked by what matters." },
      { title: "Act or dismiss", body: "Each one links to the next useful action." },
    ],
    demo: "insight",
  },
  {
    slug: "multi-account",
    name: "Multi-account management",
    category: "Money",
    icon: "layers",
    tagline: "Personal and business, without the bleed.",
    short:
      "Separate personal, business and savings accounts with shared access and clean permissions.",
    description:
      "Freelancers and small teams rarely have the luxury of one account. MONTRA keeps personal and business money visually and functionally separate, with per-account permissions, shared visibility for teammates, and transfers between accounts that are explicit about direction.",
    benefits: [
      { title: "Clean separation", body: "Business and personal spending never share a category total." },
      { title: "Shared access", body: "Invite a partner or accountant with view-only or full access." },
      { title: "Fast internal moves", body: "Transfer between your own accounts instantly and track it." },
    ],
    steps: [
      { title: "Add each account", body: "Checking, savings, business, investment." },
      { title: "Name and group them", body: "Give each a purpose so the sidebar stays readable." },
      { title: "Invite who needs access", body: "Set view-only or full permissions per person." },
    ],
    demo: "accounts",
  },
];

export function getFeature(slug: string) {
  return features.find((feature) => feature.slug === slug);
}
