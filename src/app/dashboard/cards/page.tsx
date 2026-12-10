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
  obsidian: "bg-ink",
  lime: "bg-accent",
  frost: "bg-raised border border-line",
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
  const [newLimit, setNewLimit] = useState("1500");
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
    if (!Number.isFinite(limitValue) || limitValue < 100 || limitValue > 10000) {
      setFormError("Limit must be between $100 and $10,000.");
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
            <Plus className="h-3.5 w-3.5" aria-hidden />
            Create virtual card
          </Button>
        }
      />

      <div className="grid gap-3 xl:grid-cols-12">
        <section className="xl:col-span-5">
          <BankCard card={selected} frozen={frozen} />

          <div className="mt-3 grid grid-cols-3 gap-2" role="list" aria-label="Your cards">
            {allCards.map((card) => {
              const active = card.id === selected.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="listitem"
                  onClick={() => selectCard(card.id)}
                  aria-pressed={active}
                  className={`rounded-md border p-2.5 text-left transition-colors ${
                    active
                      ? "border-accent bg-accent/[0.06]"
                      : "border-line bg-surface hover:border-ink/20"
                  }`}
                >
                  <span className={`block h-1.5 w-8 rounded-full ${thumbTone[card.tone]}`} aria-hidden />
                  <span className="mt-2 block truncate text-[0.5625rem] font-medium">
                    {card.name}
                  </span>
                  <span className="block text-[0.5rem] tabular text-muted">
                    •••• {card.last4}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 grid grid-cols-3 divide-x divide-line rounded-lg border border-line bg-surface">
            {[
              { label: "Active", value: String(activeCount) },
              { label: "Frozen", value: String(frozenCount) },
              { label: "Combined limit", value: formatCurrency(combinedLimit, true) },
            ].map((stat) => (
              <div key={stat.label} className="p-3.5">
                <p className="text-[0.5625rem] uppercase tracking-[0.1em] text-muted">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-sm font-semibold tabular">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-3 xl:col-span-7">
          <section className="rounded-lg border border-line bg-surface">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-base font-semibold tracking-tight">
                    {selected.name}
                  </h2>
                  <Badge variant={frozen ? "warning" : "positive"} dot>
                    {frozen ? "Frozen" : "Active"}
                  </Badge>
                </div>
                <p className="mt-0.5 text-[0.6875rem] uppercase tracking-[0.08em] text-muted">
                  {selected.type} · {selected.network} · •••• {selected.last4}
                </p>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted">
                <CreditCard className="h-4 w-4" aria-hidden />
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-4 rounded-md border border-line bg-bg/40 p-3.5">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full ${
                      frozen ? "bg-warning/15 text-warning" : "bg-positive/[0.12] text-positive"
                    }`}
                  >
                    <Snowflake className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-medium">
                      {frozen ? "Card is frozen" : "Freeze this card"}
                    </p>
                    <p className="mt-0.5 text-[0.625rem] text-muted">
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

              <div className="mt-5">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="card-limit" className="text-[0.6875rem] font-medium">
                    Monthly spending limit
                  </label>
                  <span className="font-display text-sm font-semibold tabular">
                    {formatCurrency(limit, true)}
                  </span>
                </div>
                <input
                  id="card-limit"
                  type="range"
                  min={500}
                  max={10000}
                  step={100}
                  value={limit}
                  onChange={(event) =>
                    setCardLimit(selected.id, Number(event.target.value))
                  }
                  className="mt-3 w-full cursor-pointer accent-accent"
                  aria-valuetext={`${formatCurrency(limit, true)} monthly limit`}
                />
                <div className="mt-2 flex justify-between text-[0.5625rem] text-muted">
                  <span>$500</span>
                  <span>$10,000</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-[0.625rem]">
                  <span className="text-muted">
                    Spent {formatCurrency(selected.spent)} ·{" "}
                    <span className={remaining < 200 ? "text-warning" : "text-positive"}>
                      {formatCurrency(remaining)} remaining
                    </span>
                  </span>
                  <span className="tabular text-muted">
                    {Math.round((selected.spent / limit) * 100)}%
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <p className="text-[0.6875rem] font-medium">Card details</p>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setRevealed((value) => !value)}
                      className="inline-flex h-7 items-center gap-1.5 rounded-pill px-2.5 text-[0.625rem] font-medium text-muted transition-colors hover:bg-raised hover:text-ink"
                    >
                      {revealed ? <EyeOff className="h-3 w-3" aria-hidden /> : <Eye className="h-3 w-3" aria-hidden />}
                      {revealed ? "Hide" : "Reveal"}
                    </button>
                    <button
                      type="button"
                      onClick={copyDetails}
                      className="inline-flex h-7 items-center gap-1.5 rounded-pill px-2.5 text-[0.625rem] font-medium text-muted transition-colors hover:bg-raised hover:text-ink"
                    >
                      {copied ? <Check className="h-3 w-3 text-positive" aria-hidden /> : <Copy className="h-3 w-3" aria-hidden />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-md border border-line bg-bg/40 px-3 py-2.5">
                    <p className="text-[0.5rem] uppercase tracking-wider text-muted">Number</p>
                    <p className="mt-0.5 text-xs tracking-[0.1em] tabular">
                      {revealed ? `4812 0934 7720 ${selected.last4}` : `•••• •••• •••• ${selected.last4}`}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-md border border-line bg-bg/40 px-3 py-2.5">
                      <p className="text-[0.5rem] uppercase tracking-wider text-muted">Expiry</p>
                      <p className="mt-0.5 text-xs tabular">{selected.expiry}</p>
                    </div>
                    <div className="rounded-md border border-line bg-bg/40 px-3 py-2.5">
                      <p className="text-[0.5rem] uppercase tracking-wider text-muted">CVV</p>
                      <p className="mt-0.5 text-xs tabular">{revealed ? "482" : "•••"}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-3 flex items-center gap-1.5 text-[0.5625rem] text-muted">
                  <ShieldCheck className="h-3 w-3" aria-hidden />
                  Simulated card details. Nothing here can be charged.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Recent card activity
              </h2>
              <span className="text-[0.5625rem] text-muted">Last 4 charges</span>
            </div>
            <ul className="divide-y divide-line/70">
              {cardActivity.map((tx) => (
                <li key={tx.id} className="flex items-center gap-3 px-5 py-3">
                  <CategoryIcon category={tx.category} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.75rem] font-medium">{tx.merchant}</p>
                    <p className="text-[0.5625rem] text-muted">{formatDate(tx.date)} · {tx.status}</p>
                  </div>
                  <span className="text-[0.75rem] font-semibold tabular">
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
        <div className="space-y-4">
          <Field label="Card name" htmlFor="new-card-name">
            <Input
              id="new-card-name"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="e.g. Figma subscriptions"
              autoFocus
            />
          </Field>
          <Field label="Monthly limit" htmlFor="new-card-limit" hint="USD">
            <Input
              id="new-card-limit"
              type="number"
              min={100}
              max={10000}
              placeholder="1500"
              value={newLimit}
              onChange={(event) => setNewLimit(event.target.value)}
            />
          </Field>
          {formError && (
            <p role="alert" className="text-xs font-medium text-negative">
              {formError}
            </p>
          )}
          <p className="rounded-md border border-line bg-bg/50 p-3 text-[0.625rem] leading-relaxed text-muted">
            The new card is added to this demo session only. It will not survive
            a page refresh and cannot be used for real payments.
          </p>
        </div>
      </Modal>
    </div>
  );
}
