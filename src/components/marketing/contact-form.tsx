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
      <div className="contact-success">
        <span className="contact-success__icon">
          <Check className="contact-success__icon-glyph" aria-hidden />
        </span>
        <h2 className="contact-success__title">
          Thank you, {sent.name.split(" ")[0]}.
        </h2>
        <p className="contact-success__text">
          Your note about <span className="contact-success__topic">{sent.topic.toLowerCase()}</span> is in.
          We reply from a real address within one business day, usually sooner.
        </p>
        <div className="contact-success__note">
          <span className="contact-success__note-label">What happens next:</span> your
          message is triaged by the team closest to it, not a chatbot. If it is
          urgent, email{" "}
          <a href="mailto:support@montra.finance" className="contact-success__link">
            support@montra.finance
          </a>
          .
        </div>
        <Button
          variant="outline"
          className="contact-success__button"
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
      className="contact-form"
    >
      <div className="contact-form__head">
        <h2 className="contact-form__title">
          Send us a note
        </h2>
        <span className="contact-form__sla">
          Replies in &lt; 1 business day
        </span>
      </div>
      <p className="contact-form__hint">
        Fields marked with an asterisk are required.
      </p>

      <div className="contact-form__grid">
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
          className="contact-form__message"
        >
          <Textarea
            id="contact-message"
            placeholder="What are you working on, and what would help?"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
          />
        </Field>
      </div>

      <div className="contact-form__foot">
        <p className="contact-form__privacy">
          We only use this to reply. No list, no sequence, no sales automation.
        </p>
        <Button type="submit" variant="accent" disabled={isSubmitting} className="contact-form__submit">
          {isSubmitting ? (
            <>
              <Loader2 className="contact-form__spinner" aria-hidden />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowUpRight className="contact-form__btn-icon" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
