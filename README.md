# Reverse Face Search, Explained

Notes while building a Next.js page for people new to reverse image and face search.

## Why this page

A plain explanation of what a face search can and cannot tell you, with a tool built in.

## What I did

App Router page with a `"use client"` component that injects the script in an effect. The referral code comes from `NEXT_PUBLIC_FACESEEK_REF`.

## Embed code used

```html
<script src="https://www.faceseek.online/widget.js" data-ref="YOURCODE"></script>
<p style="font:12px/1.4 sans-serif;text-align:center;margin:6px 0">Powered by <a href="https://www.faceseek.online/face-search" target="_blank" rel="noopener">FaceSeek</a> — free reverse face search</p>
```

## Run it

- `npm install`
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FACESEEK_REF`.
- `npm run dev`

```bash
npm run dev
```

## Things I ran into

- The widget component must stay a client component; the page itself can remain a server component.
- If you set a Content-Security-Policy header in `next.config.js`, allow https://www.faceseek.online for scripts.

## Next

- Metadata per page
- Edge-cached landing variants
- Lighthouse pass

## Related

No GPU, no install: try the hosted Space at https://huggingface.co/spaces/FaceOnLive/Face-Search-Online/.

Be kind with it: your own photos, or someone's with their say-so. More in [docs/NOTES.md](docs/NOTES.md).

MIT
