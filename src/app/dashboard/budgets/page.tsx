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
import { budgetTones, type Budget } from "@/data/budgets";
import { formatCurrency } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Give it a name you will recognise."),
  category: z.string().min(1, "Pick a category."),
  limit: z.coerce
    .number({ invalid_type_error: "Enter a number." })
    .min(10, "At least $10.")
    .max(20000, "The demo cap is $20,000."),
});

type Values = z.infer<typeof schema>;

const tones: Budget["tone"][] = ["lime", "sky", "violet", "sand", "clay", "mint"];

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
    defaultValues: { name: "", category: "Groceries", limit: 500 },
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
            <Plus className="h-3.5 w-3.5" aria-hidden />
            New budget
          </Button>
        }
      />

      <div className="rounded-lg border border-line bg-surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-muted">
              December plan
            </p>
            <p className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.04em] tabular">
              {formatCurrency(totalSpent)}{" "}
              <span className="text-sm font-normal text-muted">
                of {formatCurrency(totalLimit, true)}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[0.6875rem]">
            <div>
              <p className="text-muted">Remaining</p>
              <p className={`mt-0.5 font-semibold tabular ${remaining < 0 ? "text-negative" : "text-positive"}`}>
                {remaining < 0 ? "−" : ""}
                {formatCurrency(Math.abs(remaining), true)}
              </p>
            </div>
            <div>
              <p className="text-muted">Over budget</p>
              <p className="mt-0.5 font-semibold tabular">{overCount} category</p>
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
          className="mt-4 h-2"
        />
        <p className="mt-2 text-[0.625rem] text-muted">
          {Math.round((totalSpent / totalLimit) * 100)}% used · resets in 21 days
        </p>
      </div>

      {budgets.length === 0 ? (
        <EmptyState
          className="mt-4"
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
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {budgets.map((budget) => {
            const pct = Math.round((budget.spent / budget.limit) * 100);
            const left = budget.limit - budget.spent;
            const over = left < 0;
            return (
              <article
                key={budget.id}
                className="group flex flex-col rounded-lg border border-line bg-surface p-5 transition-colors hover:border-ink/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`h-2 w-2 rounded-full ${budgetTones[budget.tone]}`} aria-hidden />
                    <div>
                      <h2 className="font-display text-[0.875rem] font-semibold tracking-tight">
                        {budget.name}
                      </h2>
                      <p className="text-[0.5625rem] uppercase tracking-[0.1em] text-muted">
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
                        className="rounded-full p-1.5 text-muted transition-colors hover:bg-raised hover:text-ink"
                      >
                        <MoreHorizontal className="h-4 w-4" aria-hidden />
                      </button>
                    )}
                  >
                    {(close) => (
                      <>
                        <DropdownItem
                          icon={ArrowUpRight}
                          onClick={() => {
                            close();
                            updateBudgetLimit(budget.id, budget.limit + 50);
                            toast({
                              title: "Limit increased",
                              description: `${budget.name} is now ${formatCurrency(budget.limit + 50, true)}.`,
                            });
                          }}
                        >
                          Increase limit by $50
                        </DropdownItem>
                        <DropdownItem
                          icon={Wallet}
                          onClick={() => {
                            close();
                            updateBudgetLimit(budget.id, Math.max(10, budget.limit - 50));
                            toast({
                              title: "Limit decreased",
                              description: `${budget.name} is now ${formatCurrency(Math.max(10, budget.limit - 50), true)}.`,
                              variant: "info",
                            });
                          }}
                        >
                          Decrease limit by $50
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

                <div className="mt-5 flex items-baseline justify-between">
                  <p className="font-display text-xl font-semibold tracking-[-0.03em] tabular">
                    {formatCurrency(budget.spent, true)}
                  </p>
                  <p className="text-[0.625rem] tabular text-muted">
                    of {formatCurrency(budget.limit, true)}
                  </p>
                </div>
                <Progress
                  value={Math.min(budget.spent, budget.limit)}
                  max={budget.limit}
                  label={`${budget.name} budget usage`}
                  tone={over ? "negative" : pct > 80 ? "warning" : "accent"}
                  className="mt-2.5"
                />
                <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[0.625rem]">
                  <span className={`inline-flex items-center gap-1 font-medium ${over ? "text-negative" : "text-positive"}`}>
                    {over ? (
                      <TrendingDown className="h-3 w-3" aria-hidden />
                    ) : (
                      <TrendingUp className="h-3 w-3" aria-hidden />
                    )}
                    {over
                      ? `Over by ${formatCurrency(Math.abs(left))}`
                      : `${formatCurrency(left)} left`}
                  </span>
                  <span className="tabular text-muted">{pct}%</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-4 text-[0.625rem] leading-relaxed text-muted">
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
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <Field label="Budget name" htmlFor="budget-name" error={errors.name?.message}>
            <Input
              id="budget-name"
              placeholder="e.g. Dining out"
              aria-invalid={Boolean(errors.name)}
              {...register("name")}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category" htmlFor="budget-category" error={errors.category?.message}>
              <Select id="budget-category" {...register("category")}>
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Monthly limit" htmlFor="budget-limit" hint="USD" error={errors.limit?.message}>
              <Input
                id="budget-limit"
                type="number"
                min={10}
                max={20000}
                placeholder="500"
                aria-invalid={Boolean(errors.limit)}
                {...register("limit")}
              />
            </Field>
          </div>
          <p className="rounded-md border border-line bg-bg/50 p-3 text-[0.625rem] leading-relaxed text-muted">
            Starts at $0 spent. New charges in this category will count against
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
