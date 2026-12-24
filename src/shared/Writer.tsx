"use client";

import { useState } from "react";
import { SITE_URL } from "@/data/profile";
import { postFile } from "@/lib/postfile";
import { createBaseSchema } from "@regal-text-editor/core";
import { EditorProvider, RichTextEditor, useEditor } from "@regal-text-editor/react";
import {
  BubbleToolbar, CharacterCount, TableToolbar, ThemeProvider, Toolbar,
  defaultToolbarItems, imageToolbarItem, insertTableToolbarItem, linkToolbarItem, textColorToolbarItem, highlightToolbarItem,
} from "@regal-text-editor/ui";
import { BasicBlocksPlugin } from "@regal-text-editor/plugin-basic-blocks";
import { BasicMarksPlugin } from "@regal-text-editor/plugin-basic-marks";
import { ListsPlugin } from "@regal-text-editor/plugin-lists";
import { LinkPlugin } from "@regal-text-editor/plugin-link";
import { ImagePlugin } from "@regal-text-editor/plugin-image";
import { TablePlugin } from "@regal-text-editor/plugin-table";
import { CodeBlockPlugin } from "@regal-text-editor/plugin-code-block";
import { HistoryPlugin } from "@regal-text-editor/plugin-history";

// LinkedIn takes plain text only, up to 3000 characters
function linkedInText(html: string, meta: { title: string; tags: string; slug: string }) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const body = [...doc.body.children].map((el) =>
    el.matches("ul, ol") ? [...el.querySelectorAll("li")].map((li) => `• ${li.textContent?.trim()}`).join("\n") : el.textContent?.trim(),
  ).filter(Boolean).join("\n\n");
  const tags = meta.tags.split(",").map((t) => t.trim().replace(/[\s.-]+/g, "")).filter(Boolean).map((t) => `#${t}`).join(" ");
  const tail = `\n\n${SITE_URL}/blog/${meta.slug}\n${tags}`;
  const head = `${meta.title}\n\n`;
  const room = 3000 - head.length - tail.length;
  return head + (body.length > room ? `${body.slice(0, room - 1).trimEnd()}…` : body) + tail;
}

const EMPTY = { slug: "", title: "", summary: "", tags: "", lang: "fa", cover: "" };
const ITEMS = [...defaultToolbarItems, textColorToolbarItem, highlightToolbarItem, linkToolbarItem, imageToolbarItem, insertTableToolbarItem];
// the short bar that floats over a selection
const BUBBLE = [textColorToolbarItem, highlightToolbarItem, linkToolbarItem];

async function upload(image: File) {
  const data = new FormData();
  data.append("image", image);
  const res = await fetch("/write/api", { method: "POST", body: data });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error);
  return json.url as string;
}

export default function Writer({ posts }: { posts: { slug: string; title: string; draft: boolean }[] }) {
  const [meta, setMeta] = useState(EMPTY);
  const [original, setOriginal] = useState("");
  const [note, setNote] = useState("");
  const editor = useEditor({
    schema: createBaseSchema(),
    plugins: [BasicBlocksPlugin(), BasicMarksPlugin(), ListsPlugin(), LinkPlugin(), ImagePlugin({ upload }), TablePlugin(), CodeBlockPlugin(), HistoryPlugin()],
  });

  const field = (key: keyof typeof EMPTY) => ({
    value: meta[key],
    onChange: (e: { target: { value: string } }) => setMeta((m) => ({ ...m, [key]: e.target.value })),
  });

  const open = async (slug: string) => {
    setNote("");
    if (!slug) { setMeta(EMPTY); setOriginal(""); editor.setContent({ html: "" }); return; }
    const post = await (await fetch(`/write/api?slug=${encodeURIComponent(slug)}`)).json();
    setMeta({ slug: post.slug, title: post.title, summary: post.summary, tags: post.tags.join(", "), lang: post.lang, cover: post.cover });
    setOriginal(post.slug);
    editor.setContent(post.format === "html" ? { html: post.body } : { markdown: post.body });
  };

  const copy = async (text: string, done: string) => {
    if (!meta.title || !meta.slug) { setNote("اول عنوان و آدرس را بنویس"); return; }
    await navigator.clipboard.writeText(text);
    setNote(done);
  };
  const today = () => new Date().toISOString().slice(0, 10);

  const save = async (draft: boolean) => {
    const res = await fetch("/write/api", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...meta, original, draft, body: editor.getHTML() }),
    });
    const json = await res.json();
    if (!res.ok) { setNote(json.error); return; }
    setOriginal(json.slug);
    setNote(draft ? "پیش‌نویس ذخیره شد ✓" : "ذخیره شد ✓ — برای رفتن روی سایت: npm run build");
  };

  return (
    <main className="writer" dir="rtl">
      <header>
        <h1>نوشتن پست</h1>
        <select aria-label="پست‌ها" value={original} onChange={(e) => open(e.target.value)}>
          <option value="">+ پست تازه</option>
          {posts.map((p) => <option key={p.slug} value={p.slug}>{p.title}{p.draft ? " (پیش‌نویس)" : ""}</option>)}
        </select>
      </header>

      <div className="fields">
        <label>عنوان<input {...field("title")} dir="auto" /></label>
        <label>آدرس (انگلیسی)<input {...field("slug")} dir="ltr" placeholder="nestjs-caching" disabled={!!original} /></label>
        <label className="wide">خلاصه (گوگل زیر عنوان نشان می‌دهد)<input {...field("summary")} dir="auto" /></label>
        <label>برچسب‌ها (با ویرگول انگلیسی)<input {...field("tags")} dir="ltr" placeholder="nodejs, backend" /></label>
        <label>زبان<select {...field("lang")}><option value="fa">فارسی</option><option value="en">English</option></select></label>
        <label className="wide">عکس کاور (اختیاری)
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={async (e) => {
            const image = e.target.files?.[0];
            if (!image) return;
            try { const url = await upload(image); setMeta((m) => ({ ...m, cover: url })); } catch (err) { setNote((err as Error).message); }
          }} />
          {meta.cover && <small dir="ltr">{meta.cover}</small>}
        </label>
      </div>

      <ThemeProvider preset="midnight">
        <EditorProvider editor={editor}>
          <div className="sheet" dir={meta.lang === "fa" ? "rtl" : "ltr"}>
            <Toolbar items={ITEMS} />
            <TableToolbar />
            <BubbleToolbar items={BUBBLE} />
            <RichTextEditor editor={editor} className="body" placeholder="بنویس…  (با / منوی دستورها باز می‌شود)" ariaLabel="متن پست" />
            <CharacterCount />
          </div>
        </EditorProvider>
      </ThemeProvider>

      <footer>
        <button className="btn solid" onClick={() => save(false)}>ذخیره و انتشار</button>
        <button className="btn" onClick={() => save(true)}>ذخیرهٔ پیش‌نویس</button>
        <button className="btn" onClick={() => copy(linkedInText(editor.getHTML(), meta), "متن لینکدین کپی شد ✓")}>کپی برای لینکدین</button>
        <button className="btn" onClick={() => copy(postFile({ ...meta, body: editor.getHTML() }, today(), today()), `فایل کپی شد ✓ — در GitHub به اسم content/blog/${meta.slug}.md بسازش`)}>کپی فایل خام</button>
        {original && <a className="btn" href={`/blog/${original}`} target="_blank">دیدن پست ↗</a>}
        <p role="status">{note}</p>
      </footer>
    </main>
  );
}
