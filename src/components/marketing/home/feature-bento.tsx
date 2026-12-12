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
  lime: "home-bento__account-badge--lime",
  sky: "home-bento__account-badge--sky",
  violet: "home-bento__account-badge--violet",
  sand: "home-bento__account-badge--sand",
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
    <article className={`home-bento__tile ${className ?? ""}`}>
      <span className="home-bento__index tabular">{index}</span>
      {children}
    </article>
  );
}

function TileTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="home-bento__title">{children}</h3>;
}

function TileBody({ children }: { children: React.ReactNode }) {
  return <p className="home-bento__body">{children}</p>;
}

export function FeatureBento() {
  return (
    <section className="section home-bento">
      <div className="shell">
        <SectionIntro
          title={
            <>
              A quieter way to run
              <br className="home-bento__break" /> your money.
            </>
          }
          description="Six things you should not have to think about twice. Each one built to reduce a decision, not add a dashboard."
          action={
            <Link href="/features" className="home-link home-bento__action">
              All features
              <ArrowRight className="home-icon home-icon--sm" aria-hidden />
            </Link>
          }
        />

        <div className="home-bento__grid">
          <Tile index="01" className="home-bento__tile--wide">
            <div className="home-bento__kicker">
              <span className="home-bento__dot home-bento__dot--accent" aria-hidden />
              One truth
            </div>
            <TileTitle>One balance that tells the truth.</TileTitle>
            <TileBody>
              Pending charges, holds and upcoming bills are already in the
              number. No mental arithmetic required.
            </TileBody>
            <div className="home-bento__accounts">
              {accounts.slice(0, 3).map((account) => (
                <div key={account.id} className="home-bento__account">
                  <span
                    className={`home-bento__account-badge ${toneClasses[account.tone]}`}
                  >
                    {account.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="home-bento__account-name">
                    {account.name}
                  </span>
                  <span className="home-bento__account-amount tabular">
                    {formatCurrency(account.balance, true)}
                  </span>
                </div>
              ))}
              <div className="home-bento__total">
                <span>Total available</span>
                <span className="home-bento__total-amount tabular">
                  {formatCurrency(totalBalance)}
                </span>
              </div>
            </div>
          </Tile>

          <Tile index="02" className="home-bento__tile--narrow">
            <div className="home-bento__kicker">
              <span className="home-bento__dot home-bento__dot--gold" aria-hidden />
              Budgets
            </div>
            <TileTitle>Budgets that update themselves.</TileTitle>
            <TileBody>
              Live progress on every category, with a nudge at 80% instead of a
              lecture after.
            </TileBody>
            <div className="home-bento__budgets">
              {budgets.slice(0, 3).map((budget) => {
                const pct = Math.round((budget.spent / budget.limit) * 100);
                return (
                  <div key={budget.id} className="home-bento__budget">
                    <div className="home-bento__budget-head">
                      <span className="home-bento__budget-name">{budget.name}</span>
                      <span className="home-bento__budget-meta tabular">
                        {formatCurrency(budget.spent, true)} /{" "}
                        {formatCurrency(budget.limit, true)}
                      </span>
                    </div>
                    <div className="home-bento__meter">
                      <div
                        className={
                          pct > 85
                            ? "home-bento__meter-fill home-bento__meter-fill--over"
                            : "home-bento__meter-fill"
                        }
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </Tile>

          <Tile index="03" className="home-bento__tile--narrow">
            <div className="home-bento__kicker">
              <CreditCard className="home-icon home-icon--sm" aria-hidden />
              Cards
            </div>
            <TileTitle>Limits that actually hold.</TileTitle>
            <TileBody>
              Virtual cards per vendor, instant freeze, and a limit that is
              enforced at the moment of the charge.
            </TileBody>
            <div className="home-bento__card">
              <div className="home-bento__card-head">
                <span className="home-bento__card-brand">MONTRA</span>
                <span className="home-bento__card-kind">Virtual</span>
              </div>
              <p className="home-bento__card-number tabular">
                •••• •••• •••• 8871
              </p>
              <div className="home-bento__card-foot">
                <span>Jordan Ellis</span>
                <span className="tabular">03/28</span>
              </div>
              <span className="home-bento__card-chip" aria-hidden />
            </div>
            <div className="home-bento__limit">
              <span className="home-bento__limit-label">Monthly limit</span>
              <span className="home-bento__limit-value tabular">Rs 87,360 / Rs 420,000</span>
            </div>
            <div className="home-bento__meter">
              <div className="home-bento__meter-fill home-bento__meter-fill--21" />
            </div>
          </Tile>

          <Tile index="04" className="home-bento__tile--wide">
            <div className="home-bento__kicker">
              <Sparkles className="home-icon home-icon--sm" aria-hidden />
              Insight
            </div>
            <TileTitle>Insight, not another dashboard.</TileTitle>
            <TileBody>
              Specific observations from your own activity, each one linked to
              the evidence behind it.
            </TileBody>
            <div className="home-bento__insight">
              <div className="home-bento__insight-row">
                <span className="home-bento__insight-icon">
                  <Sparkles className="home-icon home-icon--xs" aria-hidden />
                </span>
                <div>
                  <p className="home-bento__insight-text">
                    Figma renewed at Rs 4,480/month, up from Rs 3,360. Two other
                    subscriptions renew this week.
                  </p>
                  <p className="home-bento__insight-meta">
                    From 6 recurring charges · Dec 8
                  </p>
                </div>
              </div>
              <div className="home-bento__insight-spark">
                <Sparkline
                  values={[18, 22, 20, 28, 26, 34, 30, 42, 38, 46]}
                  height={40}
                  className="home-spark"
                  strokeWidth={1.5}
                  animate={false}
                />
              </div>
            </div>
          </Tile>

          <Tile index="05" className="home-bento__tile--half">
            <div className="home-bento__kicker">
              <Send className="home-icon home-icon--sm" aria-hidden />
              Payments
            </div>
            <TileTitle>Payments in one screen.</TileTitle>
            <TileBody>
              Recipient, amount, fee and arrival time, decided together instead
              of one field at a time.
            </TileBody>
            <div className="home-bento__payments">
              <div className="home-bento__people">
                {["MC", "HS", "NW", "PR"].map((initials, index) => (
                  <span
                    key={initials}
                    className={
                      index === 0
                        ? "home-bento__person is-active"
                        : "home-bento__person"
                    }
                  >
                    {initials}
                  </span>
                ))}
                <span className="home-bento__person home-bento__person--add">
                  +
                </span>
              </div>
              <div className="home-bento__send">
                <div>
                  <p className="home-bento__send-to">To Maya Chen</p>
                  <p className="home-bento__send-amount tabular">Rs 117,600.00</p>
                </div>
                <span className="home-bento__send-btn">
                  Send
                  <ArrowUpRight className="home-icon home-icon--xs" aria-hidden />
                </span>
              </div>
            </div>
          </Tile>

          <Tile index="06" className="home-bento__tile--half">
            <div className="home-bento__kicker">
              <span className="home-bento__dot home-bento__dot--violet" aria-hidden />
              Separation
            </div>
            <TileTitle>Personal and business, without the bleed.</TileTitle>
            <TileBody>
              Two contexts in one workspace, with separate categories,
              permissions and reports.
            </TileBody>
            <div className="home-bento__split">
              <div className="home-bento__context">
                <p className="home-bento__context-label">Personal</p>
                <p className="home-bento__context-value tabular">Rs 17,004,400</p>
                <div className="home-bento__context-bars">
                  <div className="home-bento__context-track">
                    <div className="home-bento__context-fill home-bento__context-fill--chart3 home-bento__context-fill--66" />
                  </div>
                  <div className="home-bento__context-track">
                    <div className="home-bento__context-fill home-bento__context-fill--accent home-bento__context-fill--50" />
                  </div>
                </div>
              </div>
              <div className="home-bento__context">
                <p className="home-bento__context-label">Business</p>
                <p className="home-bento__context-value tabular">Rs 19,065,200</p>
                <div className="home-bento__context-bars">
                  <div className="home-bento__context-track">
                    <div className="home-bento__context-fill home-bento__context-fill--chart5 home-bento__context-fill--75" />
                  </div>
                  <div className="home-bento__context-track">
                    <div className="home-bento__context-fill home-bento__context-fill--chart4 home-bento__context-fill--33" />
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
