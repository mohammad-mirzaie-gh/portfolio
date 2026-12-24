import type { StaticImageData } from "next/image";
import type { ProjectSlug } from "@/data/profile";
import a from "@public/projects/autosphere-dealer/hero.png";
import b from "@public/projects/autosphere/hero.png";
import c from "@public/projects/gamevault/hero.png";
import d from "@public/projects/misaghi-coffee/hero.png";
import e from "@public/projects/regal-text-editor/hero.png";
import f from "@public/projects/userium/hero.png";

import y from "@public/projects/yara-security/hero.png";

import my from "@public/projects/yara-security/mobile.png";
import ma from "@public/projects/autosphere-dealer/mobile.png";
import mb from "@public/projects/autosphere/mobile.png";
import mc from "@public/projects/gamevault/mobile.png";
import md from "@public/projects/misaghi-coffee/mobile.png";
import me from "@public/projects/regal-text-editor/mobile.png";

export const SHOTS: Record<ProjectSlug, StaticImageData> = {
  "yara-security": y, "autosphere-dealer": a, autosphere: b, gamevault: c, "misaghi-coffee": d, "regal-text-editor": e, userium: f,
};

// portrait shots of the same sites for phones, where the frame is tall
export const TALL: Partial<Record<ProjectSlug, StaticImageData>> = {
  "yara-security": my, "autosphere-dealer": ma, "autosphere": mb, "gamevault": mc, "misaghi-coffee": md, "regal-text-editor": me,
};
