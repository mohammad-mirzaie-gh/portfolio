"use client";

import { createContext, useContext, type ReactNode } from "react";
import { translator, type Lang } from ".";

const Context = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Context.Provider value={lang}>{children}</Context.Provider>;
}
export const useLang = () => useContext(Context);
export const useT = () => translator(useContext(Context));
