// the one format of a post file, shared by "save" and "copy"
const line = (value: unknown) => String(value ?? "").replace(/[\r\n]+/g, " ").trim();

export type Draft = { title?: string; summary?: string; tags?: string; lang?: string; cover?: string; draft?: boolean; body?: string };

export function postFile(post: Draft, date: string, updated: string) {
  return `---
title: ${line(post.title)}
date: ${date}
updated: ${updated}
summary: ${line(post.summary)}
tags: ${line(post.tags)}
lang: ${post.lang === "en" ? "en" : "fa"}
cover: ${line(post.cover)}
format: html
draft: ${post.draft === true}
---

${String(post.body ?? "")}
`;
}
