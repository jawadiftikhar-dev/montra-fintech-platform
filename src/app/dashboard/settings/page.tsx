"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  KeyRound,
  Laptop,
  LockKeyhole,
  LogOut,
  Monitor,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { PasswordInput } from "@/components/auth/password-input";
import { useTheme, type Theme } from "@/components/providers/theme-provider";
import { brand } from "@/lib/brand";

const tabs = [
  { id: "profile", label: "Profile" },
  { id: "preferences", label: "Preferences" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
  { id: "appearance", label: "Appearance" },
];

function Panel({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-base font-semibold tracking-tight">{title}</h2>
      <p className="mt-1 max-w-md text-[0.75rem] leading-relaxed text-muted">
        {description}
      </p>
      <div className="mt-5">{children}</div>
      {footer && (
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
          {footer}
        </div>
      )}
    </div>
  );
}

function SettingRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-line/70 py-3.5 last:border-0">
      <div>
        <p className="text-[0.75rem] font-medium">{title}</p>
        <p className="mt-0.5 max-w-sm text-[0.625rem] leading-relaxed text-muted">
          {description}
        </p>
      </div>
      <Switch checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

function ThemePreview({ theme }: { theme: Theme }) {
  const light = brand.light;
  const dark = brand.dark;

  if (theme === "system") {
    return (
      <div className="flex h-16 overflow-hidden rounded-md border border-line">
        <div className="flex-1 p-2" style={{ background: light.bg }}>
          <div className="h-1.5 w-1/2 rounded-full" style={{ background: light.ink }} />
          <div className="mt-1.5 h-1.5 w-3/4 rounded-full" style={{ background: light.line }} />
          <div className="mt-1.5 h-2 w-1/3 rounded-full" style={{ background: light.accent }} />
        </div>
        <div className="flex-1 p-2" style={{ background: dark.bg }}>
          <div className="h-1.5 w-1/2 rounded-full" style={{ background: dark.ink }} />
          <div className="mt-1.5 h-1.5 w-3/4 rounded-full" style={{ background: dark.line }} />
          <div className="mt-1.5 h-2 w-1/3 rounded-full" style={{ background: dark.accent }} />
        </div>
      </div>
    );
  }

  const palette = theme === "dark" ? dark : light;
  return (
    <div className="h-16 rounded-md border border-line p-2" style={{ background: palette.bg }}>
      <div className="flex h-full gap-1.5">
        <div className="w-1/4 rounded-sm" style={{ background: palette.surface }} />
        <div className="flex-1 space-y-1.5 py-0.5">
          <div className="h-1.5 w-1/2 rounded-full" style={{ background: palette.ink }} />
          <div className="h-1.5 w-3/4 rounded-full" style={{ background: palette.line }} />
          <div className="h-2 w-1/3 rounded-full" style={{ background: palette.accent }} />
        </div>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [tab, setTab] = useState("profile");

  const [profile, setProfile] = useState({
    name: "Jordan Ellis",
    email: "jordan@meridianlabs.co",
    phone: "+1 (415) 555-0188",
    company: "Meridian Labs",
    timezone: "America/Los_Angeles",
  });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});

  const [preferences, setPreferences] = useState({
    currency: "USD",
    language: "English (US)",
    dateFormat: "MMM d, yyyy",
    weekStart: "Monday",
    compactNumbers: false,
    hideBalances: false,
  });

  const [notificationPrefs, setNotificationPrefs] = useState({
    transactions: true,
    security: true,
    insights: true,
    product: false,
    emailDigest: true,
    push: true,
  });

  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [twoFactor, setTwoFactor] = useState(true);
  const [sessions, setSessions] = useState([
    { id: "s1", device: "Chrome · Windows", icon: Laptop, lastActive: "Active now", current: true },
    { id: "s2", device: "Safari · iPhone 15", icon: Smartphone, lastActive: "2 hours ago", current: false },
    { id: "s3", device: "MONTRA desktop · macOS", icon: Monitor, lastActive: "Yesterday", current: false },
  ]);

  function saveProfile() {
    const errors: Record<string, string> = {};
    if (profile.name.trim().length < 2) errors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) errors.email = "Enter a valid email.";
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) return;
    toast({ title: "Profile saved", description: "Your details were updated for this demo session." });
  }

  function savePreferences() {
    toast({
      title: "Preferences saved",
      description: "Applied to this demo session. Formatting preferences are illustrative.",
    });
  }

  function saveNotifications() {
    toast({
      title: "Notification preferences saved",
      description: "Changes apply to this demo session only.",
    });
  }

  function changePassword() {
    if (passwords.next.length < 8) {
      setPasswordError("New password needs at least 8 characters.");
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordError("Passwords do not match.");
      return;
    }
    setPasswordError(null);
    setPasswords({ current: "", next: "", confirm: "" });
    toast({
      title: "Password updated (demo)",
      description: "No backend exists in this concept, so nothing actually changed.",
    });
  }

  const themeOptions: { id: Theme; label: string; icon: typeof Sun }[] = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Your workspace"
        title="Settings"
        description="Profile, preferences, notifications, security and appearance. All of it reversible."
      />

      <div className="grid gap-3 xl:grid-cols-12">
        <aside className="min-w-0 xl:col-span-3">
          <div className="rounded-lg border border-line bg-surface p-5">
            <Avatar name={profile.name} size="lg" tone="accent" />
            <p className="mt-4 font-display text-base font-semibold tracking-tight">
              {profile.name}
            </p>
            <p className="text-[0.6875rem] text-muted">{profile.email}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge variant="accent">Pro plan</Badge>
              <Badge variant="outline">Personal</Badge>
            </div>
            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-[0.625rem]">
              <div className="flex justify-between">
                <dt className="text-muted">Member since</dt>
                <dd className="font-medium">March 2021</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Workspace</dt>
                <dd className="font-medium">Meridian Labs</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Theme</dt>
                <dd className="font-medium capitalize">{theme}</dd>
              </div>
            </dl>
            <p className="mt-4 rounded-md border border-line bg-bg/50 p-2.5 text-[0.5625rem] leading-relaxed text-muted">
              Demo account. Changes live in this session and reset on refresh.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex text-[0.625rem] font-medium text-ink underline decoration-accent underline-offset-4"
            >
              Contact support
            </Link>
          </div>
        </aside>

        <div className="min-w-0 xl:col-span-9">
          <div className="overflow-x-auto pb-1 no-scrollbar">
            <Tabs ariaLabel="Settings sections" tabs={tabs} value={tab} onChange={setTab} />
          </div>

          <div className="mt-3 rounded-lg border border-line bg-surface p-5 md:p-6">
            {tab === "profile" && (
              <Panel
                title="Profile"
                description="The name and contact details attached to your workspace."
                footer={
                  <>
                    <Button variant="ghost" size="sm" onClick={() => setProfileErrors({})}>
                      Clear errors
                    </Button>
                    <Button variant="accent" size="sm" onClick={saveProfile}>
                      Save changes
                    </Button>
                  </>
                }
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="set-name" error={profileErrors.name}>
                    <Input
                      id="set-name"
                      value={profile.name}
                      placeholder="Jordan Ellis"
                      onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                    />
                  </Field>
                  <Field label="Email" htmlFor="set-email" error={profileErrors.email}>
                    <Input
                      id="set-email"
                      type="email"
                      value={profile.email}
                      placeholder="you@company.com"
                      onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                    />
                  </Field>
                  <Field label="Phone" htmlFor="set-phone" optional>
                    <Input
                      id="set-phone"
                      value={profile.phone}
                      placeholder="+1 (415) 555-0188"
                      onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
                    />
                  </Field>
                  <Field label="Company" htmlFor="set-company" optional>
                    <Input
                      id="set-company"
                      value={profile.company}
                      placeholder="Meridian Labs"
                      onChange={(event) => setProfile({ ...profile, company: event.target.value })}
                    />
                  </Field>
                  <Field label="Timezone" htmlFor="set-timezone" className="sm:col-span-2">
                    <Select
                      id="set-timezone"
                      value={profile.timezone}
                      onChange={(event) => setProfile({ ...profile, timezone: event.target.value })}
                    >
                      <option value="America/Los_Angeles">Pacific Time (US)</option>
                      <option value="America/New_York">Eastern Time (US)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="Asia/Dubai">Dubai (GST)</option>
                    </Select>
                  </Field>
                </div>
              </Panel>
            )}

            {tab === "preferences" && (
              <Panel
                title="Preferences"
                description="How numbers, dates and the workspace itself are displayed."
                footer={
                  <Button variant="accent" size="sm" onClick={savePreferences}>
                    Save preferences
                  </Button>
                }
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Currency" htmlFor="pref-currency">
                    <Select
                      id="pref-currency"
                      value={preferences.currency}
                      onChange={(event) => setPreferences({ ...preferences, currency: event.target.value })}
                    >
                      <option>USD</option>
                      <option>EUR</option>
                      <option>GBP</option>
                    </Select>
                  </Field>
                  <Field label="Language" htmlFor="pref-language">
                    <Select
                      id="pref-language"
                      value={preferences.language}
                      onChange={(event) => setPreferences({ ...preferences, language: event.target.value })}
                    >
                      <option>English (US)</option>
                    </Select>
                  </Field>
                  <Field label="Date format" htmlFor="pref-date">
                    <Select
                      id="pref-date"
                      value={preferences.dateFormat}
                      onChange={(event) => setPreferences({ ...preferences, dateFormat: event.target.value })}
                    >
                      <option value="MMM d, yyyy">Dec 10, 2026</option>
                      <option value="dd/MM/yyyy">10/12/2026</option>
                      <option value="yyyy-MM-dd">2026-12-10</option>
                    </Select>
                  </Field>
                  <Field label="Week starts on" htmlFor="pref-week">
                    <Select
                      id="pref-week"
                      value={preferences.weekStart}
                      onChange={(event) => setPreferences({ ...preferences, weekStart: event.target.value })}
                    >
                      <option>Monday</option>
                      <option>Sunday</option>
                    </Select>
                  </Field>
                </div>
                <div className="mt-5">
                  <SettingRow
                    title="Compact numbers"
                    description="Show $128.8K instead of $128,821.17 in summary cards."
                    checked={preferences.compactNumbers}
                    onChange={(value) => setPreferences({ ...preferences, compactNumbers: value })}
                  />
                  <SettingRow
                    title="Hide balances by default"
                    description="Blur balances until you tap to reveal them."
                    checked={preferences.hideBalances}
                    onChange={(value) => setPreferences({ ...preferences, hideBalances: value })}
                  />
                </div>
              </Panel>
            )}

            {tab === "notifications" && (
              <Panel
                title="Notifications"
                description="What MONTRA may tell you, and where. Security alerts are recommended on."
                footer={
                  <Button variant="accent" size="sm" onClick={saveNotifications}>
                    Save notifications
                  </Button>
                }
              >
                <div>
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    In-app
                  </p>
                  <div className="mt-1">
                    <SettingRow
                      title="Transactions"
                      description="Large purchases, failed charges and incoming payments."
                      checked={notificationPrefs.transactions}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, transactions: value })}
                    />
                    <SettingRow
                      title="Security"
                      description="New sign-ins, device changes and card freezes."
                      checked={notificationPrefs.security}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, security: value })}
                    />
                    <SettingRow
                      title="Insights"
                      description="Budget pace, subscription changes and the weekly digest."
                      checked={notificationPrefs.insights}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, insights: value })}
                    />
                    <SettingRow
                      title="Product updates"
                      description="Occasional notes about new MONTRA features. Never marketing sequences."
                      checked={notificationPrefs.product}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, product: value })}
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    Outside the app
                  </p>
                  <div className="mt-1">
                    <SettingRow
                      title="Email digest"
                      description="A weekly summary, plus anything urgent immediately."
                      checked={notificationPrefs.emailDigest}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, emailDigest: value })}
                    />
                    <SettingRow
                      title="Push notifications"
                      description="Real-time alerts on your signed-in devices."
                      checked={notificationPrefs.push}
                      onChange={(value) => setNotificationPrefs({ ...notificationPrefs, push: value })}
                    />
                  </div>
                </div>
              </Panel>
            )}

            {tab === "security" && (
              <Panel
                title="Security"
                description="Password, second factor and the devices that can currently reach your account."
              >
                <div className="rounded-md border border-line bg-bg/40 p-4">
                  <div className="flex items-center gap-2">
                    <KeyRound className="h-3.5 w-3.5 text-muted" aria-hidden />
                    <p className="text-[0.75rem] font-medium">Change password</p>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <Field label="Current" htmlFor="pw-current">
                      <PasswordInput
                        id="pw-current"
                        value={passwords.current}
                        placeholder="Current password"
                        onChange={(event) => setPasswords({ ...passwords, current: event.target.value })}
                      />
                    </Field>
                    <Field label="New" htmlFor="pw-new">
                      <PasswordInput
                        id="pw-new"
                        value={passwords.next}
                        placeholder="At least 8 characters"
                        onChange={(event) => setPasswords({ ...passwords, next: event.target.value })}
                      />
                    </Field>
                    <Field label="Confirm" htmlFor="pw-confirm">
                      <PasswordInput
                        id="pw-confirm"
                        value={passwords.confirm}
                        placeholder="Repeat new password"
                        onChange={(event) => setPasswords({ ...passwords, confirm: event.target.value })}
                      />
                    </Field>
                  </div>
                  {passwordError && (
                    <p role="alert" className="mt-2 text-xs font-medium text-negative">
                      {passwordError}
                    </p>
                  )}
                  <Button variant="outline" size="sm" className="mt-3" onClick={changePassword}>
                    Update password
                  </Button>
                </div>

                <div className="mt-5 flex items-start justify-between gap-6 border-b border-line py-3.5">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-accent-text" aria-hidden />
                    <div>
                      <p className="text-[0.75rem] font-medium">Two-factor authentication</p>
                      <p className="mt-0.5 text-[0.625rem] text-muted">
                        Passkey or authenticator app. SMS is never the only factor.
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={twoFactor}
                    label="Two-factor authentication"
                    onChange={(value) => {
                      setTwoFactor(value);
                      toast({
                        title: value ? "Two-factor enabled" : "Two-factor disabled",
                        description: "Demo toggle only.",
                        variant: value ? "success" : "info",
                      });
                    }}
                  />
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.75rem] font-medium">Active sessions</p>
                    <span className="text-[0.5625rem] text-muted">{sessions.length} devices</span>
                  </div>
                  <ul className="mt-2 divide-y divide-line/70">
                    {sessions.map((session) => (
                      <li key={session.id} className="flex items-center gap-3 py-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-raised text-muted">
                          <session.icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[0.6875rem] font-medium">
                            {session.device}
                            {session.current && (
                              <span className="ml-2 rounded-pill bg-accent/15 px-1.5 py-0.5 text-[0.5rem] font-semibold text-accent-text">
                                This device
                              </span>
                            )}
                          </p>
                          <p className="text-[0.5625rem] text-muted">{session.lastActive}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setSessions((list) => list.filter((item) => item.id !== session.id));
                            toast({
                              title: "Session revoked",
                              description: `${session.device} was signed out (demo).`,
                              variant: "info",
                            });
                          }}
                          className="rounded-pill px-2 py-1 text-[0.5625rem] font-medium text-negative transition-colors hover:bg-negative/10"
                        >
                          Revoke
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-negative/20 bg-negative/[0.04] p-3.5">
                  <div>
                    <p className="text-[0.75rem] font-medium">Sign out everywhere</p>
                    <p className="text-[0.625rem] text-muted">
                      Ends every session except this one.
                    </p>
                  </div>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setSessions((list) => list.filter((session) => session.current));
                      toast({ title: "Signed out of 2 devices", description: "Demo action only.", variant: "info" });
                    }}
                  >
                    <LogOut className="h-3 w-3" aria-hidden />
                    Sign out others
                  </Button>
                </div>
              </Panel>
            )}

            {tab === "appearance" && (
              <Panel
                title="Appearance"
                description="The theme follows your system by default and is applied before the first paint, so there is no flash."
              >
                <div className="grid gap-2 sm:grid-cols-3">
                  {themeOptions.map((option) => {
                    const active = theme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTheme(option.id)}
                        aria-pressed={active}
                        className={`rounded-lg border p-2.5 text-left transition-colors ${
                          active
                            ? "border-accent bg-accent/[0.05]"
                            : "border-line hover:border-ink/20"
                        }`}
                      >
                        <ThemePreview theme={option.id} />
                        <span className="mt-2.5 flex items-center justify-between px-0.5">
                          <span className="flex items-center gap-1.5 text-[0.6875rem] font-medium">
                            <option.icon className="h-3 w-3 text-muted" aria-hidden />
                            {option.label}
                          </span>
                          {active && <Check className="h-3 w-3 text-accent-text" aria-hidden />}
                        </span>
                        <span className="mt-0.5 block px-0.5 text-[0.5625rem] text-muted">
                          {option.id === "system"
                            ? "Match this device"
                            : option.id === "dark"
                              ? "Always dark"
                              : "Always light"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-md border border-line bg-bg/40 p-4">
                  <p className="text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-muted">
                    Preview
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-pill bg-accent px-3 py-1.5 text-[0.625rem] font-semibold text-accent-ink">
                      Accent button
                    </span>
                    <span className="rounded-pill border border-line px-3 py-1.5 text-[0.625rem] font-medium">
                      Outline
                    </span>
                    <span className="rounded-pill bg-raised px-3 py-1.5 text-[0.625rem] font-medium text-muted">
                      Secondary
                    </span>
                    <span className="ml-auto flex items-center gap-1 text-[0.5625rem] text-muted">
                      <LockKeyhole className="h-2.5 w-2.5" aria-hidden />
                      Saved in this browser
                    </span>
                  </div>
                </div>
              </Panel>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
