# itsjusthair.github.io

My portfolio: research at `/`, engineering at `/engineering/`. Built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # preview at http://localhost:4321, updates as you edit
npm run build    # check everything and build into dist/
```

## Add a project or job

Create a file in `src/content/entries/`, for example `my-project.md`:

```yaml
---
title: My project
section: projects              # thesis, projects or experience
pages: [research, engineering] # where it appears
order: 4                       # position in its section

# Everything below is optional. Leave a line out and it does not appear.
meta: Team of two, 2027
summary: One short paragraph.
role: I did this part.
advisor: { name: Dr. Someone, href: "https://..." }
bullets:
  - First point
links:
  - { label: Report, href: /files/my-report.pdf }  # put the file in public/files/
  - { label: Code, href: https://github.com/... }
image:                         # shown on the research page
  src: ../../assets/projects/my-picture.jpg
  alt: What the picture shows
  caption: A short caption.    # optional. Wide pictures work best
engineering:                   # different wording for the engineering page
  summary: A shorter version.
---
```

If the text contains a colon followed by a space, put it in quotes.

## Change other things

- Photo: save a square one as `src/assets/photo.jpg`.
- Name, job, links, CVs: `src/data/profile.ts`
- About me, skills, education: `src/pages/index.astro` and `src/pages/engineering.astro`

## Publish

Pushing to `main` builds and publishes the site. This needs **Settings > Pages > Source** set to **GitHub Actions** once.

Everything in this repo is public. Originals in `cv/` (PDFs) and `assets/` (photos) are ignored by git because they contain private details such as a phone number and GPS location. Only put cleaned copies in `public/files/`.
