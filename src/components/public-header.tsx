"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Locale } from "@/lib/i18n/types";

export function PublicHeader() {
  const { t, locale, setLocale } = useI18n();
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-6 py-6">
      <Link href="/" className="font-[family-name:var(--font-display)] text-xl">
        {t.brand}
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle compact />
        <select
          className="sh-select rounded-md border border-[var(--line)] bg-[var(--surface)] py-1.5 pl-3 text-sm"
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          aria-label={t.common.language}
        >
          <option value="en-AU">EN</option>
          <option value="ko">한국어</option>
        </select>
      </div>
    </header>
  );
}
