"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translateText, type Language } from "@/lib/translations";

type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);
const ATTRS = ["placeholder", "aria-label", "title", "alt"];
const textMemory = new WeakMap<Text, { source: string; output: string }>();
const attrMemory = new WeakMap<Element, Map<string, { source: string; output: string }>>();

function translateTree(root: Node, language: Language) {
  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node as Text;
      const current = text.nodeValue ?? "";
      const old = textMemory.get(text);
      const source = old && current === old.output ? old.source : current;
      const output = translateText(source, language);
      textMemory.set(text, { source, output });
      if (current !== output) text.nodeValue = output;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE && node.nodeType !== Node.DOCUMENT_NODE) return;
    const el = node as Element;
    if (el instanceof HTMLElement && (el.isContentEditable || el.hasAttribute("data-no-translate"))) return;
    if (el instanceof HTMLInputElement && ["text", "email", "tel", "search", "number"].includes(el.type)) {
      // Never translate what a citizen has typed into an input.
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      let memory = attrMemory.get(el);
      if (!memory) { memory = new Map(); attrMemory.set(el, memory); }
      for (const attr of ATTRS) {
        const current = el.getAttribute(attr);
        if (current === null) continue;
        const old = memory.get(attr);
        const source = old && current === old.output ? old.source : current;
        const output = translateText(source, language);
        memory.set(attr, { source, output });
        if (current !== output) el.setAttribute(attr, output);
      }
    }
    node.childNodes.forEach(visit);
  };
  visit(root);
}

export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setCurrent] = useState<Language>("en");
  const setLanguage = useCallback((next: Language) => {
    setCurrent(next);
    try {
      localStorage.setItem("raahat-language", next);
      document.cookie = `raahat-language=${next}; path=/; max-age=31536000; samesite=lax`;
    } catch {}
  }, []);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("raahat-language"); } catch {}
    if (saved === "en" || saved === "hi" || saved === "mr") setCurrent(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    translateTree(document.body, language);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "characterData" && record.target instanceof Text) {
          translateTree(record.target, language);
        }
        record.addedNodes.forEach((node) => translateTree(node, language));
      }
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
