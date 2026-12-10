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
            <Download className="dash-btn-icon" aria-hidden />
            Export CSV
          </Button>
        }
      />

      <div className="dash-summary-grid">
        {[
          { label: "Money in", value: moneyIn, icon: ArrowDownLeft, tone: "dash-tone--positive" },
          { label: "Money out", value: moneyOut, icon: ArrowUpRight, tone: "dash-tone--ink" },
          { label: "Net", value: moneyIn - moneyOut, icon: ArrowUpDown, tone: moneyIn - moneyOut >= 0 ? "dash-tone--positive" : "dash-tone--negative" },
        ].map((item) => (
          <div key={item.label} className="dash-summary">
            <div className="dash-summary__head">
              <p className="dash-summary__label">{item.label}</p>
              <item.icon className="dash-summary__icon" aria-hidden />
            </div>
            <p className={`dash-summary__value tabular ${item.tone}`}>
              {item.value < 0 ? "−" : ""}
              {formatCurrency(Math.abs(item.value))}
            </p>
          </div>
        ))}
      </div>

      <div className="dash-ledger">
        <div className="dash-ledger__toolbar">
          <div className="dash-ledger__search">
            <Search className="dash-ledger__search-icon" aria-hidden />
            <label htmlFor="tx-search" className="sr-only">
              Search transactions
            </label>
            <input
              id="tx-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search merchant, category or note…"
              className="dash-ledger__search-input"
            />
          </div>
          <div className="dash-ledger__filters">
            <label htmlFor="tx-category" className="sr-only">Category</label>
            <select
              id="tx-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="dash-ledger__select"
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
              className="dash-ledger__select"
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
              className="dash-ledger__select"
            >
              {periods.map((item) => (
                <option key={item.id} value={item.id}>{item.label}</option>
              ))}
            </select>
            {isFiltered && (
              <button type="button" onClick={reset} className="dash-ledger__reset">
                <FilterX className="dash-ledger__reset-icon" aria-hidden />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="dash-ledger__meta">
          <span className="dash-ledger__count">
            <SlidersHorizontal className="dash-ledger__count-icon" aria-hidden />
            {filtered.length} {filtered.length === 1 ? "transaction" : "transactions"}
          </span>
          <span className="dash-ledger__pages tabular">Page {page} of {totalPages}</span>
        </div>

        {filtered.length === 0 ? (
          <div className="dash-ledger__empty">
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
            <div className="dash-ledger__table">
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
                      <button type="button" onClick={() => toggleSort("date")} className="dash-sort">
                        Date
                        <ArrowUpDown className="dash-sort__icon" aria-hidden />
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
                      <button type="button" onClick={() => toggleSort("merchant")} className="dash-sort">
                        Merchant
                        <ArrowUpDown className="dash-sort__icon" aria-hidden />
                      </button>
                    </Th>
                    <Th>Category</Th>
                    <Th>Account</Th>
                    <Th>Status</Th>
                    <Th
                      className="cell-right"
                      aria-sort={
                        sortKey === "amount"
                          ? sortDir === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                    >
                      <button type="button" onClick={() => toggleSort("amount")} className="dash-sort">
                        Amount
                        <ArrowUpDown className="dash-sort__icon" aria-hidden />
                      </button>
                    </Th>
                    <Th><span className="sr-only">Details</span></Th>
                  </tr>
                </Thead>
                <Tbody>
                  {pageItems.map((tx) => (
                    <Tr key={tx.id}>
                      <Td className="dash-cell dash-cell--date">
                        {formatDate(tx.date)}
                      </Td>
                      <Td>
                        <div className="dash-cell__merchant">
                          <CategoryIcon category={tx.category} size="sm" />
                          <div className="dash-cell__merchant-body">
                            <p className="dash-cell__merchant-name">{tx.merchant}</p>
                            <p className="dash-cell__method">{tx.method}</p>
                          </div>
                        </div>
                      </Td>
                      <Td className="dash-cell dash-cell--muted">{tx.category}</Td>
                      <Td className="dash-cell dash-cell--account">
                        {accounts.find((account) => account.id === tx.accountId)?.name}
                      </Td>
                      <Td>
                        <Badge variant={tx.status === "completed" ? "outline" : "warning"} dot>
                          {tx.status}
                        </Badge>
                      </Td>
                      <Td className={`dash-cell dash-cell--amount tabular ${tx.amount > 0 ? "dash-tone--positive" : ""}`}>
                        {tx.amount > 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </Td>
                      <Td className="dash-cell--action">
                        <button
                          type="button"
                          onClick={() => setSelected(tx)}
                          aria-label={`View details for ${tx.merchant}`}
                          className="dash-row-action"
                        >
                          <ArrowUpRight className="dash-row-action__icon" aria-hidden />
                        </button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </TableWrap>
            </div>

            <ul className="dash-tx-mobile">
              {pageItems.map((tx) => (
                <li key={tx.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(tx)}
                    className="dash-tx-mobile__item"
                  >
                    <CategoryIcon category={tx.category} size="sm" />
                    <div className="dash-tx-mobile__body">
                      <p className="dash-tx-mobile__merchant">{tx.merchant}</p>
                      <p className="dash-tx-mobile__meta">
                        {tx.category} · {formatDate(tx.date)}
                      </p>
                    </div>
                    <div className="dash-tx-mobile__amount-col">
                      <p className={`dash-tx-mobile__amount tabular ${tx.amount > 0 ? "dash-tone--positive" : ""}`}>
                        {tx.amount > 0 ? "+" : "−"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </p>
                      <p className="dash-tx-mobile__status">{tx.status}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="dash-ledger__foot">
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
            <div className="dash-tx-detail__hero">
              <CategoryIcon category={selected.category} size="lg" />
              <p className="dash-tx-detail__merchant">{selected.merchant}</p>
              <p className={`dash-tx-detail__amount tabular ${selected.amount > 0 ? "dash-tone--positive" : ""}`}>
                {selected.amount > 0 ? "+" : "−"}
                {formatCurrency(Math.abs(selected.amount))}
              </p>
              <div className="dash-tx-detail__badges">
                <Badge variant={selected.status === "completed" ? "positive" : "warning"} dot>
                  {selected.status}
                </Badge>
                <span className="dash-tx-detail__date">{formatDate(selected.date, "long")}</span>
              </div>
            </div>

            <dl className="dash-tx-detail__list">
              {[
                ["Category", selected.category],
                ["Account", accounts.find((account) => account.id === selected.accountId)?.name ?? "Account"],
                ["Method", selected.method],
                ["Type", selected.amount > 0 ? "Credit" : "Debit"],
                ["Note", selected.note ?? "No note"],
                ["Reference", `MTR-${selected.id.slice(-2).toUpperCase()}-2026`],
              ].map(([label, value]) => (
                <div key={label} className="dash-tx-detail__row">
                  <dt className="dash-tx-detail__label">{label}</dt>
                  <dd className="dash-tx-detail__value">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="dash-tx-detail__actions">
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
                <Download className="dash-btn-icon" aria-hidden />
                Download receipt
              </Button>
              <Button
                variant="ghost"
                size="md"
                className="dash-tx-detail__dispute"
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
            <p className="dash-tx-detail__note">
              Demo data. No dispute was filed and no money moved.
            </p>
          </div>
        )}
      </Drawer>
    </div>
  );
}
