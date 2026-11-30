# Portfolio content guide

## Create a project

1. Choose a unique slug made of lowercase letters, digits and single hyphens between words, such as `example-project`. The slug determines the URL. Keep it stable once the project is published.
2. Create `src/content/projects/example-project/index.md` and `public/media/example-project/` inside `Website/`.
3. Put the project’s assets in that media folder. Use lowercase names with hyphens, such as `cover.webp`, `detail-01.jpg` or `process.mp4`. List exact filenames in Markdown, including extensions. File references are relative to the project’s media folder.
4. Add frontmatter between the two `---` lines. Write longer project copy in Markdown after the second line. Start headings in that body at level two (`##`).
5. Run `npm run dev`. Visit `/projects/example-project/` and the matching Research or Design index. Set `featured: true` to include the project on Selected Work. Run `npm run build` before publishing. The build checks the metadata, duplicate slugs and referenced media filenames.

## Frontmatter example

The following example uses illustrative labels. Put the named media files in the project folder or remove their references.

```yaml
---
title: "Example project"
slug: example-project
category: research
year: 2026
institution: "Institution name"
keywords: [Keyword one, Keyword two]
order: 30
featured: true
cover:
  file: cover.webp
  alt: "Describe the cover image"
description: "One short sentence about the project."
contribution: "Describe your individual contribution."
collaborators:
  - "Collaborator name"
credits:
  - "Photography by Name"
media:
  - items:
      - type: image
        file: cover.webp
        alt: "Describe the image"
        caption: "Optional caption."
  - columns: 2
    items:
      - type: image
        file: process.gif
        still: process-still.png
        alt: "Describe what changes in the animation"
      - type: video
        file: process.mp4
        poster: process-still.png
        label: "Describe the video"
        autoplay: true
        muted: true
        loop: true
        controls: false
---
```

Only `title`, `slug` and `category` are required. Use `research` or `design` for the category. Year accepts a whole number or text such as `"2024–2026"`. Lower `order` values appear first. Its default is 100. Featured projects require a cover. A cover also acts as the detail image when a project has no media blocks. If both cover and media are omitted, the detail page shows the available project information.

## Media blocks

- Put each block under `media` in display order. Set `columns` to 1, 2 or 3. It defaults to 1. Items wrap within a block and stack on phones.
- Set `slideshow: true` on a block with two or more images to show them one at a time with previous and next controls.
- Images accept `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg` and `.gif`. Use `alt` for an informative description, or an empty string for a decorative image. Image and video captions are optional.
- GIFs retain their original frames. Provide a still image of the same aspect ratio under `still` to show visitors who enable reduced motion. If a gallery GIF has no still, those visitors see its text description and can open the original.
- Videos accept `.mp4` and `.webm`. Use a descriptive `label` and an optional static `poster`. Videos play inline, start muted and loop when in view, and pause once scrolled away. Set `autoplay: false` for manual playback, `loop: false` to play once, or `controls: false` for a compact play/pause button. For manual playback with audio, set `autoplay: false` and `muted: false`. Reduced motion disables autoplay.
- If you add internal links by hand in project Markdown, use paths relative to the project URL, such as `../../research/` or `../another-project/`, so they also work under a GitHub Pages prefix.

## About and CV

Edit `src/content/about.md` for biography and CV text. For a downloadable CV, put the PDF at `public/cv.pdf` and add `cv: 'cv.pdf'` to the exported profile in `src/profile.ts`. Edit the display name and sidebar introduction in that profile. Remove the two demo Markdown folders and their matching `public/media/` folders once you have populated both categories.
