"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Plus,
  ShieldCheck,
  Snowflake,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { BankCard } from "@/components/dashboard/bank-card";
import { CategoryIcon } from "@/components/dashboard/category-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Switch } from "@/components/ui/switch";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { useBankStore } from "@/stores/bank-store";
import { cards } from "@/data/cards";
import { transactions } from "@/data/transactions";
import { formatCurrency, formatDate } from "@/lib/utils";

const thumbTone: Record<string, string> = {
  obsidian: "dash-card-thumb__tone--ink",
  lime: "dash-card-thumb__tone--accent",
  frost: "dash-card-thumb__tone--raised",
};

export default function CardsPage() {
  const { toast } = useToast();
  const {
    frozenCards,
    cardLimits,
    extraCards,
    toggleCardFreeze,
    setCardLimit,
    addCard,
  } = useBankStore();

  const allCards = [...cards, ...extraCards];
  const [selectedId, setSelectedId] = useState(cards[0].id);
  const selected = allCards.find((card) => card.id === selectedId) ?? allCards[0];

  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newLimit, setNewLimit] = useState("420000");
  const [formError, setFormError] = useState<string | null>(null);

  const frozen = frozenCards[selected.id] ?? false;
  const limit = cardLimits[selected.id] ?? selected.limit;
  const remaining = Math.max(0, limit - selected.spent);

  const cardActivity = transactions
    .filter((tx) => tx.accountId === selected.accountId && tx.method === "Card")
    .slice(0, 4);

  const activeCount = allCards.filter((card) => !frozenCards[card.id]).length;
  const frozenCount = allCards.filter((card) => frozenCards[card.id]).length;
  const combinedLimit = allCards.reduce(
    (sum, card) => sum + (cardLimits[card.id] ?? card.limit),
    0,
  );

  function selectCard(id: string) {
    setSelectedId(id);
    setRevealed(false);
    setCopied(false);
  }

  async function copyDetails() {
    const number = `4812 0934 7720 ${selected.last4}`;
    try {
      await navigator.clipboard.writeText(number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Card number copied",
        description: "This is a simulated number, not a real card.",
      });
    } catch {
      toast({
        title: "Clipboard unavailable",
        description: "Your browser blocked clipboard access.",
        variant: "error",
      });
    }
  }

  function createCard() {
    if (newName.trim().length < 2) {
      setFormError("Give the card a name (2+ characters).");
      return;
    }
    const limitValue = Number(newLimit);
    if (!Number.isFinite(limitValue) || limitValue < 28000 || limitValue > 2800000) {
      setFormError("Limit must be between Rs 28,000 and Rs 2,800,000.");
      return;
    }

    const id = `card-new-${Date.now()}`;
    addCard({
      id,
      name: newName.trim(),
      type: "virtual",
      network: "Visa",
      last4: String(Math.floor(1000 + Math.random() * 9000)),
      expiry: "06/29",
      holder: "Jordan Ellis",
      frozen: false,
      limit: limitValue,
      spent: 0,
      tone: "lime",
      accountId: "acc-checking",
    });
    setModalOpen(false);
    setNewName("");
    setNewLimit("1500");
    setFormError(null);
    selectCard(id);
    toast({
      title: "Virtual card created",
      description: `${newName.trim()} is ready with a ${formatCurrency(limitValue, true)} limit.`,
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Virtual first"
        title="Cards"
        description="Freeze instantly, set a limit that holds, and keep a separate card for every vendor."
        actions={
          <Button variant="accent" size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="dash-btn-icon" aria-hidden />
            Create virtual card
          </Button>
        }
      />

      <div className="dash-cards-layout">
        <section className="dash-cards-col">
          <BankCard card={selected} frozen={frozen} />

          <div className="dash-card-thumbs" role="list" aria-label="Your cards">
            {allCards.map((card) => {
              const active = card.id === selected.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="listitem"
                  onClick={() => selectCard(card.id)}
                  aria-pressed={active}
                  className="dash-card-thumb"
                >
                  <span
                    className={`dash-card-thumb__tone ${thumbTone[card.tone]}`}
                    aria-hidden
                  />
                  <span className="dash-card-thumb__name">{card.name}</span>
                  <span className="dash-card-thumb__last4 tabular">
                    •••• {card.last4}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="dash-card-stats">
            {[
              { label: "Active", value: String(activeCount) },
              { label: "Frozen", value: String(frozenCount) },
              { label: "Combined limit", value: formatCurrency(combinedLimit, true) },
            ].map((stat) => (
              <div key={stat.label} className="dash-card-stats__item">
                <p className="dash-card-stats__label">{stat.label}</p>
                <p className="dash-card-stats__value tabular">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="dash-cards-main">
          <section className="dash-card-detail">
            <div className="dash-card-detail__head">
              <div>
                <div className="dash-card-detail__title-row">
                  <h2 className="dash-card-detail__title">{selected.name}</h2>
                  <Badge variant={frozen ? "warning" : "positive"} dot>
                    {frozen ? "Frozen" : "Active"}
                  </Badge>
                </div>
                <p className="dash-card-detail__meta">
                  {selected.type} · {selected.network} · •••• {selected.last4}
                </p>
              </div>
              <span className="dash-card-detail__glyph">
                <CreditCard className="dash-card-detail__glyph-icon" aria-hidden />
              </span>
            </div>

            <div className="dash-card-detail__body">
              <div className="dash-freeze">
                <div className="dash-freeze__left">
                  <span
                    className={`dash-freeze__icon ${frozen ? "is-frozen" : "is-active"}`}
                  >
                    <Snowflake className="dash-freeze__icon-glyph" aria-hidden />
                  </span>
                  <div>
                    <p className="dash-freeze__title">
                      {frozen ? "Card is frozen" : "Freeze this card"}
                    </p>
                    <p className="dash-freeze__text">
                      {frozen
                        ? "New charges are declined until you unfreeze it."
                        : "Instant, reversible, and applies to every merchant."}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={frozen}
                  label={`Freeze ${selected.name}`}
                  onChange={() => {
                    toggleCardFreeze(selected.id);
                    toast({
                      title: frozen ? "Card unfrozen" : "Card frozen",
                      description: frozen
                        ? "Charges will be approved again immediately."
                        : "New charges will be declined until you unfreeze it.",
                      variant: frozen ? "success" : "info",
                    });
                  }}
                />
              </div>

              <div className="dash-limit">
                <div className="dash-limit__head">
                  <label htmlFor="card-limit" className="dash-limit__label">
                    Monthly spending limit
                  </label>
                  <span className="dash-limit__value tabular">
                    {formatCurrency(limit, true)}
                  </span>
                </div>
                <input
                  id="card-limit"
                  type="range"
                  min={140000}
                  max={2800000}
                  step={28000}
                  value={limit}
                  onChange={(event) =>
                    setCardLimit(selected.id, Number(event.target.value))
                  }
                  className="dash-limit__range"
                  aria-valuetext={`${formatCurrency(limit, true)} monthly limit`}
                />
                <div className="dash-limit__scale">
                  <span>Rs 140,000</span>
                  <span>Rs 2,800,000</span>
                </div>
                <div className="dash-limit__meta">
                  <span className="dash-limit__spent">
                    Spent {formatCurrency(selected.spent)} ·{" "}
                    <span className={remaining < 56000 ? "dash-limit__remaining--warning" : "dash-limit__remaining--positive"}>
                      {formatCurrency(remaining)} remaining
                    </span>
                  </span>
                  <span className="dash-limit__pct tabular">
                    {Math.round((selected.spent / limit) * 100)}%
                  </span>
                </div>
              </div>

              <div className="dash-card-details">
                <div className="dash-card-details__head">
                  <p className="dash-card-details__heading">Card details</p>
                  <div className="dash-card-details__actions">
                    <button
                      type="button"
                      onClick={() => setRevealed((value) => !value)}
                      className="dash-card-details__btn"
                    >
                      {revealed ? <EyeOff className="dash-card-details__btn-icon" aria-hidden /> : <Eye className="dash-card-details__btn-icon" aria-hidden />}
                      {revealed ? "Hide" : "Reveal"}
                    </button>
                    <button
                      type="button"
                      onClick={copyDetails}
                      className="dash-card-details__btn"
                    >
                      {copied ? <Check className="dash-card-details__btn-icon dash-tone--positive" aria-hidden /> : <Copy className="dash-card-details__btn-icon" aria-hidden />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="dash-card-details__grid">
                  <div className="dash-card-details__field">
                    <p className="dash-card-details__field-label">Number</p>
                    <p className="dash-card-details__field-value dash-card-details__field-value--number tabular">
                      {revealed ? `4812 0934 7720 ${selected.last4}` : `•••• •••• •••• ${selected.last4}`}
                    </p>
                  </div>
                  <div className="dash-card-details__pair">
                    <div className="dash-card-details__field">
                      <p className="dash-card-details__field-label">Expiry</p>
                      <p className="dash-card-details__field-value tabular">{selected.expiry}</p>
                    </div>
                    <div className="dash-card-details__field">
                      <p className="dash-card-details__field-label">CVV</p>
                      <p className="dash-card-details__field-value tabular">{revealed ? "482" : "•••"}</p>
                    </div>
                  </div>
                </div>
                <p className="dash-card-details__note">
                  <ShieldCheck className="dash-card-details__note-icon" aria-hidden />
                  Simulated card details. Nothing here can be charged.
                </p>
              </div>
            </div>
          </section>

          <section className="dash-card-activity">
            <div className="dash-card-activity__head">
              <h2 className="dash-card-activity__title">Recent card activity</h2>
              <span className="dash-card-activity__hint">Last 4 charges</span>
            </div>
            <ul className="dash-card-activity__list">
              {cardActivity.map((tx) => (
                <li key={tx.id} className="dash-card-activity__item">
                  <CategoryIcon category={tx.category} size="sm" />
                  <div className="dash-card-activity__body">
                    <p className="dash-card-activity__merchant">{tx.merchant}</p>
                    <p className="dash-card-activity__meta">{formatDate(tx.date)} · {tx.status}</p>
                  </div>
                  <span className="dash-card-activity__amount tabular">
                    −{formatCurrency(Math.abs(tx.amount))}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create a virtual card"
        description="One card per vendor keeps the blast radius small. You can freeze it or change the limit at any time."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="accent" size="sm" onClick={createCard}>
              Create card
            </Button>
          </>
        }
      >
        <div className="dash-card-form">
          <Field label="Card name" htmlFor="new-card-name">
            <Input
              id="new-card-name"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="e.g. Figma subscriptions"
              autoFocus
            />
          </Field>
          <Field label="Monthly limit" htmlFor="new-card-limit" hint="PKR">
            <Input
              id="new-card-limit"
              type="number"
              min={28000}
              max={2800000}
              placeholder="1500"
              value={newLimit}
              onChange={(event) => setNewLimit(event.target.value)}
            />
          </Field>
          {formError && (
            <p role="alert" className="dash-card-form__error">
              {formError}
            </p>
          )}
          <p className="dash-card-form__note">
            The new card is added to this demo session only. It will not survive
            a page refresh and cannot be used for real payments.
          </p>
        </div>
      </Modal>
    </div>
  );
}
