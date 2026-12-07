"use client";

import { useEffect, useRef } from "react";
import { DEFAULT_LANG, LANG_KEY, type Lang } from "@/i18n/copy";

function applyLang(lang: Lang) {
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.lang = lang === "ur" ? "ur" : "en";
}

/** Compact native select — works on cheap Android phones without extra JS UI. */
export function LangSelect() {
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "ur") {
        applyLang(stored);
        if (selectRef.current) selectRef.current.value = stored;
      }
    } catch {
      /* private mode */
    }
  }, []);

  return (
    <label className="relative inline-flex shrink-0 items-center">
      <span className="sr-only">Language / زبان</span>
      <select
        ref={selectRef}
        defaultValue={DEFAULT_LANG}
        onChange={(event) => {
          const next = event.target.value === "en" ? "en" : "ur";
          applyLang(next);
          try {
            localStorage.setItem(LANG_KEY, next);
          } catch {
            /* private mode */
          }
        }}
        className="h-9 max-w-[5.25rem] cursor-pointer appearance-none rounded-full border-2 border-brand-100 bg-white py-0 pr-6 pl-2 text-[0.75rem] font-bold text-brand-800 touch-manipulation sm:h-11 sm:max-w-[7.25rem] sm:pr-8 sm:pl-3 sm:text-[0.85rem]"
      >
        <option value="ur">اردو</option>
        <option value="en">English</option>
      </select>
      <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-[0.65rem] text-brand-700 sm:right-2.5">
        ▾
      </span>
    </label>
  );
}
