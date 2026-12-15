"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PublicHeader } from "@/components/public-header";
import { useI18n } from "@/components/i18n-provider";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/30";

export default function RequestPage() {
  const { t } = useI18n();
  const p = t.portal;
  const router = useRouter();
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [featureDetail, setFeatureDetail] = useState("");
  const [usersDescription, setUsersDescription] = useState("");
  const [currentApproach, setCurrentApproach] = useState("");
  const [constraints, setConstraints] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!agreed || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/portal/engagements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          contactName,
          email,
          featureDetail,
          usersDescription,
          currentApproach,
          constraints,
          confidentialityAccepted: true,
        }),
      });
      const data = (await res.json()) as { accessCode?: string; error?: string };
      if (!res.ok || !data.accessCode) {
        setStatus("err");
        setError(data.error === "portal_unavailable" ? p.unavailable : p.failed);
        return;
      }
      setCode(data.accessCode);
      setStatus("ok");
    } catch {
      setStatus("err");
      setError(p.failed);
    }
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">
          {p.requestTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--muted)]">{p.requestLead}</p>

        {status === "ok" ? (
          <section className="mt-8 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.savedTitle}</h2>
            <p className="mt-2 text-[var(--muted)]">{p.savedBody}</p>
            <p className="mt-4 text-sm font-medium">{p.codeLabel}</p>
            <p className="mt-2 break-all rounded-xl border border-[var(--line)] bg-[var(--panel)] px-4 py-3 font-mono text-sm">
              {code}
            </p>
            <p className="mt-3 text-sm text-[var(--warn)]">{p.codeWarning}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                onClick={() => {
                  void navigator.clipboard.writeText(code);
                  setCopied(true);
                }}
              >
                {copied ? p.copied : p.copyCode}
              </button>
              <button
                type="button"
                className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
                onClick={() => router.push("/portal")}
              >
                {p.goPortal}
              </button>
            </div>
          </section>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 max-w-xl space-y-4">
            <label className="block text-sm text-[var(--muted)]">
              {p.company}
              <input required className={fieldClass} value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.contactName}
              <input required className={fieldClass} value={contactName} onChange={(e) => setContactName(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.email}
              <input required type="email" className={fieldClass} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.feature}
              <textarea required rows={5} className={fieldClass} placeholder={p.featurePlaceholder} value={featureDetail} onChange={(e) => setFeatureDetail(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.users}
              <textarea required rows={3} className={fieldClass} placeholder={p.usersPlaceholder} value={usersDescription} onChange={(e) => setUsersDescription(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.currentApproach}
              <textarea rows={3} className={fieldClass} placeholder={p.currentPlaceholder} value={currentApproach} onChange={(e) => setCurrentApproach(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.constraints}
              <textarea rows={3} className={fieldClass} placeholder={p.constraintsPlaceholder} value={constraints} onChange={(e) => setConstraints(e.target.value)} />
            </label>
            <section className="rounded-2xl border border-[var(--accent)]/25 bg-[var(--accent-soft)] p-4">
              <h2 className="font-semibold text-[var(--accent)]">{p.confidentialityTitle}</h2>
              <p className="mt-2 text-sm text-[var(--ink)]/90">{p.confidentialityBody}</p>
              <label className="mt-3 flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                />
                <span>{p.agree}</span>
              </label>
            </section>
            {error ? <p className="text-sm text-[var(--warn)]">{error}</p> : null}
            <button
              type="submit"
              disabled={status === "sending" || !agreed}
              className="w-full rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-60"
            >
              {status === "sending" ? p.sending : p.submit}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
