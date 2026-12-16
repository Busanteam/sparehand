"use client";

import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { useI18n } from "@/components/i18n-provider";

export default function ExamplesPage() {
  const { t } = useI18n();
  const e = t.examples;

  return (
    <div className="min-h-dvh bg-[var(--bg)]">
      <PublicHeader />
      <main className="mx-auto max-w-3xl px-6 pb-20">
        <p className="text-sm font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
          {e.eyebrow}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl tracking-tight sm:text-5xl">
          {e.title}
        </h1>
        <p className="mt-4 text-lg text-[var(--muted)]">{e.lead}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/request"
            className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)]"
          >
            {t.ctaStart}
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold"
          >
            {t.scope.backHome}
          </Link>
        </div>

        <div className="mt-12 space-y-12">
          {e.items.map((item) => (
            <article id={item.id} key={item.id} className="scroll-mt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
                {item.title}
              </h2>
              <p className="mt-2 text-[var(--muted)]">{item.why}</p>
              <div className="mt-5 grid gap-4">
                <section className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{e.before}</h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.before.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </section>
                <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{e.after}</h3>
                  <dl className="mt-3 space-y-3 text-sm">
                    {item.after.map((row) => (
                      <div key={row.label}>
                        <dt className="font-medium text-[var(--ink)]">{row.label}</dt>
                        <dd className={row.missing ? "text-[var(--warn)]" : "text-[var(--muted)]"}>
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>
              <p className="mt-4 text-sm text-[var(--muted)]">
                <span className="font-semibold text-[var(--ink)]">{e.limitLabel}. </span>
                {item.limit}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
