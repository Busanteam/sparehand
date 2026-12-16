"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Locale } from "@/lib/i18n/types";

const ContactForm = dynamic(
  () => import("@/components/contact-form").then((m) => m.ContactForm),
  {
    ssr: false,
    loading: () => (
      <section className="mx-auto max-w-6xl border-t border-[var(--line)] px-6 py-16">
        <div className="h-64 animate-pulse rounded-2xl bg-[var(--panel)]" />
      </section>
    ),
  },
);

export default function HomePage() {
  const { t, locale, setLocale } = useI18n();
  const c = t.home;

  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-[var(--bg)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
        <Link href="/" className="font-[family-name:var(--font-display)] text-2xl tracking-tight">
          {t.brand}
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-[var(--muted)] sm:flex">
          <a href="#work" className="hover:text-[var(--ink)]">
            {c.navWork}
          </a>
          <a href="#range" className="hover:text-[var(--ink)]">
            {c.navRange}
          </a>
          <Link href="/examples" className="hover:text-[var(--ink)]">
            {c.navExamples}
          </Link>
          <Link href="/request" className="hover:text-[var(--ink)]">
            {t.ctaStart}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle compact />
          <select
            className="sh-select rounded-md border border-[var(--line)] bg-[var(--surface)]/80 py-1.5 pl-3 text-sm text-[var(--ink)]"
            value={locale}
            onChange={(e) => setLocale(e.target.value as Locale)}
            aria-label={t.common.language}
          >
            <option value="en-AU">EN</option>
            <option value="ko">한국어</option>
          </select>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              {t.heroEyebrow}
            </p>
            <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-5xl leading-[1.05] tracking-tight sm:text-6xl">
              {t.tagline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-[var(--muted)]">{t.heroBody}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/request"
                className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)]"
              >
                {t.ctaStart}
              </Link>
              <a
                href="#range"
                className="rounded-lg border border-[var(--line)] bg-[var(--surface)]/80 px-5 py-3 text-sm font-semibold text-[var(--ink)]"
              >
                {t.ctaScope}
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-[var(--line)] bg-[var(--surface)]/80 px-5 py-3 text-sm font-semibold text-[var(--ink)]"
              >
                {t.contact.title}
              </a>
            </div>
          </div>
          <aside
            className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)]/85 p-6 backdrop-blur"
            style={{ boxShadow: "var(--shadow)" }}
          >
            <p className="text-sm font-semibold text-[var(--ink)]">{c.privateTitle}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{t.portal.confidentialityBody}</p>
          </aside>
        </section>

        <section id="work" className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
            {c.workTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">{c.workLead}</p>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.heroSteps.map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                style={{ boxShadow: "var(--shadow)" }}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                  {index + 1}
                </span>
                <p className="mt-4 text-[var(--ink)]">
                  <strong>{step.split(" — ")[0]}</strong>
                  {step.includes(" — ") ? (
                    <span className="mt-1 block text-sm font-normal text-[var(--muted)]">
                      {step.split(" — ").slice(1).join(" — ")}
                    </span>
                  ) : null}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="range" className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
            {c.rangeTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">{c.rangeLead}</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[var(--accent)] uppercase">
                {c.yesTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.scope.included.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                    <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-[var(--warn)] uppercase">
                {c.noTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {t.scope.notIncluded.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
                    <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-[var(--muted)]">
            <Link href="/whats-included" className="font-semibold text-[var(--accent)] hover:underline">
              {t.scope.title}
            </Link>
          </p>
        </section>

        <section id="examples" className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="font-[family-name:var(--font-display)] text-3xl tracking-tight sm:text-4xl">
            {c.examplesTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">{c.examplesLead}</p>
          <ul className="mt-8 grid gap-4 lg:grid-cols-3">
            {t.examples.items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/examples#${item.id}`}
                  className="block h-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]"
                >
                  <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.why}</p>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 font-[family-name:var(--font-display)] text-2xl tracking-tight">
            {c.upkeepTitle}
          </h3>
          <p className="mt-3 max-w-2xl text-[var(--muted)]">{c.upkeepLead}</p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.examples.upkeep.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/examples#${item.id}`}
                  className="block h-full rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 hover:border-[var(--accent)]"
                >
                  <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.why}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <ContactForm />
        <footer className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 border-t border-[var(--line)] px-6 py-8 text-sm text-[var(--muted)]">
          <span className="font-[family-name:var(--font-display)] text-base text-[var(--ink)]">{t.brand}</span>
          <Link href="/privacy" className="text-[var(--accent)] hover:underline">
            {locale.startsWith("ko") ? "개인정보 안내" : "Privacy notice"}
          </Link>
          <Link href="/login" className="text-[var(--accent)] hover:underline">
            {t.portal.sampleLink}
          </Link>
          <span className="basis-full text-xs">{t.heroNote}</span>
        </footer>
      </main>
    </div>
  );
}
