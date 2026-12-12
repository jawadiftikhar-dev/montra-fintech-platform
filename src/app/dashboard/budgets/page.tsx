"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowUpRight,
  MoreHorizontal,
  Plus,
  Target,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Field, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import {
  Dropdown,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui/dropdown";
import { EmptyState } from "@/components/ui/states";
import { useToast } from "@/components/ui/toast";
import { useBankStore } from "@/stores/bank-store";
import { type Budget } from "@/data/budgets";
import { formatCurrency } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Give it a name you will recognise."),
  category: z.string().min(1, "Pick a category."),
  limit: z.coerce
    .number({ invalid_type_error: "Enter a number." })
    .min(2800, "At least Rs 2,800.")
    .max(5600000, "The demo cap is Rs 5,600,000."),
});

type Values = z.infer<typeof schema>;

const tones: Budget["tone"][] = ["lime", "sky", "violet", "sand", "clay", "mint"];

const budgetToneClass: Record<Budget["tone"], string> = {
  lime: "dash-dot--chart1",
  sky: "dash-dot--chart3",
  violet: "dash-dot--chart5",
  sand: "dash-dot--chart4",
  clay: "dash-dot--chart6",
  mint: "dash-dot--chart2",
};

const categoryOptions = [
  "Groceries",
  "Dining",
  "Transport",
  "Subscriptions",
  "Shopping",
  "Health",
  "Travel",
  "Software",
  "Utilities",
];

export default function BudgetsPage() {
  const { toast } = useToast();
  const budgets = useBankStore((state) => state.budgets);
  const addBudget = useBankStore((state) => state.addBudget);
  const removeBudget = useBankStore((state) => state.removeBudget);
  const updateBudgetLimit = useBankStore((state) => state.updateBudgetLimit);
  const [modalOpen, setModalOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", category: "Groceries", limit: 140000 },
  });

  const totalLimit = budgets.reduce((sum, budget) => sum + budget.limit, 0);
  const totalSpent = budgets.reduce((sum, budget) => sum + budget.spent, 0);
  const remaining = totalLimit - totalSpent;
  const overCount = budgets.filter((budget) => budget.spent > budget.limit).length;

  function onSubmit(values: Values) {
    addBudget({
      id: `bud-${Date.now()}`,
      name: values.name.trim(),
      category: values.category,
      limit: values.limit,
      spent: 0,
      period: "Monthly",
      tone: tones[budgets.length % tones.length],
    });
    setModalOpen(false);
    reset();
    toast({
      title: "Budget created",
      description: `${values.name} starts with a ${formatCurrency(values.limit, true)} limit.`,
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Limits that flex with you"
        title="Budgets"
        description="Monthly limits that update as you spend, with a nudge before the overspend, not after."
        actions={
          <Button variant="accent" size="sm" onClick={() => setModalOpen(true)}>
            <Plus className="dash-btn-icon" aria-hidden />
            New budget
          </Button>
        }
      />

      <div className="dash-budget-summary">
        <div className="dash-budget-summary__head">
          <div>
            <p className="dash-budget-summary__label">December plan</p>
            <p className="dash-budget-summary__total tabular">
              {formatCurrency(totalSpent)}{" "}
              <span className="dash-budget-summary__total-sub">
                of {formatCurrency(totalLimit, true)}
              </span>
            </p>
          </div>
          <div className="dash-budget-summary__metrics">
            <div>
              <p className="dash-budget-summary__metric-label">Remaining</p>
              <p className={`dash-budget-summary__metric-value tabular ${remaining < 0 ? "dash-tone--negative" : "dash-tone--positive"}`}>
                {remaining < 0 ? "−" : ""}
                {formatCurrency(Math.abs(remaining), true)}
              </p>
            </div>
            <div>
              <p className="dash-budget-summary__metric-label">Over budget</p>
              <p className="dash-budget-summary__metric-value tabular">{overCount} category</p>
            </div>
            <Badge variant={overCount > 0 ? "warning" : "positive"} dot>
              {overCount > 0 ? "Needs attention" : "On plan"}
            </Badge>
          </div>
        </div>
        <Progress
          value={Math.min(totalSpent, totalLimit)}
          max={totalLimit}
          label="Overall budget usage"
          tone={totalSpent > totalLimit ? "negative" : "accent"}
          className="dash-budget-summary__progress"
        />
        <p className="dash-budget-summary__usage">
          {Math.round((totalSpent / totalLimit) * 100)}% used · resets in 21 days
        </p>
      </div>

      {budgets.length === 0 ? (
        <EmptyState
          className="dash-budgets__empty"
          title="No budgets yet"
          description="Create your first limit and MONTRA will track it against every charge."
          icon={Target}
          action={
            <Button variant="accent" size="sm" onClick={() => setModalOpen(true)}>
              Create a budget
            </Button>
          }
        />
      ) : (
        <div className="dash-budgets-grid">
          {budgets.map((budget) => {
            const pct = Math.round((budget.spent / budget.limit) * 100);
            const left = budget.limit - budget.spent;
            const over = left < 0;
            return (
              <article key={budget.id} className="dash-budget-card">
                <div className="dash-budget-card__head">
                  <div className="dash-budget-card__identity">
                    <span className={`dash-dot ${budgetToneClass[budget.tone]}`} aria-hidden />
                    <div>
                      <h2 className="dash-budget-card__name">{budget.name}</h2>
                      <p className="dash-budget-card__meta">
                        {budget.category} · Monthly
                      </p>
                    </div>
                  </div>
                  <Dropdown
                    trigger={({ toggle }) => (
                      <button
                        type="button"
                        onClick={toggle}
                        aria-label={`Actions for ${budget.name}`}
                        className="dash-budget-card__menu-btn"
                      >
                        <MoreHorizontal className="dash-budget-card__menu-icon" aria-hidden />
                      </button>
                    )}
                  >
                    {(close) => (
                      <>
                        <DropdownItem
                          icon={ArrowUpRight}
                          onClick={() => {
                            close();
                            updateBudgetLimit(budget.id, budget.limit + 14000);
                            toast({
                              title: "Limit increased",
                              description: `${budget.name} is now ${formatCurrency(budget.limit + 14000, true)}.`,
                            });
                          }}
                        >
                          Increase limit by Rs 14,000
                        </DropdownItem>
                        <DropdownItem
                          icon={Wallet}
                          onClick={() => {
                            close();
                            updateBudgetLimit(budget.id, Math.max(2800, budget.limit - 14000));
                            toast({
                              title: "Limit decreased",
                              description: `${budget.name} is now ${formatCurrency(Math.max(2800, budget.limit - 14000), true)}.`,
                              variant: "info",
                            });
                          }}
                        >
                          Decrease limit by Rs 14,000
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem
                          danger
                          onClick={() => {
                            close();
                            removeBudget(budget.id);
                            toast({
                              title: "Budget removed",
                              description: `${budget.name} was deleted from this demo session.`,
                              variant: "info",
                            });
                          }}
                        >
                          Remove budget
                        </DropdownItem>
                      </>
                    )}
                  </Dropdown>
                </div>

                <div className="dash-budget-card__figures">
                  <p className="dash-budget-card__spent tabular">
                    {formatCurrency(budget.spent, true)}
                  </p>
                  <p className="dash-budget-card__limit tabular">
                    of {formatCurrency(budget.limit, true)}
                  </p>
                </div>
                <Progress
                  value={Math.min(budget.spent, budget.limit)}
                  max={budget.limit}
                  label={`${budget.name} budget usage`}
                  tone={over ? "negative" : pct > 80 ? "warning" : "accent"}
                  className="dash-budget-card__progress"
                />
                <div className="dash-budget-card__foot">
                  <span className={`dash-budget-card__delta ${over ? "dash-tone--negative" : "dash-tone--positive"}`}>
                    {over ? (
                      <TrendingDown className="dash-budget-card__delta-icon" aria-hidden />
                    ) : (
                      <TrendingUp className="dash-budget-card__delta-icon" aria-hidden />
                    )}
                    {over
                      ? `Over by ${formatCurrency(Math.abs(left))}`
                      : `${formatCurrency(left)} left`}
                  </span>
                  <span className="dash-budget-card__pct tabular">{pct}%</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="dash-budgets-note">
        Budgets in this demo are stored in the session only and reset on
        refresh. Nothing is synced to a bank.
      </p>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create a budget"
        description="A monthly ceiling for one category. You can change or delete it any time."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="accent" size="sm" onClick={handleSubmit(onSubmit)}>
              Create budget
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="dash-budget-form">
          <Field label="Budget name" htmlFor="budget-name" error={errors.name?.message}>
            <Input
              id="budget-name"
              placeholder="e.g. Dining out"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
          </Field>
          <div className="dash-budget-form__grid">
            <Field label="Category" htmlFor="budget-category" error={errors.category?.message}>
              <Select id="budget-category" {...register("category")}>
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Monthly limit" htmlFor="budget-limit" hint="PKR" error={errors.limit?.message}>
              <Input
                id="budget-limit"
                type="number"
                min={2800}
                max={5600000}
                placeholder="500"
                aria-invalid={Boolean(errors.limit)}
                {...register("limit")}
              />
            </Field>
          </div>
          <p className="dash-budget-form__note">
            Starts at Rs 0 spent. New charges in this category will count against
            it in the full product; this demo does not connect to a live ledger.
          </p>
          <button type="submit" className="sr-only">
            Create budget
          </button>
        </form>
      </Modal>
    </div>
  );
}
