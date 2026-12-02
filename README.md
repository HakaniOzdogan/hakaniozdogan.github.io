# hakaniozdogan.github.io

> Personal CV / portfolio site of Hakan İslam Özdoğan — a data-driven, print-friendly résumé built with Next.js and served as a static site on GitHub Pages.

**Live:** https://hakaniozdogan.github.io · **English:** https://hakaniozdogan.github.io/en/

## Features

- **Bilingual** — Turkish at `/` and English at `/en/`, with `hreflang` alternates and a sitemap covering both.
- **Data-driven content** — every section is rendered from typed TypeScript objects; no content lives in components.
- **Role-specific variants** — tailored CV pages for specific job applications, marked `noindex, nofollow`.
- **Print-ready** — `print:` Tailwind variants produce a clean one-document layout; a PDF copy is also linked from `public/`.
- **Command menu** — press <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>J</kbd> to open a `cmdk` palette for printing and quick links.
- **SEO** — JSON-LD structured data (`Person`, `WebPage`), Open Graph image generated at build time, per-locale metadata.
- **Static export** — `output: "export"` in `next.config.js`, no server required.

## Stack

Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS · Radix UI / shadcn-style components · cmdk · Biome

## Updating content

All content lives in [`src/data/`](src/data):

| File | Purpose |
|---|---|
| `resume-data.ts` | Turkish CV (default page) |
| `resume-data.en.ts` | English CV |
| `resume-data.*.ts` | Role-specific variants |
| `ui-strings.ts` | Section titles and UI labels per locale |

The shape of each data file is defined by `ResumeData` in [`src/lib/types.ts`](src/lib/types.ts). Wrapping text in `**double asterisks**` renders it bold (see `src/lib/emphasis.tsx`).

## Local development

Requires Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static output in ./out
pnpm check      # Biome lint + format check
```

## Deployment

Every push to `main` runs [`.github/workflows/nextjs.yml`](.github/workflows/nextjs.yml), which builds the static export and publishes it to GitHub Pages.

## Credits

Based on the excellent [cv](https://github.com/BartoszJarocki/cv) template by [Bartosz Jarocki](https://github.com/BartoszJarocki), extended with bilingual routing, role-specific variants and structured data.

## License

[MIT](LICENSE)
