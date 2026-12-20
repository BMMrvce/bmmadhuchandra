# B. M. Madhuchandra’s portfolio

The deployable folder is `dist`. You can open `dist/index.html` directly in your browser. The separate single-file review copy is designed for offline use, while the five static pages in `dist` have individual URLs and metadata.

## Local development

Use Node.js 22.18 or 24+ and Python 3 for the optional preview server. The site generator uses Node’s native TypeScript support. There is no dependency installation step for the site.

```sh
npm run build
npm run offline
npm test
npm run preview
```

Visit [the local preview](http://127.0.0.1:8000/). Stop the server with Ctrl+C. Rebuild and refresh after editing. The offline command also creates `Madhuchandra-Portfolio.html` in this folder. Use the five-page build for a website. It has normal links to each case study and a sitemap. Keep the source, briefs and any private notes outside what you serve.

## Where to edit

| File | Contents |
| --- | --- |
| `src/content.ts` | Name, role, company, email, links, projects, responsibilities and skills |
| `src/pages.ts` | Page structure, case study narratives, background and education |
| `src/figures.ts` | Development process illustration, HydroGuard demonstration, project diagrams and Aayama sample tasks |
| `src/style.css` | Typography, colours, layout and native radio controls |
| `src/contact.js` | Clock, logo motion controls, copy-email feedback and local PDF handling |
| `src/marks.json` | Ordered technology names and local SVG paths from Simple Icons 16.41.0 |
| `assets/bengaluru.webp` | Ink illustration of a developer at work overlooking Bengaluru |
| `assets/dispenser.svg` | Technical drawing for the HydroGuard case study |
| `build.ts` | Static pages, metadata, sitemap, robots file and offline packaging |
| `check.test.mjs` | Local integrity and accessibility checks |

The homepage goes from Experience to Currently building and About. The main navigation and hero link to `projects.html`. This page groups client websites, educational projects and personal work. HydroGuard and PatchNova open their own case studies. The `clientSites` list in `src/content.ts` supplies both the Projects and Tantravruksha pages. Each entry has a display name, sector and full URL. An optional `id` keeps older project links working. The `educational` and `personal` lists contain additional projects.

The five pages have a separate compatibility redirect at `work.html`. Older links to the homepage’s `#projects` fragment still work. In the standalone file, use `#page-projects` for Projects, `#sites` for clients, `#educational` for educational work and `#personal` for personal work.

## Supporting assets

The PDF and social preview images are already included. To update the PDF, edit the content in `resume.py`, install ReportLab, and point `INTER_DIR` to the directory containing Inter_400Regular.ttf and Inter_700Bold.ttf. Run `python3 resume.py`. To update the social cards, edit `social.mjs` and run `node social.mjs` with Inkscape and ImageMagick installed. Then rerun the site build and tests.

The website uses local Fraunces, Inter and DM Mono files. All three font licences are included in the assets folder. The site needs no server-side application, analytics scripts, account, database or API keys.


The logo strip pauses on hover and includes a keyboard-accessible pause button. Reduced motion and browsers without JavaScript get one static list. The SVG paths are bundled at build time and the icon licence is in the assets folder.
