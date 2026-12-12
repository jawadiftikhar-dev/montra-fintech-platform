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
    <div className="dash-settings-block">
      <h2 className="dash-settings-block__title">{title}</h2>
      <p className="dash-settings-block__desc">
        {description}
      </p>
      <div className="dash-settings-block__content">{children}</div>
      {footer && (
        <div className="dash-settings-block__footer">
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
    <div className="dash-setting-row">
      <div className="dash-setting-row__body">
        <p className="dash-setting-row__title">{title}</p>
        <p className="dash-setting-row__desc">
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
      <div className="dash-theme-preview dash-theme-preview--split">
        <div className="dash-theme-preview__half" style={{ background: light.bg }}>
          <div className="dash-theme-preview__line dash-theme-preview__line--half" style={{ background: light.ink }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--three-quarter" style={{ background: light.line }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--third dash-theme-preview__line--accent" style={{ background: light.accent }} />
        </div>
        <div className="dash-theme-preview__half" style={{ background: dark.bg }}>
          <div className="dash-theme-preview__line dash-theme-preview__line--half" style={{ background: dark.ink }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--three-quarter" style={{ background: dark.line }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--third dash-theme-preview__line--accent" style={{ background: dark.accent }} />
        </div>
      </div>
    );
  }

  const palette = theme === "dark" ? dark : light;
  return (
    <div className="dash-theme-preview" style={{ background: palette.bg }}>
      <div className="dash-theme-preview__layout">
        <div className="dash-theme-preview__aside" style={{ background: palette.surface }} />
        <div className="dash-theme-preview__stack">
          <div className="dash-theme-preview__line dash-theme-preview__line--half" style={{ background: palette.ink }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--three-quarter" style={{ background: palette.line }} />
          <div className="dash-theme-preview__line dash-theme-preview__line--third dash-theme-preview__line--accent" style={{ background: palette.accent }} />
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
    phone: "+92 (300) 123 4567",
    company: "Meridian Labs",
    timezone: "Asia/Karachi",
  });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});

  const [preferences, setPreferences] = useState({
    currency: "PKR",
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

      <div className="dash-settings-layout">
        <aside className="dash-settings-aside">
          <div className="dash-settings-profile">
            <Avatar name={profile.name} size="lg" tone="accent" />
            <p className="dash-settings-profile__name">
              {profile.name}
            </p>
            <p className="dash-settings-profile__email">{profile.email}</p>
            <div className="dash-settings-profile__badges">
              <Badge variant="accent">Pro plan</Badge>
              <Badge variant="outline">Personal</Badge>
            </div>
            <dl className="dash-settings-profile__facts">
              <div className="dash-settings-profile__fact">
                <dt className="dash-settings-profile__fact-label">Member since</dt>
                <dd className="dash-settings-profile__fact-value">March 2021</dd>
              </div>
              <div className="dash-settings-profile__fact">
                <dt className="dash-settings-profile__fact-label">Workspace</dt>
                <dd className="dash-settings-profile__fact-value">Meridian Labs</dd>
              </div>
              <div className="dash-settings-profile__fact">
                <dt className="dash-settings-profile__fact-label">Theme</dt>
                <dd className="dash-settings-profile__fact-value dash-settings-profile__fact-value--capitalize">{theme}</dd>
              </div>
            </dl>
            <p className="dash-settings-profile__note">
              Demo account. Changes live in this session and reset on refresh.
            </p>
            <Link href="/contact" className="dash-settings-profile__support">
              Contact support
            </Link>
          </div>
        </aside>

        <div className="dash-settings-main">
          <div className="dash-settings-tabs">
            <Tabs ariaLabel="Settings sections" tabs={tabs} value={tab} onChange={setTab} />
          </div>

          <div className="dash-settings-panel">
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
                <div className="dash-settings-fields">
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
                      placeholder="+92 (300) 123 4567"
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
                  <Field label="Timezone" htmlFor="set-timezone" className="dash-settings-fields__wide">
                    <Select
                      id="set-timezone"
                      value={profile.timezone}
                      onChange={(event) => setProfile({ ...profile, timezone: event.target.value })}
                    >
                      <option value="Asia/Karachi">Pakistan Time (PKT)</option>
                      <option value="Asia/Dubai">Dubai (GST)</option>
                      <option value="Europe/London">London (GMT)</option>
                      <option value="America/New_York">Eastern Time (US)</option>
                      <option value="America/Los_Angeles">Pacific Time (US)</option>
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
                <div className="dash-settings-fields">
                  <Field label="Currency" htmlFor="pref-currency">
                    <Select
                      id="pref-currency"
                      value={preferences.currency}
                      onChange={(event) => setPreferences({ ...preferences, currency: event.target.value })}
                    >
                      <option>PKR</option>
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
                <div className="dash-settings-rows">
                  <SettingRow
                    title="Compact numbers"
                    description="Show Rs 35.8M instead of Rs 36,069,927.60 in summary cards."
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
                  <p className="dash-settings-group-label">
                    In-app
                  </p>
                  <div className="dash-settings-group">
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
                <div className="dash-settings-group-block">
                  <p className="dash-settings-group-label">
                    Outside the app
                  </p>
                  <div className="dash-settings-group">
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
                <div className="dash-security-block">
                  <div className="dash-security-block__head">
                    <KeyRound className="dash-security-block__icon" aria-hidden />
                    <p className="dash-security-block__title">Change password</p>
                  </div>
                  <div className="dash-security-block__grid">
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
                    <p role="alert" className="dash-security-block__error">
                      {passwordError}
                    </p>
                  )}
                  <Button variant="outline" size="sm" className="dash-security-block__action" onClick={changePassword}>
                    Update password
                  </Button>
                </div>

                <div className="dash-security-2fa">
                  <div className="dash-security-2fa__left">
                    <ShieldCheck className="dash-security-2fa__icon" aria-hidden />
                    <div>
                      <p className="dash-security-2fa__title">Two-factor authentication</p>
                      <p className="dash-security-2fa__text">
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

                <div className="dash-sessions">
                  <div className="dash-sessions__head">
                    <p className="dash-sessions__title">Active sessions</p>
                    <span className="dash-sessions__count">{sessions.length} devices</span>
                  </div>
                  <ul className="dash-sessions__list">
                    {sessions.map((session) => (
                      <li key={session.id} className="dash-sessions__item">
                        <span className="dash-sessions__icon">
                          <session.icon className="dash-sessions__icon-glyph" aria-hidden />
                        </span>
                        <div className="dash-sessions__body">
                          <p className="dash-sessions__device">
                            {session.device}
                            {session.current && (
                              <span className="dash-sessions__current">
                                This device
                              </span>
                            )}
                          </p>
                          <p className="dash-sessions__active">{session.lastActive}</p>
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
                          className="dash-sessions__revoke"
                        >
                          Revoke
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="dash-danger-zone">
                  <div>
                    <p className="dash-danger-zone__title">Sign out everywhere</p>
                    <p className="dash-danger-zone__text">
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
                    <LogOut className="dash-btn-icon" aria-hidden />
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
                <div className="dash-theme-options">
                  {themeOptions.map((option) => {
                    const active = theme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setTheme(option.id)}
                        aria-pressed={active}
                        className="dash-theme-option"
                      >
                        <ThemePreview theme={option.id} />
                        <span className="dash-theme-option__caption">
                          <span className="dash-theme-option__name">
                            <option.icon className="dash-theme-option__icon" aria-hidden />
                            {option.label}
                          </span>
                          {active && <Check className="dash-theme-option__check" aria-hidden />}
                        </span>
                        <span className="dash-theme-option__hint">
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

                <div className="dash-appearance-preview">
                  <p className="dash-appearance-preview__label">
                    Preview
                  </p>
                  <div className="dash-appearance-preview__row">
                    <span className="dash-appearance-preview__accent">
                      Accent button
                    </span>
                    <span className="dash-appearance-preview__outline">
                      Outline
                    </span>
                    <span className="dash-appearance-preview__secondary">
                      Secondary
                    </span>
                    <span className="dash-appearance-preview__saved">
                      <LockKeyhole className="dash-appearance-preview__lock" aria-hidden />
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
