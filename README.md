# Ngwa Frank — Portfolio

A fully static Next.js portfolio site: fast, SEO-friendly, light/dark mode,
a searchable blog, and no backend required. All content lives in JSON files
under `src/data/`, so you can update almost everything without touching code.

## Quick start

```bash
npm install
npm run dev        # local dev server at http://localhost:3000
npm run build       # builds the static site into /out
```

Because this project uses `output: "export"` in `next.config.ts`, `npm run build`
produces a fully static `/out` folder. You can upload that folder as-is to any
static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, a plain VPS with
Nginx). There is no server to run — `npm start` will not work, since there's no
Node server in production; just serve the `/out` folder.

To preview the built output locally:

```bash
npx serve out
```

## Before you deploy — things to double check

I filled in your data from what you gave me plus a few things I could confirm.
A few items are **placeholders you should verify or edit**:

- `src/data/socials.json` — GitHub, X and Facebook URLs are placeholders
  (`ngwafrank` handles). Swap in your real profile links. LinkedIn was matched
  from a public search result — double-check it's the right profile.
- `src/data/experience.json` — dates for UmEmployed, the Seed Inc mentorship
  role, Nebcode/DigeTech founding, and Zigex are approximate. The Zotech,
  Seed Inc ML internship, and Traitz Tech dates match exactly what you gave me.
- `public/resume/ngwa-frank-resume.pdf` — generated from the same JSON data
  (see "Regenerating the resume PDF" below). Re-run the script any time you
  update `experience.json` or `projects.json`.

## Editing content

Everything below is plain JSON — no code changes needed:

| File | Controls |
|---|---|
| `src/data/profile.json` | Name, tagline, bio, stats, focus areas, availability |
| `src/data/experience.json` | The experience timeline (home + resume) |
| `src/data/projects.json` | The projects grid (home + /projects) |
| `src/data/skills.json` | The skills/toolbox grid |
| `src/data/socials.json` | Footer, contact page and resume social links |

### Adding a new blog post

Drop a new JSON file into `src/data/blog-posts/`, following this shape:

```json
{
  "slug": "your-post-slug",
  "title": "Your post title",
  "excerpt": "One or two sentences shown on cards and in search results.",
  "date": "2026-09-19",
  "tags": ["Tag One", "Tag Two"],
  "author": "Ngwa Frank",
  "body": "Markdown-formatted string. Use blank lines for paragraph breaks, ## for headings."
}
```

That's it — the post will automatically appear on `/blog/`, in search, in the
"recent posts" row on the homepage, and get its own page at `/blog/your-post-slug/`,
plus a sitemap entry. No index file to maintain.

### Regenerating the resume PDF

```bash
pip install reportlab
python3 scripts/generate_resume.py
```

This reads `profile.json`, `experience.json`, `projects.json` and `skills.json`
and rebuilds `public/resume/ngwa-frank-resume.pdf`.

### Regenerating the social preview (OG) image

```bash
pip install pillow
python3 scripts/generate_og_image.py
```

## Structure notes

- **Fonts** are self-hosted via `@fontsource` (Space Grotesk for headings,
  IBM Plex Sans for body, IBM Plex Mono for code) — no runtime requests to
  Google Fonts, which keeps the site fast and privacy-friendly.
- **Icons** are from `lucide-react`. Brand logos (GitHub/LinkedIn/Facebook)
  aren't in lucide-react, so those four are small hand-drawn SVGs in
  `src/components/SocialMarks.tsx` — edit them there if you want a different style.
- **Theme**: light/dark mode via `next-themes`, defaults to the visitor's
  system preference, toggle in the nav.
- **Search**: the blog search on `/blog/` is entirely client-side (Fuse.js) —
  no API calls, works offline once loaded.
- **Chatbot widget**: the floating button bottom-right is a placeholder UI
  only (see `src/components/ChatbotWidget.tsx`). When you train your local
  model, wire its input/send button up to whatever API you expose it through.
- **Contact form**: since the site is fully static, the contact form builds a
  `mailto:` link with the message pre-filled rather than posting to a backend.
  If you'd rather collect messages server-side later, swap the `handleSubmit`
  in `src/components/ContactSection.tsx` for a call to a form service
  (Formspree, Resend, etc.) or your own API.

## Tech stack

Next.js 16 (App Router, static export) - TypeScript - Tailwind CSS v4 -
next-themes - lucide-react - Framer Motion - Fuse.js - marked
