import { authorized } from "@/lib/auth";
import { assemble } from "@/content";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import sharp from "sharp";
const types: Record<string, string> = {
  mp4: "video/mp4",
  mov: "video/quicktime",
  webm: "video/webm",
  m4v: "video/mp4",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  wav: "audio/wav",
  ogg: "audio/ogg",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  avif: "image/avif",
  webp: "image/webp",
};
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    Vary: "Cookie",
  });
  const fail = (status: number) => new Response(null, { status, headers });
  if (!(await authorized())) return fail(401);
  const id = (await params).path.join("/");
  const file = assemble().sources.get(id);
  if (!file) return fail(404);
  const mime = types[id.split(".").pop()!];
  headers.set("Content-Type", mime);
  const width = Number(new URL(request.url).searchParams.get("w"));
  const resize =
    mime.startsWith("image/") && [384, 640, 960, 1600, 2048].includes(width);
  const range = resize ? null : request.headers.get("range");
  try {
    const res = file.startsWith("https://")
      ? await fetch(file, {
          cache: "no-store",
          headers: range ? { Range: range } : {},
        })
      : null;
    if (res && !res.ok) return fail(res.status === 416 ? 416 : 404);
    if (res && !resize) {
      for (const key of ["accept-ranges", "content-length", "content-range"]) {
        const value = res.headers.get(key);
        if (value) headers.set(key, value);
      }
      return new Response(res.body, { headers, status: res.status });
    }
    if (resize) {
      const bytes = await sharp(
        res ? Buffer.from(await res.arrayBuffer()) : file,
      )
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer();
      headers.set("Content-Type", "image/webp");
      return new Response(new Uint8Array(bytes), { headers });
    }
    const { size } = await stat(file);
    headers.set("Accept-Ranges", "bytes");
    let start = 0,
      end = size - 1;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!m || (!m[1] && !m[2])) return fail(416);
      start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
      if (m[1] && m[2]) end = Math.min(end, Number(m[2]));
      if (start > end) {
        headers.set("Content-Range", "bytes */" + size);
        return fail(416);
      }
      headers.set("Content-Range", "bytes " + start + "-" + end + "/" + size);
    }
    headers.set("Content-Length", String(end - start + 1));
    return new Response(
      Readable.toWeb(createReadStream(file, { start, end })) as ReadableStream,
      { status: range ? 206 : 200, headers },
    );
  } catch {
    return fail(404);
  }
}
