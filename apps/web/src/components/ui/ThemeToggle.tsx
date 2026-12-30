"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

type Theme = "light" | "dark" | "system";

export function ThemeToggle() {
  const t = useTranslations("theme");
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const stored = (localStorage.getItem("theme") as Theme | null) ?? "system";
    setTheme(stored);
  }, []);

  useEffect(() => {
    if (!theme) return;

    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const isDark = theme === "dark" || (theme === "system" && media.matches);
      root.classList.toggle("dark", isDark);
    };

    apply();
    localStorage.setItem("theme", theme);

    if (theme === "system") {
      media.addEventListener("change", apply);
      return () => media.removeEventListener("change", apply);
    }
  }, [theme]);

  const cycle = () => {
    const order: Theme[] = ["light", "dark", "system"];
    const current = theme ?? "system";
    setTheme(order[(order.indexOf(current) + 1) % order.length]);
  };

  return (
    <button
      onClick={cycle}
      aria-label={t("toggle")}
      title={theme ? t(theme) : t("toggle")}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted transition-colors hover:bg-border/50 hover:text-foreground"
    >
      {theme === null ? "◐" : theme === "light" ? "☀" : theme === "dark" ? "☾" : "◐"}
    </button>
  );
}
