# For Mocha, with love.

A private Next.js App Router birthday letter. React, TypeScript, Tailwind, Motion, Lucide and locally bundled fonts. No database, analytics, external font calls or included recordings.

## Run locally

Use Node 24 LTS or a compatible newer runtime and npm. The current workspace already has dependencies and a private .env.local.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://localhost:3000. Use the password you specified in the brief. For a fresh checkout, copy .env.example to .env.local first. Set SITE_PASSWORD to your chosen text and SESSION_SECRET to an independent random value generated with `openssl rand -hex 32`. Never prefix these with NEXT_PUBLIC_. Change either value and restart or redeploy to invalidate existing cookies. Update the public hint separately.

Read [PERSONALISE.md](./PERSONALISE.md) and [CONTENT_CHECKLIST.md](./CONTENT_CHECKLIST.md). Preview is the default and requires authentication. Before gifting, set mode to "gift" and rebuild.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npm start -- --hostname 127.0.0.1 --port 3210
```

In another terminal, run `npx playwright install chromium` once if needed, then `node check.mjs` against the original preview on localhost port 3210. Set MOTION=1 for the timed experience. WK may point to a Playwright WebKit executable. The wrong-password check intentionally returns 401. Screenshots are off unless SNAP=1, which writes screenshots to /tmp. Leave it off with personal content. The test expects the original section order, empty slots and a simple unquoted .env.local password or the SITE_PASSWORD environment variable.

The optional GIFT=1 branch expects a specific test configuration. Select gift mode, both physical modes, one WebP in the first gallery slot, no nickname notes, a short three-second H.264 MP4, a poster and playable audio. Use a solid colour clip and silent audio for testing. The fixtures are deliberately absent from this project.

## Privacy

- Only neutral gate copy, theme, fonts and decorative artwork are public. The dynamic page validates a signed, HTTP-only, SameSite Strict cookie before assembling the story. Production cookies are Secure and expire after 12 hours. Use HTTPS for deployment. Use localhost for local production tests.
- The lock clears the cookie and returns to the gate. Other tabs listen for the lock when device storage is available. Lock before leaving a shared device. The app cannot revoke a screenshot or a copy already downloaded.
- The media endpoint checks each request and serves only registered IDs. Private images use next/image with a custom loader and authenticated Sharp resizing. The shared image optimizer accepts only the two decorative illustrations. Video and audio support byte ranges. Do not add a shared CDN cache to the page or /media.
- Only opened note numbers, visit counts and a lock timestamp use browser storage. Anyone with access to the source files or server can read the original content. Keep the workspace and repository private. Git ignores .env files and private-media assets. It **does track the editable text files**. Review staged changes before any commit.
- The requested short nickname and public hint are easy to guess. For sensitive material, choose a longer private passphrase and change the hint. The server allows six failed attempts per minute per Vercel client IP per running instance. Local runs share a bucket. Restarts and multiple instances limit this protection. Add a shared edge rate limit for POST /session before exposing it publicly.
- Keep development servers local. Use a neutral hostname, project name and link preview. Do not expose development tooling to visitors.

## Deploy on Vercel when ready

1. Use a private project with the Next.js preset and the Node.js runtime. Keep preview deployments protected. This app requires server routes and cannot be exported as static HTML.
2. Set SITE_PASSWORD and SESSION_SECRET separately in the relevant project environments. Use separate values for previews. Never paste secrets or signed storage links into tracked files.
3. Git deployments omit private-media. For hosted media, use private object storage with authenticated, range-capable HTTPS downloads. Configure FILM_URL, POSTER_URL and MUSIC_URL as private environment variables. Other file fields accept expressions such as `process.env.PHOTO_01_URL || ""`. Use paths with real file extensions before the query string. The server proxies the download and keeps the source URL private. Renew expiring URLs in advance or integrate short-lived signing at request time. Avoid public buckets. For a large film, check host streaming limits and consider a dedicated authenticated streaming origin.
4. For a local or self-hosted Node build, place files in private-media before building. Keep the folder beside the application. Do not put personal files in public or commit them to make a deployment work.
5. After you choose to deploy, check the locked page in a fresh browser, test a direct media request without a cookie, then sign in, check the film on the actual phone, and lock again. Rotate the password and secret if a link or credential is shared unintentionally.

