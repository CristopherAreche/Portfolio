"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BsSun } from "react-icons/bs";
import { RiMoonClearFill } from "react-icons/ri";
import { useTheme } from "next-themes";
import { useLanguage } from "@/app/language-provider";

const ThemeSwitcher = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useLanguage();
  const switching = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-9 rounded-full bg-slate-200/60 dark:bg-white/10"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  async function switchTheme() {
    if (switching.current) return;

    const apply = () => setTheme(isDark ? "light" : "dark");
    if (
      !document.startViewTransition ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      apply();
      return;
    }

    const w = window.innerWidth + 2;
    const h = window.innerHeight + 2;
    // Keep the curve fixed and move it in a single pass across the viewport.
    const wave = (y: number) =>
      `path("M -1 -1 H ${w} V ${y} c ${-0.38 * w} ${-1.26 * h}, ${-0.62 * w} ${0.26 * h}, ${-w - 1} ${-h} Z")`;

    switching.current = true;
    try {
      const transition = document.startViewTransition(() => flushSync(apply));
      await transition.ready;
      document.documentElement.animate(
        { clipPath: [wave(-1), wave(2 * h)] },
        {
          pseudoElement: "::view-transition-new(root)",
          duration: 720,
          easing: "cubic-bezier(.32,.12,.34,1)",
          fill: "both",
        }
      );
      await transition.finished;
    } catch (error) {
      // A resize or a hidden tab can skip the browser's snapshots.
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        throw error;
      }
    } finally {
      switching.current = false;
    }
  }

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={isDark ? t.themeSwitcher.toLight : t.themeSwitcher.toDark}
      className="theme-switch flex h-9 w-9 items-center justify-center rounded-full"
    >
      {isDark ? (
        <BsSun aria-hidden="true" className="h-4 w-4 text-amber-300" />
      ) : (
        <RiMoonClearFill aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
