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
    if (amount <= 0 || amount > 14000000) {
      setError("amount", { message: "Between Rs 1 and Rs 14,000,000 in this demo." });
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
            <Download className="dash-btn-icon" aria-hidden />
            Export history
          </Button>
        }
      />

      <div className="dash-payments-layout">
        <section className="dash-card dash-span-7">
          <div className="dash-card__bar">
            <h2 className="dash-card__title">Send money</h2>
            <Badge variant="outline">Demo only</Badge>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="dash-payment-form">
            <div className="dash-payment-form__grid">
              <Field
                label="Recipient"
                htmlFor="pay-recipient"
                error={errors.recipient?.message}
                className="dash-payment-form__wide"
              >
                <Select id="pay-recipient" {...register("recipient")}>
                  {recipients.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.name} · {person.bank}
                    </option>
                  ))}
                </Select>
              </Field>

              <Field label="Amount" htmlFor="pay-amount" hint="PKR" error={errors.amount?.message}>
                <div className="dash-payment-form__amount">
                  <span className="dash-payment-form__currency">
                    Rs
                  </span>
                  <Input
                    id="pay-amount"
                    inputMode="decimal"
                    placeholder="0.00"
                    className="dash-payment-form__amount-input"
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
                className="dash-payment-form__wide"
              >
                <Input id="pay-note" placeholder="What is this for?" {...register("note")} />
              </Field>
            </div>

            <fieldset className="dash-speed">
              <legend className="dash-speed__legend">Speed</legend>
              <div className="dash-speed__grid">
                {[
                  { id: "instant", title: "Instant", body: "Now · no fee" },
                  { id: "standard", title: "Standard", body: "1–2 days · no fee" },
                ].map((option) => (
                  <label key={option.id} className={`dash-speed__option ${speed === option.id ? "is-active" : ""}`}>
                    <input
                      type="radio"
                      value={option.id}
                      className="sr-only"
                      {...register("speed")}
                    />
                    <span className="dash-speed__title">
                      {speed === option.id ? (
                        <Check className="dash-speed__icon dash-speed__icon--active" aria-hidden />
                      ) : (
                        <Zap className="dash-speed__icon" aria-hidden />
                      )}
                      {option.title}
                    </span>
                    <span className="dash-speed__body">
                      {option.body}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="dash-payment-summary">
              <span className="dash-payment-summary__to">
                <Lock className="dash-payment-summary__icon" aria-hidden />
                To <span className="dash-payment-summary__name">{selectedRecipient?.name}</span>
              </span>
              <span className="dash-payment-summary__amount tabular">
                {formatCurrency(amountPreview)} · fee Rs 0.00
              </span>
            </div>

            <Button
              type="submit"
              variant="accent"
              size="lg"
              disabled={sending}
              className="dash-payment-form__submit"
            >
              {sending ? (
                <>
                  <Loader2 className="dash-payment-form__spinner" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Send {amountPreview > 0 ? formatCurrency(amountPreview) : "money"}
                  <Send className="dash-btn-icon" aria-hidden />
                </>
              )}
            </Button>
            <p className="dash-payment-form__note">
              No real money moves. This form validates and writes to the demo
              session only.
            </p>
          </form>
        </section>

        <aside className="dash-payments-aside dash-span-5">
          <section className="dash-card">
            <div className="dash-card__bar">
              <h2 className="dash-card__title">Recipients</h2>
              <span className="dash-recipients__count">{recipients.length} saved</span>
            </div>
            <ul className="dash-recipients">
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
                      className="dash-recipients__item"
                    >
                      <Avatar name={person.name} size="sm" tone={active ? "accent" : "neutral"} />
                      <div className="dash-recipients__body">
                        <p className="dash-recipients__name">{person.name}</p>
                        <p className="dash-recipients__bank">{person.bank}</p>
                      </div>
                      {person.favorite && (
                        <Star className="dash-recipients__star" aria-label="Favourite" />
                      )}
                      {active && <Check className="dash-recipients__check" aria-hidden />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="dash-card dash-card--pad">
            <h2 className="dash-card__title">This month</h2>
            <div className="dash-payments-month">
              <div>
                <p className="dash-payments-month__label">Sent</p>
                <p className="dash-payments-month__value tabular">
                  {formatCurrency(
                    transfers.reduce((sum, transfer) => sum + transfer.amount, 0),
                    true,
                  )}
                </p>
              </div>
              <div>
                <p className="dash-payments-month__label">Transfers</p>
                <p className="dash-payments-month__value tabular">
                  {transfers.length}
                </p>
              </div>
            </div>
            <p className="dash-payments-month__note">
              Scheduled transfers appear in the history below and can be
              repeated into the form.
            </p>
          </section>
        </aside>
      </div>

      <section className="dash-card dash-transfer-history">
        <div className="dash-card__bar">
          <h2 className="dash-card__title">Transfer history</h2>
          <span className="dash-transfer-history__count">
            {transfers.length} records · demo session
          </span>
        </div>

        <div className="dash-transfer-history__table">
          <TableWrap>
            <Thead>
              <tr>
                <Th>Recipient</Th>
                <Th>Date</Th>
                <Th>Status</Th>
                <Th>Note</Th>
                <Th className="cell-right">Amount</Th>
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
                      <div className="dash-cell__person">
                        <Avatar name={person?.name ?? "Unknown"} size="xs" />
                        <div>
                          <p className="dash-cell__person-name">{person?.name}</p>
                          <p className="dash-cell__person-bank">{person?.bank}</p>
                        </div>
                      </div>
                    </Td>
                    <Td className="dash-cell dash-cell--date">
                      {formatDate(transfer.date)}
                    </Td>
                    <Td>
                      <Badge variant={statusVariant[transfer.status]} dot>
                        {transfer.status}
                      </Badge>
                    </Td>
                    <Td className="dash-transfer-note">
                      {transfer.note}
                    </Td>
                    <Td className="dash-cell dash-cell--amount tabular">
                      −{formatCurrency(transfer.amount)}
                    </Td>
                    <Td className="dash-cell--action">
                      <button
                        type="button"
                        onClick={() => repeatTransfer(transfer)}
                        aria-label={`Repeat transfer to ${person?.name}`}
                        className="dash-row-action"
                      >
                        <Repeat2 className="dash-row-action__icon" aria-hidden />
                      </button>
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </TableWrap>
        </div>

        <ul className="dash-transfer-list">
          {transfers.map((transfer) => {
            const person = recipients.find((item) => item.id === transfer.recipientId);
            return (
              <li key={transfer.id} className="dash-transfer-list__item">
                <Avatar name={person?.name ?? "Unknown"} size="sm" />
                <div className="dash-transfer-list__body">
                  <p className="dash-transfer-list__name">{person?.name}</p>
                  <p className="dash-transfer-list__meta">
                    {formatDate(transfer.date)} · {transfer.status}
                  </p>
                </div>
                <span className="dash-transfer-list__amount tabular">
                  −{formatCurrency(transfer.amount)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <p className="dash-payments-note">
        <ArrowUpRight className="dash-payments-note__icon" aria-hidden />
        Transfers are simulated in this demo and are not sent to any payment
        network.
      </p>
    </div>
  );
}
