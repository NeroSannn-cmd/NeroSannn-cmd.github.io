# nerosannn-cmd.github.io

My portfolio, built with [Astro](https://astro.build). `pnpm install`, then `pnpm dev`.

## Add a project

1. Add it to the list in `src/lib/site.ts`. The home page follows that order.
2. Draw its picture in `src/components/` and name it in `pictures` in `src/pages/index.astro`.
3. Copy `src/pages/projects/triage-agents.astro` and fill in each part. The build stops if one is missing.

For a video, give `Showcase` a `video` (.mp4 in `public/videos/`), a picture to show before it plays, and a `transcript`.

The CV is `cv/cv.html`, printed to `public/Ash-CV.pdf`.

## Publish

Every push to `main` builds the site and publishes it with `.github/workflows/publish.yml`.
