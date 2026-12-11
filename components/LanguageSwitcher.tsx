"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { Language } from "@/lib/translations";

const OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "mr", label: "मराठी" },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div className="language-switcher" role="group" aria-label="Choose website language">
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={language === option.value ? "active" : ""}
          aria-pressed={language === option.value}
          onClick={() => setLanguage(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
