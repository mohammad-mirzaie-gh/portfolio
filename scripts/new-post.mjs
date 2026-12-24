// npm run post -- my-post-address "Title of the post" [en]
import { existsSync, writeFileSync } from "node:fs";

const [slug, title, lang = "fa"] = process.argv.slice(2);
if (!slug || !title || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Usage: npm run post -- my-post-address "Title of the post" [en]\n(the address: small latin letters, digits and dashes)');
  process.exit(1);
}
const file = `content/blog/${slug}.md`;
if (existsSync(file)) { console.error(`${file} already exists`); process.exit(1); }
writeFileSync(file, `---
title: ${title}
date: ${new Date().toISOString().slice(0, 10)}
summary: One or two sentences. Google shows this under the title.
tags: nodejs, backend
lang: ${lang}
draft: true
---

Write the first paragraph here.

## A heading

- a list item
`);
console.log(`Created ${file}\nWrite it, then delete the "draft: true" line and run: npm run build`);
