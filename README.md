# Jonathan Itzen — portfolio

A one-page portfolio built with [Nuxt](https://nuxt.com), Tailwind CSS and a little of [Nuxt UI](https://ui.nuxt.com) (its theme tokens and icons).

## Editing the content

All the text, projects and links live in [`app/data/profile.ts`](app/data/profile.ts). Edit it and the page updates; the templates don't need touching.

## Where things are

| | |
| --- | --- |
| `app/app.vue` | Page shell: meta tags, skip link, header |
| `app/pages/index.vue` | The order of the sections |
| `app/components/HeroSection.vue` | Headline, photo, facts strip |
| `app/components/AboutSection.vue` | The statement that inks in as you scroll |
| `app/components/WorkSection.vue` | Project list and "other sites" |
| `app/components/ContactSection.vue` | Closing panel and footer |
| `app/components/SiteHeader.vue` | Nav with the sliding pill and scroll-spy |
| `app/components/ThemeToggle.vue` | Light/dark switch (circular view transition) |
| `app/components/ContourField.vue` | The animated contour lines (canvas, marching squares) |
| `app/components/DepthPhoto.vue` | The depth in the hero photo under a mouse pointer (WebGL) |
| `app/assets/css/main.css` | Fonts, colours, type and motion utilities |

Colours are the `moss` scale and the `--ui-*` tokens at the top of `main.css`; the primary and neutral palettes are picked in `app/app.config.ts`.

## The photo

The original is `public/jonathan.jpg`. The page serves resized AVIF/WebP copies from `public/img`, along with a depth map for each crop (`jon-*-depth.webp`: white is near, black is far) that lets the photo shift with the pointer as if it had depth. After replacing the photo, rebuild them all:

```bash
./scripts/photo.sh   # needs ffmpeg, cwebp, avifenc and uv
```

The depth maps come from `scripts/depth.py`, which estimates depth with the Depth Anything V2 Small model. Its first run downloads the model, about 100 MB.

The script prints a new preview string to paste into `HeroSection.vue`, and has a `TALL_CROP` setting for the desktop crop.

## Fonts

Fraunces (headings) is self-hosted from `public/fonts` so it keeps its variable axes; its `@font-face` rules are in `main.css` and its licence is `public/fonts/OFL.txt`. Public Sans and DM Mono are fetched and bundled at build time by `@nuxt/fonts`.

## Motion

Everything that moves is plain CSS or a small amount of hand-written script: no animation library. Scroll-linked effects use CSS scroll-driven animations and simply don't run in browsers without them. All of it stands still when the visitor's system asks for reduced motion.

## Running it

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
pnpm preview    # preview the production build
```

## Deploying

The site is hosted on Cloudflare as static files (Workers static assets), at the hostname set in [`wrangler.jsonc`](wrangler.jsonc).

```bash
pnpm run deploy   # builds the static site, then uploads it with Wrangler
```

Use `pnpm run deploy`, not `pnpm deploy`, which is a different, built-in pnpm command. The first time, sign in with `npx wrangler login`.

There is no Worker script, only files, and Cloudflare does not bill or meter requests for static assets, so this stays inside the free plan. Cache and security headers for the deployed site are in `public/_headers`.

`pnpm lint` and `pnpm typecheck` check the code. The lint rules only allow Tailwind classes in templates, so component-specific styles hang off `data-*` attributes, and shared ones are `@utility` rules in `main.css`.

Nuxt UI is set to ship only the components in use (`ui.experimental.componentDetection` in `nuxt.config.ts`). The page isn't wrapped in `<UApp>`; add it back in `app.vue` if you start using toasts, tooltips or overlays.
