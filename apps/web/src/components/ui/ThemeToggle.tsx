"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

export function ThemeToggle() {
  const t = useTranslations("theme");
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        aria-label={t("toggle")}
        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted"
      >
        ◐
      </button>
    );
  }

  const cycle = () => {
    const order = ["light", "dark", "system"] as const;
    const current = theme ?? "system";
    const next = order[(order.indexOf(current as (typeof order)[number]) + 1) % order.length];
    setTheme(next);
  };

  const label = theme === "light" ? t("light") : theme === "dark" ? t("dark") : t("system");

  return (
    <button
      onClick={cycle}
      aria-label={t("toggle")}
      title={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted transition-colors hover:bg-border/50 hover:text-foreground"
    >
      {resolvedTheme === "dark" ? "☾" : "☀"}
    </button>
  );
}
