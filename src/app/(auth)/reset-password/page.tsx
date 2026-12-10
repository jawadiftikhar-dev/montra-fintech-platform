import type { Metadata } from "next";
import { ResetForm } from "@/components/auth/reset-form";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Choose a new password for your MONTRA account.",
  alternates: { canonical: "/reset-password" },
};

export default function ResetPasswordPage() {
  return (
    <section className="auth-recovery shell">
      <div aria-hidden className="auth-recovery__decor">
        <div className="auth-recovery__dots" />
      </div>
      <ResetForm />
    </section>
  );
}
