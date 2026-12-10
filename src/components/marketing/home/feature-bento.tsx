import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Send,
  Sparkles,
} from "lucide-react";
import { accounts, totalBalance } from "@/data/accounts";
import { budgets } from "@/data/budgets";
import { Sparkline } from "@/components/charts/sparkline";
import { formatCurrency } from "@/lib/utils";
import { SectionIntro } from "../section-intro";

const toneClasses: Record<string, string> = {
  lime: "bg-chart1/20 text-ink",
  sky: "bg-chart3/20 text-ink",
  violet: "bg-chart5/20 text-ink",
  sand: "bg-chart4/20 text-ink",
};

function Tile({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index: string;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-lg border border-line bg-surface p-6 transition-[border-color,background-color] duration-300 hover:border-ink/20 md:p-7 ${className ?? ""}`}
    >
      <span className="absolute right-6 top-6 text-[0.625rem] font-medium tabular text-muted">
        {index}
      </span>
      {children}
    </article>
  );
}

function TileTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-7 font-display text-lg font-semibold tracking-[-0.02em] md:text-xl">
      {children}
    </h3>
  );
}

function TileBody({ children }: { children: React.ReactNode }) {
  return <p className="mt-1.5 max-w-sm text-[0.8125rem] leading-relaxed text-muted">{children}</p>;
}

export function FeatureBento() {
  return (
    <section className="section">
      <div className="shell">
        <SectionIntro
          title={
            <>
              A quieter way to run
              <br className="hidden sm:block" /> your money.
            </>
          }
          description="Six things you should not have to think about twice. Each one built to reduce a decision, not add a dashboard."
          action={
            <Link
              href="/features"
              className="link-underline inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink"
            >
              All features
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />

        <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-12">
          <Tile index="01" className="md:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
              One truth
            </div>
            <TileTitle>One balance that tells the truth.</TileTitle>
            <TileBody>
              Pending charges, holds and upcoming bills are already in the
              number. No mental arithmetic required.
            </TileBody>
            <div className="mt-7 space-y-1.5">
              {accounts.slice(0, 3).map((account) => (
                <div
                  key={account.id}
                  className="flex items-center gap-3 rounded-md border border-line/70 bg-bg/60 px-3 py-2.5"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.5625rem] font-bold ${toneClasses[account.tone]}`}
                  >
                    {account.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="flex-1 truncate text-[0.6875rem] font-medium">
                    {account.name}
                  </span>
                  <span className="text-[0.6875rem] font-semibold tabular">
                    {formatCurrency(account.balance, true)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between px-1 pt-1.5 text-[0.625rem] text-muted">
                <span>Total available</span>
                <span className="font-semibold text-ink tabular">
                  {formatCurrency(totalBalance)}
                </span>
              </div>
            </div>
          </Tile>

          <Tile index="02" className="md:col-span-5">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-chart3" aria-hidden />
              Budgets
            </div>
            <TileTitle>Budgets that update themselves.</TileTitle>
            <TileBody>
              Live progress on every category, with a nudge at 80% instead of a
              lecture after.
            </TileBody>
            <div className="mt-7 space-y-4">
              {budgets.slice(0, 3).map((budget) => {
                const pct = Math.round((budget.spent / budget.limit) * 100);
                return (
                  <div key={budget.id}>
                    <div className="flex items-center justify-between text-[0.6875rem]">
                      <span className="font-medium">{budget.name}</span>
                      <span className="tabular text-muted">
                        {formatCurrency(budget.spent, true)} /{" "}
                        {formatCurrency(budget.limit, true)}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
                      <div
                        className={`h-full rounded-full ${pct > 85 ? "bg-negative" : "bg-accent"}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Tile>

          <Tile index="03" className="md:col-span-5">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <CreditCard className="h-3.5 w-3.5" aria-hidden />
              Cards
            </div>
            <TileTitle>Limits that actually hold.</TileTitle>
            <TileBody>
              Virtual cards per vendor, instant freeze, and a limit that is
              enforced at the moment of the charge.
            </TileBody>
            <div className="relative mt-7 overflow-hidden rounded-md bg-ink p-4 text-bg shadow-lift">
              <div className="flex items-start justify-between">
                <span className="font-display text-xs font-bold tracking-[0.18em]">
                  MONTRA
                </span>
                <span className="text-[0.5625rem] uppercase tracking-[0.16em] text-bg/70">
                  Virtual
                </span>
              </div>
              <p className="mt-8 text-[0.8125rem] tracking-[0.22em] text-bg/80 tabular">
                •••• •••• •••• 8871
              </p>
              <div className="mt-4 flex items-end justify-between text-[0.5625rem] uppercase tracking-wider text-bg/70">
                <span>Jordan Ellis</span>
                <span className="tabular">03/28</span>
              </div>
              <span className="absolute right-4 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-accent/20" aria-hidden />
            </div>
            <div className="mt-4 flex items-center justify-between text-[0.625rem]">
              <span className="text-muted">Monthly limit</span>
              <span className="font-medium tabular">$312 / $1,500</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-raised">
              <div className="h-full w-[21%] rounded-full bg-accent" />
            </div>
          </Tile>

          <Tile index="04" className="md:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Insight
            </div>
            <TileTitle>Insight, not another dashboard.</TileTitle>
            <TileBody>
              Specific observations from your own activity, each one linked to
              the evidence behind it.
            </TileBody>
            <div className="mt-7 rounded-md border border-line bg-bg/60 p-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-text">
                  <Sparkles className="h-3 w-3" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-medium leading-relaxed">
                    Figma renewed at $16/month, up from $12. Two other
                    subscriptions renew this week.
                  </p>
                  <p className="mt-1 text-[0.625rem] text-muted">
                    From 6 recurring charges · Dec 8
                  </p>
                </div>
              </div>
              <div className="mt-4 h-10 border-t border-line/60 pt-2">
                <Sparkline
                  values={[18, 22, 20, 28, 26, 34, 30, 42, 38, 46]}
                  height={40}
                  className="h-full w-full"
                  strokeWidth={1.5}
                  animate={false}
                />
              </div>
            </div>
          </Tile>

          <Tile index="05" className="md:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <Send className="h-3.5 w-3.5" aria-hidden />
              Payments
            </div>
            <TileTitle>Payments in one screen.</TileTitle>
            <TileBody>
              Recipient, amount, fee and arrival time, decided together instead
              of one field at a time.
            </TileBody>
            <div className="mt-7 rounded-md border border-line bg-bg/60 p-4">
              <div className="flex items-center gap-2.5">
                {["MC", "HS", "NW", "PR"].map((initials, index) => (
                  <span
                    key={initials}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border text-[0.5625rem] font-bold ${
                      index === 0
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-line bg-surface text-muted"
                    }`}
                  >
                    {initials}
                  </span>
                ))}
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-line text-muted">
                  +
                </span>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-line/60 pt-3">
                <div>
                  <p className="text-[0.5625rem] uppercase tracking-wider text-muted">
                    To Maya Chen
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold tabular">
                    $420.00
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-pill bg-ink px-3 py-1.5 text-[0.625rem] font-medium text-bg">
                  Send
                  <ArrowUpRight className="h-3 w-3" aria-hidden />
                </span>
              </div>
            </div>
          </Tile>

          <Tile index="06" className="md:col-span-6">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-chart5" aria-hidden />
              Separation
            </div>
            <TileTitle>Personal and business, without the bleed.</TileTitle>
            <TileBody>
              Two contexts in one workspace, with separate categories,
              permissions and reports.
            </TileBody>
            <div className="mt-7 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-line bg-bg/60 p-3">
                <p className="text-[0.5625rem] uppercase tracking-wider text-muted">
                  Personal
                </p>
                <p className="mt-1.5 font-display text-base font-semibold tabular">
                  $60,730
                </p>
                <div className="mt-3 space-y-1">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                    <div className="h-full w-2/3 rounded-full bg-chart3" />
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                    <div className="h-full w-1/2 rounded-full bg-accent" />
                  </div>
                </div>
              </div>
              <div className="rounded-md border border-line bg-bg/60 p-3">
                <p className="text-[0.5625rem] uppercase tracking-wider text-muted">
                  Business
                </p>
                <p className="mt-1.5 font-display text-base font-semibold tabular">
                  $68,090
                </p>
                <div className="mt-3 space-y-1">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                    <div className="h-full w-3/4 rounded-full bg-chart5" />
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-raised">
                    <div className="h-full w-1/3 rounded-full bg-chart4" />
                  </div>
                </div>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
