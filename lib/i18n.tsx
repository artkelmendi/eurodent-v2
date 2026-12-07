"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { COPY, type Copy, type Lang } from "./copy";
import LangCurtain from "@/components/LangCurtain";

type Ctx = { lang: Lang; target: Lang; t: Copy; setLang: (l: Lang) => void };

const LangContext = createContext<Ctx>({ lang: "sq", target: "sq", t: COPY.sq, setLang: () => {} });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("sq");
  const [pending, setPending] = useState<{ from: Lang; to: Lang } | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("eurodent-lang");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read persisted choice after hydration
    if (saved === "en" || saved === "sq") setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // switching plays the curtain; the copy swaps while the screen is covered
  const setLang = useCallback(
    (l: Lang) => {
      if (l === lang || pending) return;
      setPending({ from: lang, to: l });
    },
    [lang, pending],
  );

  const commit = useCallback(() => {
    if (!pending) return;
    setLangState(pending.to);
    window.localStorage.setItem("eurodent-lang", pending.to);
  }, [pending]);

  const done = useCallback(() => setPending(null), []);

  return (
    <LangContext.Provider value={{ lang, target: pending?.to ?? lang, t: COPY[lang], setLang }}>
      {children}
      <LangCurtain from={pending?.from ?? lang} to={pending?.to ?? null} onCovered={commit} onDone={done} />
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
