import "server-only";
// Use gift to omit unfinished content. Dates are in India. Keep the offset.
export const site = {
  mode: "preview" as "gift" | "preview",
  name: "Akshita",
  nickname: "Mocha",
  author: "Puchkuuu",
  monogram: "A ♡ A",
  birthday: "30th December",
  start: "2026-03-03T00:00:00+05:30",
  sections: {
    intro: true,
    message: true,
    gallery: true,
    timeline: true,
    nicknames: true,
    notes: true,
    film: true,
    wishes: true,
    letter: true,
    ending: true,
    music: true,
    extras: true,
  },
  theme: {
    powder: "#DCEBFA",
    baby: "#B8D8F8",
    sky: "#91BCE8",
    ink: "#17365D",
    paper: "#FFFCF5",
    muted: "#72879F",
    white: "#FFFFFF",
  },
  // Paths relative to private-media or a server-only HTTPS URL
  film: process.env.FILM_URL || "",
  poster: process.env.POSTER_URL || "",
  music: process.env.MUSIC_URL || "",
  track: "Background music",
};
// Public, neutral text only. Never put the answer here.
export const gate = {
  title: "A little something",
  accent: "for you.",
  subtitle: "Some things are meant for just one person.",
  hint: "What do I call you that you could also order at a café?",
  error: "Almost, pretty girl. Try again ♡",
  button: "Open your letter",
  help: "Need a hint?",
  placeholder: "Password",
};
