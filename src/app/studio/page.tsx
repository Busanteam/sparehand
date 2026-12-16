"use client";

import { useEffect, useState } from "react";
import { PublicHeader } from "@/components/public-header";
import { useI18n } from "@/components/i18n-provider";
import type { ServiceDesign, StudioDetail, StudioListItem } from "@/lib/portal/customer-view";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]/30";

const emptyDesign = (): ServiceDesign => ({
  problem: "",
  users: "",
  modules: "",
  screens: "",
  data: "",
  outOfScope: "",
  phases: "",
  assumptions: "",
});

export default function StudioPage() {
  const { t } = useI18n();
  const p = t.portal;
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [closed, setClosed] = useState(false);
  const [ready, setReady] = useState(false);
  const [queue, setQueue] = useState<StudioListItem[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [detail, setDetail] = useState<StudioDetail | null>(null);
  const [verdict, setVerdict] = useState<StudioDetail["verdictDraft"]>(null);
  const [summary, setSummary] = useState("");
  const [reasons, setReasons] = useState("");
  const [design, setDesign] = useState<ServiceDesign>(emptyDesign);
  const [notes, setNotes] = useState("");
  const [question, setQuestion] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function applyDetail(next: StudioDetail) {
    setDetail(next);
    const draft = next.verdictDraft;
    setVerdict(draft ? { ...draft } : { verdict: "feasible", summary: "", reasons: "" });
    setSummary(draft?.summary ?? "");
    setReasons(draft?.reasons ?? "");
    setDesign(next.designDraft ?? emptyDesign());
    setNotes(next.notes);
  }

  async function loadQueue() {
    const session = await fetch("/api/studio/session");
    if (session.status === 503) {
      setClosed(true);
      setAuthed(false);
      return;
    }
    const sessionBody = (await session.json()) as { authenticated?: boolean };
    if (!sessionBody.authenticated) {
      setAuthed(false);
      return;
    }
    const res = await fetch("/api/studio/engagements");
    if (!res.ok) {
      setAuthed(false);
      return;
    }
    const data = (await res.json()) as {
      engagements: StudioListItem[];
      nextCursor: string | null;
    };
    setAuthed(true);
    setQueue(data.engagements);
    setNextCursor(data.nextCursor);
  }

  async function loadOlder() {
    if (!nextCursor) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/studio/engagements?cursor=${encodeURIComponent(nextCursor)}`,
      );
      if (!res.ok) {
        setError(p.failed);
        return;
      }
      const data = (await res.json()) as {
        engagements: StudioListItem[];
        nextCursor: string | null;
      };
      setQueue((current) => [...current, ...data.engagements]);
      setNextCursor(data.nextCursor);
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      await loadQueue();
      if (!cancelled) setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/studio/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.status === 503) {
        setClosed(true);
        return;
      }
      if (!res.ok) {
        setError(p.studioBadPassword);
        return;
      }
      setPassword("");
      await loadQueue();
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  async function openEngagement(id: number) {
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/studio/engagements/${id}`);
      if (!res.ok) {
        setError(p.failed);
        return;
      }
      const data = (await res.json()) as { engagement: StudioDetail };
      applyDetail(data.engagement);
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  async function patch(body: unknown) {
    if (!detail) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/studio/engagements/${detail.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { engagement?: StudioDetail; error?: string };
      if (!res.ok || !data.engagement) {
        setError(data.error === "not_ready" ? p.notReady : p.failed);
        return;
      }
      applyDetail(data.engagement);
      await loadQueue();
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  async function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!detail || !question.trim()) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/studio/engagements/${detail.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body: question }),
      });
      if (!res.ok) {
        setError(p.failed);
        return;
      }
      setQuestion("");
      await openEngagement(detail.id);
    } catch {
      setError(p.failed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-6 pb-16">
        <h1 className="font-[family-name:var(--font-display)] text-4xl tracking-tight">{p.studioTitle}</h1>
        <p className="mt-4 text-[var(--muted)]">{p.studioLead}</p>
        {!ready ? <p className="mt-8 text-sm text-[var(--muted)]">{t.common.loading}</p> : null}
        {ready && closed ? <p className="mt-8 text-[var(--warn)]">{p.studioClosed}</p> : null}
        {ready && !closed && !authed ? (
          <form onSubmit={signIn} className="mt-8 max-w-md space-y-4">
            <label className="block text-sm text-[var(--muted)]">
              {p.studioPassword}
              <input
                required
                type="password"
                className={fieldClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </label>
            {error ? <p className="text-sm text-[var(--warn)]">{error}</p> : null}
            <button
              type="submit"
              disabled={busy}
              className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] disabled:opacity-60"
            >
              {p.studioSignIn}
            </button>
          </form>
        ) : null}
        {authed && !detail ? (
          <section className="mt-8">
            <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.queue}</h2>
            {queue.length === 0 ? <p className="mt-3 text-[var(--muted)]">{p.emptyQueue}</p> : null}
            <ul className="mt-4 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)]">
              {queue.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div>
                    <p className="font-medium">{item.companyName}</p>
                    <p className="text-sm text-[var(--muted)]">{p.statuses[item.status]}</p>
                  </div>
                  <button
                    type="button"
                    className="text-sm font-semibold text-[var(--accent)]"
                    onClick={() => void openEngagement(item.id)}
                  >
                    {p.open}
                  </button>
                </li>
              ))}
            </ul>
            {nextCursor ? (
              <button
                type="button"
                disabled={busy}
                className="mt-4 text-sm font-semibold text-[var(--accent)]"
                onClick={() => void loadOlder()}
              >
                {p.olderRequests}
              </button>
            ) : null}
            {error ? <p className="mt-3 text-sm text-[var(--warn)]">{error}</p> : null}
          </section>
        ) : null}
        {detail ? (
          <div className="mt-8 space-y-8">
            <button type="button" className="text-sm text-[var(--accent)]" onClick={() => setDetail(null)}>
              {p.backQueue}
            </button>
            <p className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-4 py-3 text-sm">
              {p.confidentialBanner}
            </p>
            <p className="text-sm text-[var(--muted)]">
              {detail.companyName} · {detail.contactName} · {detail.email}
              <br />
              {p.statusLabel}: {p.statuses[detail.status]}
            </p>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.ideaTitle}</h2>
              <p className="mt-3 whitespace-pre-wrap">{detail.featureDetail}</p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-[var(--muted)]">{detail.usersDescription}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--muted)]">{detail.currentApproach}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--muted)]">{detail.constraints}</p>
            </section>
            {detail.status === "submitted" ? (
              <button
                type="button"
                disabled={busy}
                className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                onClick={() => void patch({ action: "start_review" })}
              >
                {p.startReview}
              </button>
            ) : null}
            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.verdictTitle}</h2>
              <label className="block text-sm text-[var(--muted)]">
                {p.verdictLabel}
                <select
                  className={`${fieldClass} sh-select`}
                  value={verdict?.verdict ?? "feasible"}
                  onChange={(e) =>
                    setVerdict({
                      verdict: e.target.value as NonNullable<StudioDetail["verdictDraft"]>["verdict"],
                      summary,
                      reasons,
                    })
                  }
                >
                  {(
                    ["feasible", "feasible_with_limits", "not_feasible", "needs_info"] as const
                  ).map((key) => (
                    <option key={key} value={key}>
                      {p.verdicts[key]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm text-[var(--muted)]">
                {p.summary}
                <textarea className={fieldClass} rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} />
              </label>
              <label className="block text-sm text-[var(--muted)]">
                {p.reasons}
                <textarea className={fieldClass} rows={3} value={reasons} onChange={(e) => setReasons(e.target.value)} />
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                  onClick={() =>
                    void patch({
                      action: "save_verdict",
                      verdict: verdict?.verdict ?? "feasible",
                      summary,
                      reasons,
                    })
                  }
                >
                  {p.saveDraft}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
                  onClick={() =>
                    void patch({
                      action: "publish_verdict",
                      verdict: verdict?.verdict ?? "feasible",
                      summary,
                      reasons,
                    })
                  }
                >
                  {p.publishVerdict}
                </button>
              </div>
            </section>
            <section className="space-y-3">
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.designTitle}</h2>
              {(
                ["problem", "users", "modules", "screens", "data", "outOfScope", "phases", "assumptions"] as const
              ).map((key) => (
                <label key={key} className="block text-sm text-[var(--muted)]">
                  {p.designFields[key]}
                  <textarea
                    className={fieldClass}
                    rows={2}
                    value={design[key]}
                    onChange={(e) => setDesign({ ...design, [key]: e.target.value })}
                  />
                </label>
              ))}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                  onClick={() => void patch({ action: "save_design", design })}
                >
                  {p.saveDraft}
                </button>
                <button
                  type="button"
                  disabled={busy}
                  className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
                  onClick={() => void patch({ action: "publish_design", design })}
                >
                  {p.publishDesign}
                </button>
              </div>
            </section>
            <section>
              <label className="block text-sm text-[var(--muted)]">
                {p.internalNotes}
                <textarea className={fieldClass} rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
              </label>
              <button
                type="button"
                disabled={busy}
                className="mt-3 rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                onClick={() => void patch({ action: "save_notes", notes })}
              >
                {p.saveDraft}
              </button>
            </section>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl">{p.messagesTitle}</h2>
              <ul className="mt-3 space-y-3">
                {detail.messages.map((message) => (
                  <li key={message.id} className="rounded-xl border border-[var(--line)] px-4 py-3 text-sm">
                    <p className="font-medium">{message.author === "studio" ? "SpareHand" : detail.companyName}</p>
                    <p className="mt-1 whitespace-pre-wrap text-[var(--muted)]">{message.body}</p>
                  </li>
                ))}
              </ul>
              <form onSubmit={ask} className="mt-4 space-y-3">
                <textarea
                  className={fieldClass}
                  rows={3}
                  value={question}
                  placeholder={p.questionPlaceholder}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                >
                  {p.askCustomer}
                </button>
              </form>
            </section>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy}
                className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)]"
                onClick={() => void patch({ action: "set_status", status: "building" })}
              >
                {p.markBuilding}
              </button>
              <button
                type="button"
                disabled={busy}
                className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                onClick={() => void patch({ action: "set_status", status: "declined" })}
              >
                {p.markDeclined}
              </button>
              <button
                type="button"
                disabled={busy}
                className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold"
                onClick={() => void patch({ action: "set_status", status: "closed" })}
              >
                {p.markClosed}
              </button>
            </div>
            {error ? <p className="text-sm text-[var(--warn)]">{error}</p> : null}
          </div>
        ) : null}
      </main>
    </div>
  );
}
