# Project status

## Phase 01 complete

- Static Astro site with Selected Work, Research, Design, About / CV, individual project routes and a custom 404.
- Plain CSS with a sticky desktop sidebar, responsive project grids and a user-controlled featured crossfade. Global design variables live in `src/styles/global.css`.
- One Markdown entry per project. A single detail template handles optional metadata, original images, animated GIFs and inline local video. Media can be arranged in one-, two- or three-column blocks.
- Seven research projects are listed in Research and Selected Work. Design is ready for its first project. About / CV contains the profile and CV.
- The Git repository is in `Website/`. The manual GitHub Actions workflow uses the Pages origin and base path to build and deploy `dist/`.

## Verified

- Dependency installation from the lockfile, local development server and production builds.
- Root-path development and production preview under a simulated `/portfolio/` prefix. Chrome checks covered navigation, project and media links, canonical URLs and custom 404 recovery.
- Chrome checks at 1440, 850 and 390 px plus desktop and mobile visual review. Checked three-, two- and one-column behavior, left/right detail layout and narrow-screen overflow. Overriding the global grid variable changed the desktop column count.
- Observed GIF frames changing, muted inline MP4 autoplay and loop restart, and WebM play/pause. Confirmed still-image substitution and blocked autoplay with reduced motion. The first featured link and native video controls also work with JavaScript disabled.
- Added a temporary Markdown entry with no media. Its category listing, detail URL, Markdown body and optional metadata rendered through existing components. The temporary entry was removed.

## Pending for later phases

- Add further project materials using [CONTENT_GUIDE.md](CONTENT_GUIDE.md).
- GitHub Actions and Pages hosting still need a live smoke test after publication is approved. Browser playback and visual checks used desktop Chrome with resized viewports. Physical devices and other browsers remain unverified.

## Implementation references

The reference’s homepage, stylesheet, featured-image script, Design grid and project detail informed the layout and interaction. [Live reference](https://lo122.github.io/) · [Source repository](https://github.com/Lo122/lo122.github.io)
