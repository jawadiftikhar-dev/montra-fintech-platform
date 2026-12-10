"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const topics = ["General", "Personal banking", "Business", "Security", "Press"] as const;

const schema = z.object({
  name: z.string().min(2, "Please tell us your name."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().max(80).optional(),
  topic: z.enum(topics),
  message: z
    .string()
    .min(20, "A little more detail helps us route this correctly (20+ characters).")
    .max(1200, "Please keep it under 1,200 characters."),
});

type Values = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState<Values | null>(null);
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { topic: "General", company: "" },
  });

  async function onSubmit(values: Values) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSent(values);
    toast({
      title: "Message received",
      description: "A person will reply within one business day.",
    });
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col justify-center rounded-xl border border-line bg-surface p-7 md:p-9">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-ink">
          <Check className="h-5 w-5" aria-hidden />
        </span>
        <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em]">
          Thank you, {sent.name.split(" ")[0]}.
        </h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Your note about <span className="text-ink">{sent.topic.toLowerCase()}</span> is in.
          We reply from a real address within one business day, usually sooner.
        </p>
        <div className="mt-6 rounded-md border border-line bg-bg/60 p-4 text-xs leading-relaxed text-muted">
          <span className="font-medium text-ink">What happens next:</span> your
          message is triaged by the team closest to it, not a chatbot. If it is
          urgent, email{" "}
          <a href="mailto:support@montra.finance" className="text-ink underline decoration-accent underline-offset-4">
            support@montra.finance
          </a>
          .
        </div>
        <Button
          variant="outline"
          className="mt-6 w-fit"
          onClick={() => {
            setSent(null);
            reset();
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl border border-line bg-surface p-6 md:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold tracking-tight">
          Send us a note
        </h2>
        <span className="rounded-pill border border-line px-2.5 py-1 text-[0.5625rem] font-medium text-muted">
          Replies in &lt; 1 business day
        </span>
      </div>
      <p className="mt-1 text-xs text-muted">
        Fields marked with an asterisk are required.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Name *" htmlFor="contact-name" error={errors.name?.message}>
          <Input
            id="contact-name"
            autoComplete="name"
            placeholder="Jordan Ellis"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
        </Field>
        <Field label="Email *" htmlFor="contact-email" error={errors.email?.message}>
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
          />
        </Field>
        <Field label="Company" htmlFor="contact-company" optional error={errors.company?.message}>
          <Input
            id="contact-company"
            autoComplete="organization"
            placeholder="Fieldnote Studio"
            {...register("company")}
          />
        </Field>
        <Field label="Topic *" htmlFor="contact-topic" error={errors.topic?.message}>
          <Select id="contact-topic" {...register("topic")}>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </Select>
        </Field>
        <Field
          label="Message *"
          htmlFor="contact-message"
          hint="20–1,200 characters"
          error={errors.message?.message}
          className="sm:col-span-2"
        >
          <Textarea
            id="contact-message"
            placeholder="What are you working on, and what would help?"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[16rem] text-[0.625rem] leading-relaxed text-muted">
          We only use this to reply. No list, no sequence, no sales automation.
        </p>
        <Button type="submit" variant="accent" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
