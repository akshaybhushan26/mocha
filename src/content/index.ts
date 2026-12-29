import "server-only";
// Resolve only configured media. Keep source paths on the server.
import { createHash } from "node:crypto";
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { site } from "./site-config";
import { copy } from "./messages";
import { gallery, mediaFiles } from "./gallery";
import { timeline } from "./timeline";
import { names } from "./nicknames";
import { notesMode, notes, teaser } from "./notes";
import { letter } from "./letter";
import { wishes } from "./wishes";
import { eggs } from "./easter-eggs";
export function assemble() {
  const sources = new Map<string, string>();
  const root = path.resolve("private-media");
  function media(id: string, value: string) {
    if (!value) return "";
    const remote = value.startsWith("https://");
    if (remote && !URL.canParse(value)) return "";
    const file = remote ? value : path.resolve(root, value);
    if (
      !remote &&
      (!file.startsWith(root + path.sep) ||
        !existsSync(file) ||
        !statSync(file).isFile())
    )
      return "";
    const ext = path
      .extname(remote ? new URL(file).pathname : file)
      .toLowerCase();
    if (!/^\.(jpe?g|webp|png|avif|mp4|mov|webm|m4v|mp3|m4a|wav|ogg)$/.test(ext))
      return "";
    // A reordered gallery must never reuse an image URL for a different photo.
    if (id === "photo") {
      const version = remote ? value : value + ":" + statSync(file).mtimeMs;
      id +=
        "-" + createHash("sha256").update(version).digest("hex").slice(0, 24);
    }
    sources.set(id + ext, file);
    return "/media/" + id + ext;
  }
  const preview = site.mode === "preview",
    on = site.sections;
  const label = (name: string) => (preview ? "[" + name + "]" : "");
  const photos = on.gallery
    ? gallery()
        .map((item, i) => ({
          ...item,
          image: media("photo", item.image),
          label: label("PHOTO " + String(i + 1).padStart(2, "0")),
        }))
        .filter((p) => preview || p.image)
    : [];
  const events = on.timeline
    ? timeline
        .map((e, i) => ({ ...e, media: media("event" + i, e.media) }))
        .filter(
          (e) => preview || e.description || e.media || e.annotation || e.date,
        )
    : [];
  const film = on.film
    ? media("film", site.film) ||
      media("film", mediaFiles("video", /\.(mp4|mov|webm|m4v)$/i)[0] ?? "")
    : "";
  const data = {
    ...site,
    preview,
    film,
    poster: on.film && (film || preview) ? media("poster", site.poster) : "",
    music: on.music ? media("music", site.music) : "",
    copy: {
      ...copy,
      message: on.message
        ? copy.message || label("PERSONAL INTRODUCTORY MESSAGE")
        : "",
    },
    photos,
    events,
    names: on.nicknames
      ? names
          .map((n, i) => ({
            name: n.name || label("NICKNAME " + (i + 1)),
            note: n.note || label("YOUR NOTE"),
          }))
          .filter((n) => n.name && n.note)
      : [],
    notesMode,
    teaser,
    notes:
      on.notes &&
      notesMode === "digital" &&
      (preview || notes.every((n) => n.trim()))
        ? notes.map(
            (n, i) => n || label("NOTE " + String(i + 1).padStart(2, "0")),
          )
        : [],
    wishes: on.wishes
      ? wishes
          .map((w, i) => w || label("WISH " + String(i + 1).padStart(2, "0")))
          .filter(Boolean)
      : [],
    body: on.letter
      ? letter.mode === "physical"
        ? letter.physical
        : letter.body || label("MY COMPLETE PERSONAL LOVE LETTER")
      : "",
    signature:
      on.letter && letter.mode === "digital"
        ? media("signature", letter.signature)
        : "",
    eggs: {
      ...eggs,
      photo: on.extras ? media("secret", eggs.photo) : "",
      monogram: eggs.monogram || label("SECRET NOTE"),
      coffee: eggs.coffee || label("COFFEE NOTE"),
    },
  };
  return { sources, data };
}
export type StoryData = ReturnType<typeof assemble>["data"];
