"use client";

import { useEffect, useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { useI18n } from "@/components/i18n-provider";
import type { CustomerPayload } from "@/lib/portal/customer-view";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/30";

export default function PortalPage() {
  const { t } = useI18n();
  const p = t.portal;
  const [engagement, setEngagement] = useState<CustomerPayload | null>(null);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch("/api/portal/session");
    if (!res.ok) {
      setEngagement(null);
      setReady(true);
      return;
    }
    const data = (await res.json()) as { engagement: CustomerPayload };
    setEngagement(data.engagement);
    setReady(true);
  }

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const res = await fetch("/api/portal/session");
      if (cancelled) return;
      if (!res.ok) {
        setEngagement(null);
      } else {
        const data = (await res.json()) as { engagement: CustomerPayload };
        setEngagement(data.engagement);
      }
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function unlock(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/portal/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error === "portal_unavailable" ? p.unavailable : p.badCode);
        return;
      }
      const data = (await res.json()) as { engagement: CustomerPayload };
      setEngagement(data.engagement);
      setCode("");
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  async function sendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/portal/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: reply }),
      });
      if (!res.ok) {
        setError(p.failed);
        return;
      }
      setReply("");
      await load();
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    await fetch("/api/portal/session", { method: "DELETE" });
    setEngagement(null);
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">
          {p.portalTitle}
        </h1>
        <p className="mt-4 text-[var(--muted)]">{p.portalLead}</p>
        {!ready ? <p className="mt-8 text-sm text-[var(--muted)]">{t.common.loading}</p> : null}
        {ready && !engagement ? (
          <form onSubmit={unlock} className="mt-8 max-w-xl space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.unlockTitle}</h2>
            <p className="text-sm text-[var(--muted)]">{p.unlockLead}</p>
            <label className="block text-sm text-[var(--muted)]">
              {p.email}
              <input required type="email" className={fieldClass} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className="block text-sm text-[var(--muted)]">
              {p.code}
              <input required className={fieldClass} value={code} onChange={(e) => setCode(e.target.value)} autoComplete="off" />
            </label>
            {error ? <p className="text-sm text-[var(--warn)]">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-60"
            >
              {busy ? p.unlocking : p.unlock}
            </button>
          </form>
        ) : null}
        {engagement ? (
          <div className="mt-8 space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--muted)]">
                {p.statusLabel}:{" "}
                <span className="font-semibold text-[var(--ink)]">{p.statuses[engagement.status]}</span>
              </p>
              <button type="button" className="text-sm text-[var(--accent)]" onClick={() => void signOut()}>
                {p.signOut}
              </button>
            </div>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.yourRequest}</h2>
              <p className="mt-3 whitespace-pre-wrap text-[var(--ink)]">{engagement.featureDetail}</p>
              <dl className="mt-4 space-y-2 text-sm text-[var(--muted)]">
                <div>
                  <dt className="font-medium text-[var(--ink)]">{p.users}</dt>
                  <dd className="whitespace-pre-wrap">{engagement.usersDescription}</dd>
                </div>
                {engagement.currentApproach ? (
                  <div>
                    <dt className="font-medium text-[var(--ink)]">{p.currentApproach}</dt>
                    <dd className="whitespace-pre-wrap">{engagement.currentApproach}</dd>
                  </div>
                ) : null}
                {engagement.constraints ? (
                  <div>
                    <dt className="font-medium text-[var(--ink)]">{p.constraints}</dt>
                    <dd className="whitespace-pre-wrap">{engagement.constraints}</dd>
                  </div>
                ) : null}
              </dl>
            </section>
            <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.verdictTitle}</h2>
              {engagement.verdict ? (
                <div className="mt-3 space-y-2">
                  <p className="font-semibold">{p.verdicts[engagement.verdict.verdict]}</p>
                  <p className="whitespace-pre-wrap text-[var(--muted)]">{engagement.verdict.summary}</p>
                  <p className="whitespace-pre-wrap text-sm text-[var(--muted)]">{engagement.verdict.reasons}</p>
                </div>
              ) : (
                <p className="mt-3 text-[var(--muted)]">{p.noVerdict}</p>
              )}
            </section>
            <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.designTitle}</h2>
              {engagement.design ? (
                <dl className="mt-3 space-y-3 text-sm">
                  {(
                    [
                      "problem",
                      "users",
                      "modules",
                      "screens",
                      "data",
                      "outOfScope",
                      "phases",
                      "assumptions",
                    ] as const
                  ).map((key) => (
                    <div key={key}>
                      <dt className="font-medium">{p.designFields[key]}</dt>
                      <dd className="whitespace-pre-wrap text-[var(--muted)]">{engagement.design?.[key]}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-[var(--muted)]">{p.noDesign}</p>
              )}
            </section>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.messagesTitle}</h2>
              <ul className="mt-3 space-y-3">
                {engagement.messages.map((message) => (
                  <li key={message.id} className="rounded-xl border border-[var(--line)] px-4 py-3 text-sm">
                    <p className="font-medium">{message.author === "studio" ? "SpareHand" : engagement.companyName}</p>
                    <p className="mt-1 whitespace-pre-wrap text-[var(--muted)]">{message.body}</p>
                  </li>
                ))}
              </ul>
              <form onSubmit={sendReply} className="mt-4 space-y-3">
                <textarea
                  className={fieldClass}
                  rows={3}
                  value={reply}
                  placeholder={p.replyPlaceholder}
                  onChange={(e) => setReply(e.target.value)}
                />
                {error ? <p className="text-sm text-[var(--warn)]">{error}</p> : null}
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-60"
                >
                  {p.sendReply}
                </button>
              </form>
            </section>
          </div>
        ) : null}
      </main>
    </div>
  );
}
