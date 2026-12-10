import type { Metadata } from "next";
import { ForgotForm } from "@/components/auth/forgot-form";

export const metadata: Metadata = {
  title: "Forgot password",
  description: "Reset your MONTRA password with a single-use email link.",
  alternates: { canonical: "/forgot-password" },
};

export default function ForgotPasswordPage() {
  return (
    <section className="auth-recovery shell">
      <div aria-hidden className="auth-recovery__decor">
        <div className="auth-recovery__dots" />
      </div>
      <ForgotForm />
    </section>
  );
}
