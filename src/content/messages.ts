import "server-only";
// Edit copy here. Use backticks around multi-line messages.
import { site as s } from "./site-config";
const day = s.birthday.split(" ")[0],
  month = s.birthday.split(" ")[1];
export const copy = {
  intro: [
    s.birthday + ".",
    "My favourite thing about " + month + "...",
    "is you.",
  ],
  greeting: "Happy Birthday,",
  theme: "I'm so glad you exist.",
  love: "With love, " + s.author + ".",
  hello: "Hey, my love.",
  message: `I had 93 photos and videos in front of me tonight and one very simple job. Pick a few favourites.

Turns out I'm really bad at that when it's you.

I've been looking forward to this day for quite some time now, and I wanted to make something that you could always come back to.

So here's a little corner of the internet, dedicated entirely to you, in your favourite colour.

Happy Birthday, my little Mocha. ♡`,
  show: "There's something I want to show you.",
  gallery: "The way I see you.",
  moments: "Little moments of you that I wish I could keep forever.",
  us: "The day we became us.",
  blue: "I love that I can put a date on the day we started dating. I couldn't tell you the exact day blue started reminding me of you.",
  names: "One person, a hundred little names.",
  notes: "30 little things I adore about you.",
  days: "One for every day leading up to my favourite day of " + month + ".",
  film: "A film for you.",
  filmTitle: "The Way I See You",
  star: "Starring my favourite person.",
  credits: "Of all the people I could have met,\nI'm so glad it was you.",
  wishes: "Some things I wish for you.",
  last: "One last thing, my " + s.nickname + ".",
  more: "There's a little more I'd like to say.",
  read: "Read my letter",
  sign: "All my love,",
  end: [
    "Everyone's waiting for the year to end.",
    "I've been waiting for the " + day + ".",
  ],
  closingName: "my baby girl",
  yours: "Yours,",
  again: "From the beginning, again?",
  footer: "Made with love, especially for you.",
};
