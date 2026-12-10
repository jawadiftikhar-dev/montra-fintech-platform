"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpDown,
  ArrowUpRight,
  Download,
  FilterX,
  ReceiptText,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { CategoryIcon } from "@/components/dashboard/category-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/states";
import {
  TableWrap,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { accounts } from "@/data/accounts";
import {
  transactionCategories,
  transactions,
  type Transaction,
} from "@/data/transactions";
import { formatCurrency, formatDate } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";

const PAGE_SIZE = 8;

type SortKey = "date" | "amount" | "merchant";

const periods = [
  { id: "all", label: "All time" },
  { id: "2026-12", label: "December 2026" },
  { id: "2026-11", label: "November 2026" },
];

export default function TransactionsPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [period, setPeriod] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Transaction | null>(null);
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    const list = transactions.filter((tx) => {
      const matchesQuery =
        !q ||
        tx.merchant.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q) ||
        (tx.note ?? "").toLowerCase().includes(q);
      const matchesCategory = category === "All" || tx.category === category;
      const matchesType =
        type === "All" ||
        (type === "Income" ? tx.amount > 0 : tx.amount < 0);
      const matchesPeriod = period === "all" || tx.date.startsWith(period);
      return matchesQuery && matchesCategory && matchesType && matchesPeriod;
    });

    return [...list].sort((a, b) => {
      const direction = sortDir === "asc" ? 1 : -1;
      if (sortKey === "amount") return (a.amount - b.amount) * direction;
      if (sortKey === "merchant")
        return a.merchant.localeCompare(b.merchant) * direction;
      return a.date.localeCompare(b.date) * direction;
    });
  }, [deferredQuery, category, type, period, sortKey, sortDir]);

  useEffect(() => setPage(1), [deferredQuery, category, type, period, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const moneyIn = filtered.filter((tx) => tx.amount > 0).reduce((sum, tx) => sum + tx.amount, 0);
  const moneyOut = filtered.filter((tx) => tx.amount < 0).reduce((sum, tx) => sum + Math.abs(tx.amount), 0);

  const isFiltered = Boolean(query) || category !== "All" || type !== "All" || period !== "all";

  function reset() {
    setQuery("");
    setCategory("All");
    setType("All");
    setPeriod("all");
  }

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "merchant" ? "asc" : "desc");
    }
  }

  function exportFiltered() {
    downloadCsv("montra-transactions.csv", [
      ["Date", "Merchant", "Category", "Account", "Method", "Status", "Amount"],
      ...filtered.map((tx) => [
        tx.date,
        tx.merchant,
        tx.category,
        accounts.find((account) => account.id === tx.accountId)?.name ?? "",
        tx.method,
        tx.status,
        tx.amount.toFixed(2),
      ]),
    ]);
    toast({
      title: "Transactions exported",
      description: `${filtered.length} rows downloaded as CSV.`,
    });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Every charge, searchable"
        title="Transactions"
        description="Search, filter and sort the full ledger. Click any row for the receipt-level detail."
        actions={
          <Button variant="outline" size="sm" onClick={exportFiltered}>
            <Download className="h-3.5 w-3.5" aria-hidden />
            Export CSV
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Money in", value: moneyIn, icon: ArrowDownLeft, tone: "text-positive" },
          { label: "Money out", value: moneyOut, icon: ArrowUpRight, tone: "text-ink" },
          { label: "Net", value: moneyIn - moneyOut, icon: ArrowUpDown, tone: moneyIn - moneyOut >= 0 ? "text-positive" : "text-negative" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-surface p-4">
            <div className="flex items-center justify-between">
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.1em] text-muted">
                {item.label}
              </p>
              <item.icon className="h-3.5 w-3.5 text-muted" aria-hidden />
            </div>
            <p className={`mt-2 font-display text-xl font-semibold tracking-[-0.03em] tabular ${item.tone}`}>
              {item.value < 0 ? "−" : ""}
              {formatCurrency(Math.abs(item.value))}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-lg border border-line bg-surface">
        <div className="flex flex-col gap-2 border-b border-line p-3.5 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" aria-hidden />
            <label htmlFor="tx-search" className="sr-only">
              Search transactions
            </label>
            <input
              id="tx-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search merchant, category or note…"
              className="h-9 w-full rounded-md border border-line bg-bg/50 pl-9 pr-3 text-xs text-ink placeholder:text-muted transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="tx-category" className="sr-only">Category</label>
            <select
              id="tx-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-9 rounded-md border border-line bg-bg/50 px-2.5 text-xs text-ink focus:border-accent focus:outline-none"
            >
              <option value="All">All categories</option>
              {transactionCategories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <label htmlFor="tx-type" className="sr-only">Type</label>
            <select
              id="tx-type"
              value={type}
              onChange={(event) => setType(event.target.value)}
              className="h-9 rounded-md border border-line bg-bg/50 px-2.5 text-xs text-ink focus:border-accent focus:outline-none"
            >
              {["All", "Income", "Expense"].map((item) => (
                <option key={item} value={item}>{item === "All" ? "All types" : item}</option>
              ))}
            </select>
            <label htmlFor="tx-period" className="sr-only">Period</label>
            <select
              id="tx-period"
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              className="h-9 rounded-md border border-line bg-bg/50 px-2.5 text-xs text-ink focus:border-accent focus:outline-none"
            >
              {periods.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
            {isFiltered && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-9 items-center gap-1 rounded-md px-2 text-xs text-muted transition-colors hover:bg-raised hover:text-ink"
              >
                <FilterX className="h-3.5 w-3.5" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-2 text-[0.625rem] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <SlidersHorizontal className="h-3 w-3" aria-hidden />
            {filtered.length} {filtered.length === 1 ? "transaction" : "transactions"}
          </span>
          <span className="tabular">Page {page} of {totalPages}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="p-3.5">
            <EmptyState
              title="No transactions match"
              description="Try a broader search or clear one of the filters."
              icon={ReceiptText}
              action={
                <Button variant="outline" size="sm" onClick={reset}>
                  Clear filters
                </Button>
              }
            />
          </div>
        ) : (
          <>
            <div className="hidden md:block">
              <TableWrap>
                <Thead>
                  <tr>
                    <Th
                      aria-sort={
                        sortKey === "date"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      <button type="button" onClick={() => toggleSort("date")} className="inline-flex items-center gap-1 hover:text-ink">
                        Date
                        <ArrowUpDown className="h-2.5 w-2.5" aria-hidden />
                      </button>
                    </Th>
                    <Th
                      aria-sort={
                        sortKey === "merchant"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      <button type="button" onClick={() => toggleSort("merchant")} className="inline-flex items-center gap-1 hover:text-ink">
                        Merchant
                        <ArrowUpDown className="h-2.5 w-2.5" aria-hidden />
                      </button>
                    </Th>
                    <Th>Category</Th>
                    <Th>Account</Th>
                    <Th>Status</Th>
                    <Th
                      className="text-right"
                      aria-sort={
                        sortKey === "amount"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      <button type="button" onClick={() => toggleSort("amount")} className="inline-flex items-center gap-1 hover:text-ink">
                        Amount
                        <ArrowUpDown className="h-2.5 w-2.5" aria-hidden />
                      </button>
                    </Th>
                    <Th><span className="sr-only">Details</span></Th>
                  </tr>
                </Thead>
                <Tbody>
                  {pageItems.map((tx) => (
                    <Tr key={tx.id}>
                      <Td className="whitespace-nowrap text-[0.6875rem] text-muted">
                        {formatDate(tx.date)}
                      </Td>
                      <Td>
                        <div className="flex items-center gap-2.5">
                          <CategoryIcon category={tx.category} size="sm" />
                          <div className="min-w-0">
                            <p className="max-w-[12rem] truncate text-[0.75rem] font-medium">{tx.merchant}</p>
                            <p className="text-[0.5625rem] text-muted">{tx.method}</p>
                          </div>
                        </div>
                      </Td>
                      <Td className="text-[0.6875rem] text-muted">{tx.category}</Td>
                      <Td className="whitespace-nowrap text-[0.6875rem] text-muted">
                        {accounts.find((account) => account.id === tx.accountId)?.name}
                      </Td>
                      <Td>
                        <Badge variant={tx.status === "completed" ? "outline" : "warning"} dot>
                          {tx.status}
                        </Badge>
                      </Td>
                      <Td className={`whitespace-nowrap text-right text-[0.75rem] font-semibold tabular ${tx.amount > 0 ? "text-positive" : "text-ink"}`}>
                        {tx.amount > 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </Td>
                      <Td className="text-right">
                        <button
                          type="button"
                          onClick={() => setSelected(tx)}
                          aria-label={`View details for ${tx.merchant}`}
                          className="rounded-full p-1.5 text-muted transition-colors hover:bg-raised hover:text-ink"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </TableWrap>
            </div>

            <ul className="divide-y divide-line/70 md:hidden">
              {pageItems.map((tx) => (
                <li key={tx.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(tx)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors active:bg-raised"
                  >
                    <CategoryIcon category={tx.category} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.75rem] font-medium">{tx.merchant}</p>
                      <p className="text-[0.5625rem] text-muted">
                        {tx.category} · {formatDate(tx.date)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className={`text-[0.75rem] font-semibold tabular ${tx.amount > 0 ? "text-positive" : "text-ink"}`}>
                        {tx.amount > 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </p>
                      <p className="text-[0.5rem] capitalize text-muted">{tx.status}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="border-t border-line px-3.5 py-3">
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Transaction detail"
        side="right"
      >
        {selected && (
          <div>
            <div className="flex flex-col items-center border-b border-line pb-6 text-center">
              <CategoryIcon category={selected.category} size="lg" />
              <p className="mt-3 text-sm font-medium">{selected.merchant}</p>
              <p className={`mt-1 font-display text-3xl font-semibold tracking-[-0.04em] tabular ${selected.amount > 0 ? "text-positive" : "text-ink"}`}>
                {selected.amount > 0 ? "+" : "−"}
                {formatCurrency(Math.abs(selected.amount))}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <Badge variant={selected.status === "completed" ? "positive" : "warning"} dot>
                  {selected.status}
                </Badge>
                <span className="text-[0.625rem] text-muted">{formatDate(selected.date, "long")}</span>
              </div>
            </div>

            <dl className="mt-2">
              {[
                ["Category", selected.category],
                ["Account", accounts.find((account) => account.id === selected.accountId)?.name ?? "Account"],
                ["Method", selected.method],
                ["Type", selected.amount > 0 ? "Credit" : "Debit"],
                ["Note", selected.note ?? "No note"],
                ["Reference", `MTR-${selected.id.slice(-2).toUpperCase()}-2026`],
              ].map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 border-b border-line/70 py-3 text-xs">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 flex flex-col gap-2">
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  downloadCsv(`receipt-${selected.id}.csv`, [
                    ["Merchant", "Date", "Amount", "Category", "Status"],
                    [selected.merchant, selected.date, selected.amount.toFixed(2), selected.category, selected.status],
                  ]);
                  toast({ title: "Receipt downloaded", description: "A simple CSV receipt for this transaction." });
                }}
              >
                <Download className="h-3.5 w-3.5" aria-hidden />
                Download receipt
              </Button>
              <Button
                variant="ghost"
                size="md"
                className="text-muted"
                onClick={() => {
                  toast({
                    title: "Issue flagged",
                    description: "In the real product this would open a dispute with the merchant details attached.",
                    variant: "info",
                  });
                  setSelected(null);
                }}
              >
                Report an issue with this charge
              </Button>
            </div>
            <p className="mt-4 text-[0.5625rem] leading-relaxed text-muted">
              Demo data. No dispute was filed and no money moved.
            </p>
          </div>
        )}
      </Drawer>
    </div>
  );
}
