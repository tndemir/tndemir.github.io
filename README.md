# Portfolio website

A static Astro portfolio for academic, architectural and computational research. The repository root is `Website/`. Run the commands below from that folder.

## Install and preview

Use Node.js 24 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro, usually `http://localhost:4321/`. The development server watches source files and Markdown.

```sh
npm run build
npm run preview
```

The build writes static pages and assets to `dist/`, including `404.html`. If Astro cannot write its telemetry settings in a restricted Windows session, set `$env:ASTRO_TELEMETRY_DISABLED = '1'` before running Astro commands.

## Edit the site

| File or folder | What it controls |
| --- | --- |
| `src/styles/global.css` | The `:root` variables control colours, typography, sidebar width, spacing, grid columns, image frames and animation. The same file contains tablet and mobile breakpoint rules. |
| `src/layouts/SiteLayout.astro` | Shared sidebar and content layout, page titles, descriptions and canonical URLs. |
| `src/components/Sidebar.astro` | Navigation labels and routes. |
| `src/profile.ts` | Display name, introduction and optional CV path. |
| `src/content/about.md` | Biography and CV copy. |
| `src/content/projects/` and `public/media/` | Project Markdown and original media. See [CONTENT_GUIDE.md](CONTENT_GUIDE.md). |
| `astro.config.mjs` and `.github/workflows/deploy.yml` | Static output, deployment origin and base path. |

## Deploy to GitHub Pages

1. Once publication is approved, commit the contents of `Website/` to its own Git repository and push to the intended GitHub repository. Include `package-lock.json`.
2. In GitHub, open **Settings → Pages** and choose **GitHub Actions** as the source.
3. In **Actions**, select **Deploy portfolio to GitHub Pages**, select the intended branch, and choose **Run workflow**.
4. Open the URL from the `github-pages` deployment and confirm navigation, project media and a missing route.

The workflow is manual. GitHub supplies the deployment origin and base path. A repository site uses a prefix such as `/portfolio`. A user site or a root custom domain uses `/`. For a local simulation on PowerShell, set both values before building and previewing.

```powershell
$env:SITE_URL = 'https://example.github.io'
$env:SITE_BASE = '/portfolio'
npm run build
npm run preview
```

Open the preview address with `/portfolio/` appended. Clear these environment variables in that shell to return to root-path development.

Reference for the deployment setup. [Astro’s GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/)
