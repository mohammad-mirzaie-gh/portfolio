import Lost from "@/shared/Lost";
import { getPosts } from "@/lib/blog";
import { digits, local, translator, type Lang } from "@/i18n";

export default function Missing({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <Lost>
      <p className="code">{digits(lang, 404)}</p>
      <h1>{t("This page is lost in the dark.")}</h1>
      <p>{t("It may have moved, or it never existed. Follow the light back.")}</p>
      <div className="actions">
        <a className="btn solid" href={local(lang, "/")}>{t("Go home")}</a>
        {getPosts().length > 0 && <a className="btn" href={local(lang, "/blog")}>{t("Read the blog")}</a>}
      </div>
    </Lost>
  );
}
