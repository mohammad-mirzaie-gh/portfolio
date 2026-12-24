import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { getAllPosts } from "@/lib/blog";
import { postFile } from "@/lib/postfile";

const SLUG = /^[a-z0-9][a-z0-9-]{0,80}$/;
const TYPES: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif" };

// only the development server, only from this machine, only from its own pages
function allowed(req: Request) {
  if (process.env.NODE_ENV !== "development") return false;
  const host = req.headers.get("host") ?? "";
  if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host)) return false;
  const origin = req.headers.get("origin");
  return !origin || origin === `http://${host}`;
}
const no = (status: number, error: string) => Response.json({ error }, { status });
const file = (slug: string) => path.join(process.cwd(), "content/blog", `${slug}.md`);
const line = (value: unknown) => String(value ?? "").replace(/[\r\n]+/g, " ").trim();

export async function GET(req: Request) {
  if (!allowed(req)) return no(404, "not found");
  const slug = new URL(req.url).searchParams.get("slug");
  const post = getAllPosts().find((p) => p.slug === slug);
  return post ? Response.json(post) : no(404, "پست پیدا نشد");
}

export async function POST(req: Request) {
  if (!allowed(req)) return no(404, "not found");

  if (req.headers.get("content-type")?.startsWith("multipart/form-data")) {
    const image = (await req.formData()).get("image");
    if (!(image instanceof File) || !TYPES[image.type]) return no(400, "فقط عکس png، jpg، webp یا gif");
    if (image.size > 5 * 1024 * 1024) return no(400, "عکس باید کمتر از ۵ مگابایت باشد");
    const name = `${Date.now()}.${TYPES[image.type]}`;
    const dir = path.join(process.cwd(), "public/blog");
    mkdirSync(dir, { recursive: true });
    writeFileSync(path.join(dir, name), Buffer.from(await image.arrayBuffer()));
    return Response.json({ url: `/blog/${name}` });
  }

  const post = await req.json();
  const slug = line(post.slug);
  if (!SLUG.test(slug)) return no(400, "آدرس پست فقط حروف کوچک انگلیسی، عدد و خط تیره");
  if (!line(post.title)) return no(400, "عنوان را بنویس");
  if (slug !== post.original && existsSync(file(slug))) return no(409, "پستی با همین آدرس وجود دارد");
  const today = new Date().toISOString().slice(0, 10);
  const old = existsSync(file(slug)) ? readFileSync(file(slug), "utf8") : "";
  const date = old.match(/^date: (.+)$/m)?.[1] ?? today;
  writeFileSync(file(slug), postFile(post, date, today));
  return Response.json({ slug });
}
