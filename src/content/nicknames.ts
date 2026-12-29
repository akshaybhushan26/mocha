import "server-only";
// Give each name a memory. Add rows for more.
import { site } from "./site-config";
export const names = [
  site.name,
  site.nickname,
  "Cutuu",
  "Hottiee",
  "KKGK",
  "🦆🌻",
].map((name, i) => ({
  name,
  note:
    [
      "Akshita. I know I've given you a hundred little names, but I still love the way your name sounds right after ‘I love you’.",
      "My little Mocha. I love that you get to call me Puchkuuu and I get to call you mine. ♡",
      "Cutuu. I tried saying it with just one ‘u’, but how am I supposed to fit all that cuteness into one little ‘u’? ♡",
      "Hottiee. In my defence, I did try to pick a favourite photo of you. Have you seen you?",
      "Khatro Ki Ghatak Khiladi ♡",
      "A duck and a sunflower. I love that I can put these two next to each other and you know exactly what I mean. Just us. 🦆🌻",
    ][i] || "",
}));
