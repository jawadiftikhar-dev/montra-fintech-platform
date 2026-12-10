"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowUpRight,
  Check,
  Download,
  Loader2,
  Lock,
  Repeat2,
  Send,
  Star,
  Zap,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Avatar } from "@/components/ui/avatar";
import {
  TableWrap,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";
import { useBankStore } from "@/stores/bank-store";
import { recipients, type Transfer } from "@/data/payments";
import { accounts } from "@/data/accounts";
import { formatCurrency, formatDate } from "@/lib/utils";
import { downloadCsv } from "@/lib/download";

const schema = z.object({
  recipient: z.string().min(1, "Choose a recipient."),
  amount: z
    .string()
    .min(1, "Enter an amount.")
    .regex(/^\d+(\.\d{1,2})?$/, "Use a number like 250 or 250.00."),
  account: z.string().min(1),
  note: z.string().max(80, "Keep the note under 80 characters.").optional(),
  speed: z.enum(["instant", "standard"]),
});

type Values = z.infer<typeof schema>;

const statusVariant: Record<Transfer["status"], "positive" | "warning" | "outline"> = {
  completed: "positive",
  processing: "warning",
  scheduled: "outline",
};

export default function PaymentsPage() {
  const { toast } = useToast();
  const transfers = useBankStore((state) => state.transfers);
  const addTransfer = useBankStore((state) => state.addTransfer);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    watch,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      recipient: recipients[0].id,
      account: accounts[0].id,
      speed: "instant",
      amount: "",
      note: "",
    },
  });

  const recipientId = watch("recipient");
  const speed = watch("speed");
  const amountRaw = watch("amount");
  const selectedRecipient = recipients.find((person) => person.id === recipientId);
  const amountPreview = Number(amountRaw) || 0;

  async function onSubmit(values: Values) {
    const amount = Number(values.amount);
    if (amount <= 0 || amount > 50000) {
      setError("amount", { message: "Between $1 and $50,000 in this demo." });
      return;
    }
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    addTransfer({
      id: `trf-${Date.now()}`,
      recipientId: values.recipient,
      amount,
      date: "2026-12-10",
      status: values.speed === "instant" ? "completed" : "processing",
      note: values.note?.trim() || "Sent from the demo workspace",
    });
    setSending(false);
    toast({
      title: `Sent to ${selectedRecipient?.name ?? "recipient"}`,
      description: `${formatCurrency(amount)} · ${
        values.speed === "instant" ? "Arrived instantly" : "Arrives in 1–2 days"
      }. Demo only, no money moved.`,
    });
    reset({
      recipient: values.recipient,
      account: values.account,
      speed: values.speed,
      amount: "",
      note: "",
    });
  }

  function repeatTransfer(transfer: Transfer) {
    setValue("recipient", transfer.recipientId, { shouldValidate: true });
    setValue("amount", transfer.amount.toFixed(2), { shouldValidate: true });
    setValue("note", transfer.note);
    toast({
      title: "Transfer prefilled",
      description: "Review the amount, then send when ready.",
      variant: "info",
    });
  }

  function exportHistory() {
    downloadCsv("montra-transfers.csv", [
      ["Date", "Recipient", "Amount", "Status", "Note"],
      ...transfers.map((transfer) => [
        transfer.date,
        recipients.find((person) => person.id === transfer.recipientId)?.name ?? "",
        transfer.amount.toFixed(2),
        transfer.status,
        transfer.note,
      ]),
    ]);
    toast({ title: "Transfer history exported", description: "CSV downloaded." });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Move money with context"
        title="Payments"
        description="Send money with the fee, limit and arrival time visible before you confirm."
        actions={
          <Button variant="outline" size="sm" onClick={exportHistory}>
            <Download className="h-3.5 w-3.5" aria-hidden />
            Export history
          </Button>
        }
      />

      <div className="grid gap-3 xl:grid-cols-12">
        <section className="rounded-lg border border-line bg-surface xl:col-span-7">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="font-display text-sm font-semibold tracking-tight">
              Send money
            </h2>
            <Badge variant="outline">Demo only</Badge>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Recipient"
                htmlFor="pay-recipient"
                error={errors.recipient?.message}
                className="sm:col-span-2"
              >
                <Select id="pay-recipient" {...register("recipient")}>
                  {recipients.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.name} · {person.bank}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Amount" htmlFor="pay-amount" hint="USD" error={errors.amount?.message}>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-muted">
                    $
                  </span>
                  <Input
                    id="pay-amount"
                    inputMode="decimal"
                    placeholder="0.00"
                    className="pl-7 font-medium tabular"
                    aria-invalid={Boolean(errors.amount)}
                    {...register("amount")}
                  />
                </div>
              </Field>

              <Field label="From" htmlFor="pay-account" error={errors.account?.message}>
                <Select id="pay-account" {...register("account")}>
                  {accounts.map((account) => (
                    <option key={account.id} value={account.id}>
                      {account.name} · {formatCurrency(account.available, true)} available
                    </option>
                  ))}
                </Select>
              </Field>

              <Field
                label="Note"
                htmlFor="pay-note"
                optional
                error={errors.note?.message}
                className="sm:col-span-2"
              >
                <Input id="pay-note" placeholder="What is this for?" {...register("note")} />
              </Field>
            </div>

            <fieldset className="mt-4">
              <legend className="text-[0.8125rem] font-medium">Speed</legend>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[
                  { id: "instant", title: "Instant", body: "Now · $0 fee" },
                  { id: "standard", title: "Standard", body: "1–2 days · $0 fee" },
                ].map((option) => (
                  <label
                    key={option.id}
                    className={`cursor-pointer rounded-md border p-3 transition-colors ${
                      speed === option.id
                        ? "border-accent bg-accent/[0.06]"
                        : "border-line hover:border-ink/20"
                    }`}
                  >
                    <input
                      type="radio"
                      value={option.id}
                      className="sr-only"
                      {...register("speed")}
                    />
                    <span className="flex items-center gap-1.5 text-[0.6875rem] font-medium">
                      {speed === option.id ? (
                        <Check className="h-3 w-3 text-accent-text" aria-hidden />
                      ) : (
                        <Zap className="h-3 w-3 text-muted" aria-hidden />
                      )}
                      {option.title}
                    </span>
                    <span className="mt-0.5 block pl-[1.125rem] text-[0.5625rem] text-muted">
                      {option.body}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-line bg-bg/50 px-3.5 py-2.5 text-[0.625rem]">
              <span className="flex items-center gap-1.5 text-muted">
                <Lock className="h-3 w-3" aria-hidden />
                To <span className="font-medium text-ink">{selectedRecipient?.name}</span>
              </span>
              <span className="tabular text-muted">
                {formatCurrency(amountPreview)} · fee $0.00
              </span>
            </div>

            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={sending}
              className="mt-4 w-full"
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send {amountPreview > 0 ? formatCurrency(amountPreview) : "money"}
                  <Send className="h-4 w-4" aria-hidden />
                </>
              )}
            </Button>
            <p className="mt-3 text-center text-[0.5625rem] leading-relaxed text-muted">
              No real money moves. This form validates and writes to the demo
              session only.
            </p>
          </form>
        </section>

        <aside className="flex flex-col gap-3 xl:col-span-5">
          <section className="rounded-lg border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-sm font-semibold tracking-tight">
                Recipients
              </h2>
              <span className="text-[0.5625rem] text-muted">{recipients.length} saved</span>
            </div>
            <ul className="divide-y divide-line/70">
              {recipients.map((person) => {
                const active = person.id === recipientId;
                return (
                  <li key={person.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setValue("recipient", person.id, { shouldValidate: true })
                      }
                      aria-pressed={active}
                      className={`flex w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-raised/50 ${
                        active ? "bg-accent/[0.05]" : ""
                      }`}
                    >
                      <Avatar name={person.name} size="sm" tone={active ? "accent" : "neutral"} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.75rem] font-medium">{person.name}</p>
                        <p className="truncate text-[0.5625rem] text-muted">{person.bank}</p>
                      </div>
                      {person.favorite && (
                        <Star className="h-3 w-3 fill-warning text-warning" aria-label="Favourite" />
                      )}
                      {active && <Check className="h-3.5 w-3.5 text-accent-text" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-lg border border-line bg-surface p-5">
            <h2 className="font-display text-sm font-semibold tracking-tight">This month</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-[0.5625rem] uppercase tracking-wider text-muted">Sent</p>
                <p className="mt-1 font-display text-lg font-semibold tracking-tight tabular">
                  {formatCurrency(
                    transfers.reduce((sum, transfer) => sum + transfer.amount, 0),
                    true,
                  )}
                </p>
              </div>
              <div>
                <p className="text-[0.5625rem] uppercase tracking-wider text-muted">Transfers</p>
                <p className="mt-1 font-display text-lg font-semibold tracking-tight tabular">
                  {transfers.length}
                </p>
              </div>
            </div>
            <p className="mt-4 border-t border-line pt-3 text-[0.5625rem] leading-relaxed text-muted">
              Scheduled transfers appear in the history below and can be
              repeated into the form.
            </p>
          </section>
        </aside>
      </div>

      <section className="mt-3 rounded-lg border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-display text-sm font-semibold tracking-tight">
            Transfer history
          </h2>
          <span className="text-[0.5625rem] text-muted">
            {transfers.length} records · demo session
          </span>
        </div>

        <div className="hidden md:block">
          <TableWrap>
            <Thead>
              <tr>
                <Th>Recipient</Th>
                <Th>Date</Th>
                <Th>Status</Th>
                <Th>Note</Th>
                <Th className="text-right">Amount</Th>
                <Th>
                  <span className="sr-only">Repeat</span>
                </Th>
              </tr>
            </Thead>
            <Tbody>
              {transfers.map((transfer) => {
                const person = recipients.find((item) => item.id === transfer.recipientId);
                return (
                  <Tr key={transfer.id}>
                    <Td>
                      <div className="flex items-center gap-2.5">
                        <Avatar name={person?.name ?? "Unknown"} size="xs" />
                        <div>
                          <p className="text-[0.75rem] font-medium">{person?.name}</p>
                          <p className="text-[0.5625rem] text-muted">{person?.bank}</p>
                        </div>
                      </div>
                    </Td>
                    <Td className="whitespace-nowrap text-[0.6875rem] text-muted">
                      {formatDate(transfer.date)}
                    </Td>
                    <Td>
                      <Badge variant={statusVariant[transfer.status]} dot>
                        {transfer.status}
                      </Badge>
                    </Td>
                    <Td className="max-w-[14rem] truncate text-[0.6875rem] text-muted">
                      {transfer.note}
                    </Td>
                    <Td className="whitespace-nowrap text-right text-[0.75rem] font-semibold tabular">
                      −{formatCurrency(transfer.amount)}
                    </Td>
                    <Td className="text-right">
                      <button
                        type="button"
                        onClick={() => repeatTransfer(transfer)}
                        aria-label={`Repeat transfer to ${person?.name}`}
                        className="rounded-full p-1.5 text-muted transition-colors hover:bg-raised hover:text-ink"
                      >
                        <Repeat2 className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </TableWrap>
        </div>

        <ul className="divide-y divide-line/70 md:hidden">
          {transfers.map((transfer) => {
            const person = recipients.find((item) => item.id === transfer.recipientId);
            return (
              <li key={transfer.id} className="flex items-center gap-3 px-4 py-3">
                <Avatar name={person?.name ?? "Unknown"} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.75rem] font-medium">{person?.name}</p>
                  <p className="text-[0.5625rem] text-muted">
                    {formatDate(transfer.date)} · {transfer.status}
                  </p>
                </div>
                <span className="text-[0.75rem] font-semibold tabular">
                  −{formatCurrency(transfer.amount)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="mt-4 flex items-center gap-1.5 text-[0.625rem] text-muted">
        <ArrowUpRight className="h-3 w-3" aria-hidden />
        Transfers are simulated in this demo and are not sent to any payment
        network.
      </p>
    </div>
  );
}
