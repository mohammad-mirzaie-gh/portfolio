import { translator, type Lang } from ".";

// a heading whose end is coloured; in Persian the last two words of the translation are
export default function Title({ lang, plain, accent }: { lang: Lang; plain: string; accent: string }) {
  if (lang === "en") return <>{plain} <em>{accent}</em></>;
  const words = translator(lang)(`${plain} ${accent}`).split(" ");
  const cut = Math.max(1, words.length - 2);
  return <>{words.slice(0, cut).join(" ")} <em>{words.slice(cut).join(" ")}</em></>;
}
