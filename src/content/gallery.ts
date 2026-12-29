import "server-only";
import { readdirSync, statSync } from "node:fs";
import path from "node:path";

export function mediaFiles(folder: "gallery" | "video", pattern: RegExp) {
  const dir = path.resolve("private-media", folder);
  try {
    return readdirSync(dir, { withFileTypes: true })
      .filter(
        (f) =>
          f.isFile() &&
          !f.name.startsWith(".") &&
          pattern.test(f.name) &&
          statSync(path.join(dir, f.name), { throwIfNoEntry: false })?.size,
      )
      .map((f) => folder + "/" + f.name)
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  } catch {
    return [];
  }
}

// Numbers refer to the original filenames. Keep the first set under the album title.
const sets = [
  { heading: "", numbers: [1, 2, 3, 4, 5, 21], alt: "Portrait of Akshita" },
  {
    heading: "And then there’s this face.",
    numbers: [6, 7, 8, 9, 23],
    alt: "Akshita making a goofy face",
  },
  {
    heading: "Little Akshita.",
    numbers: [10, 11, 12],
    alt: "Akshita as a child",
  },
  {
    heading: "Where we first met.",
    numbers: [19],
    alt: "Our first meeting at the photowalk",
  },
  {
    heading: "Us, through the year.",
    numbers: [13, 14, 15, 16, 17, 18],
    alt: "Akshita and Puchkuuu together",
  },
  {
    heading: "One last glimpse of you.",
    numbers: [22],
    alt: "Akshita in blue, walking down a tree-lined street",
  },
];

const ratios: Record<number, string> = {
  3: "2560 / 1804",
  8: "9 / 16",
  9: "9 / 16",
  19: "4 / 3",
};
const captions: Record<number, string> = {
  19: "The photowalk.",
  22: "And there’s that blue again. ♡",
};

export function gallery() {
  const files = new Set(mediaFiles("gallery", /\.(jpe?g|png|webp|avif)$/i));
  // Keep the former closing portrait private and out of the automatic gallery.
  files.delete("gallery/20.webp");
  const prints = sets.flatMap(({ heading, numbers, alt }) =>
    numbers.flatMap((n, i) => {
      const image = Array.from(files).find((file) =>
        file.startsWith("gallery/" + n + "."),
      );
      if (!image) return [];
      files.delete(image);
      return [
        {
          image,
          heading,
          alt:
            n === 23
              ? "Akshita peeking over a painting of two black cats"
              : numbers.length === 1
                ? alt
                : alt + ", " + (i + 1),
          ratio: ratios[n] ?? "3 / 4",
          caption: captions[n] ?? "",
          date: "",
          location: "",
        },
      ];
    }),
  );
  for (const image of files) {
    prints.push({
      image,
      heading: "More little moments.",
      alt: "",
      ratio: "",
      caption: "",
      date: "",
      location: "",
    });
  }
  return prints;
}
