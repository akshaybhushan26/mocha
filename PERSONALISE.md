# Personalise the letter

Work in **src/content/**. Leave the server-only imports in place. Empty strings are the placeholders. Put your words between the quotes or backticks. Use backticks for multiple lines, leave a blank line between paragraphs and escape any literal backticks or interpolation markers in the text. Save and refresh during local development. Rebuild after any edit for production.

## Start with the story

| File | What to edit |
| --- | --- |
| site-config.ts | Set name, nickname, author and birthday in the format “30th December”. The relationship start is local midnight in Kolkata by default. Keep the +05:30 offset when editing hours and minutes. The counter and date heading use that instant. Edit theme colours and section switches here. Only the gate object and colours are public before login. |
| messages.ts | Fill message with the introduction, without the salutation, closing line or signature. Change any chapter heading, dedication, film title, final scene or footer here. The intro uses three timed lines. |
| gallery.ts | Fill each numbered row. Use image for the file path, caption for handwriting, date for a display date, location if wanted, and alt for a short visual description. The order here controls the album and lightbox. |
| timeline.ts | Each of the eight rows contains a title, date, media, description and optional annotation. Add a still or short MP4. Leave an unused row empty except for its title. |
| nicknames.ts | The first two names come from site-config. Fill the corresponding note strings in order. Replace the two empty names and fill their notes for extra nicknames. Add matching entries to both lists for more. |
| notes.ts | Keep the 30 entries in order. Fill the six strings in each group. Select notesMode "physical" and edit teaser if the envelopes will be handed over instead. |
| wishes.ts | Fill six to ten rows. Eight are ready. Add a new line inside the array for each extra wish. |
| letter.ts | Fill body without the sign-off. The sign-off uses messages.ts and author. Set signature to a transparent signature file to replace the written name. For a paper letter, select mode "physical" and edit physical. |
| easter-eggs.ts | Fill monogram for five taps, coffee for the cup beneath the names, photo and alt for the star in the ending. Toggle visits for the footer counter. Edit complete for the note collection reward. |

## Add files

Put files under **private-media/** and enter the part after that directory in the corresponding field. Filenames are case-sensitive. Use non-identifying filenames. Remove GPS metadata from photographs and export iPhone HEIC photos as JPEG or WebP. Supported still formats are JPG, JPEG, PNG, WebP and AVIF.

| Local destination | Field |
| --- | --- |
| gallery/01.jpg through gallery/12.jpg | gallery.ts rows 01–12, image |
| timeline/01.jpg or timeline/01.mp4 through 08 | timeline.ts rows 01–08, media |
| video/film.mp4 | site-config.ts, film |
| video/poster.jpg | site-config.ts, poster |
| audio/track.mp3 | site-config.ts, music and track for its displayed name |
| signatures/ink.png | letter.ts, signature |
| easter-eggs/secret.jpg | easter-eggs.ts, photo |

For example, to use local film files, leave the environment variables unset and change the fallback values in site-config.ts.

```ts
film: process.env.FILM_URL || "video/film.mp4",
poster: process.env.POSTER_URL || "video/poster.jpg",
music: process.env.MUSIC_URL || "audio/track.mp3",
track: "Your track title",
```

Use an H.264 MP4 with AAC sound and fast start for the film. Keep the subject near the centre of the poster. Use MP3 or M4A for music you have permission to use. Other accepted audio extensions include WAV and OGG but support varies. Native video controls handle seeking and fullscreen. On iPhone use device volume controls. Some devices control volume themselves and may skip programmatic fades. The background track needs a tap before playback.

## Check the gift

Preview displays labelled slots. Gift omits missing local files, empty chapters, incomplete nickname pairs and empty milestones. The relationship date and counter remain even with no milestones. The digital notes chapter waits for all 30 messages. The film can play without a poster. A missing signature falls back to the author’s name. Verify remote URLs manually before sharing.

Set any section flag to false to omit that chapter. The coffee cup lives in the nickname chapter. The other hidden interactions need the ending. The note reward belongs to the notes chapter. Device progress is separate for preview and gift. Clearing site data resets progress. Set mode to "gift" in site-config.ts only after reviewing [the checklist](./CONTENT_CHECKLIST.md).

