import fa from "./fa.json";

export type Lang = "en" | "fa";
const FA: Record<string, string> = fa;

// the English text is the key, so anything without a translation simply stays English
export const translator = (lang: Lang) => (text: string) => (lang === "fa" ? FA[text] || text : text);

export const digits = (lang: Lang, value: string | number) =>
  lang === "fa" ? String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : String(value);

// the address of a page in a language: "/blog" or "/fa/blog"
export const local = (lang: Lang, path: string) => (lang === "fa" ? `/fa${path === "/" ? "" : path}` : path);

// a step or item number: "01" in English; Persian zero looks like a stray dot, so it has no leading one
export const ordinal = (lang: Lang, n: number) => (lang === "fa" ? digits(lang, n) : `0${n}`);
