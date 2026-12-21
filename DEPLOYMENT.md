# Deployment

- Hosting: GitHub Pages, project site, base path `/Dr.-Mithra-G.-Augustine/` (set in `vite.config.ts`).
- Workflow: `.github/workflows/deploy.yml` runs on push to `main`: `npm ci`, lint, typecheck, tests, build, upload artifact, deploy. Permissions are read-only except the deploy job (`pages: write`, `id-token: write`). No tokens are stored.
- The GitHub repository uses the SHA-256 object format, so local clones must be created with `git init --object-format=sha256` and the workflow needs `actions/checkout@v6` (v4 cannot fetch SHA-256 commits).
- One-time setting: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- Routing: HashRouter (`#/archive`, `#/sources`), so refresh and deep links never 404.
- Canonical URL, sitemap and Open Graph URLs in `index.html` and `public/` assume `https://andrewvijaykumar123.github.io/Dr.-Mithra-G.-Augustine/`. Update them if the repository or user name changes.

## Memory submissions
GitHub Pages is static, so there is no server to store submissions. The "Share a memory" form builds a pre-filled `mailto:` message
(and offers "Copy message"). Nothing is auto-published; an editor reviews each submission.

**Action needed:** set `CONTACT_EMAIL` in `src/lib/config.ts`. It is currently a placeholder (`tribute-editor@example.com`); while it is a placeholder the form tells visitors to use "Copy message".
A third-party form service (e.g. Formspree) could replace this, but would send visitors' data to that provider, has free-tier limits, and needs a public endpoint ID. It was not used.

## PWA cache behaviour

The service worker (`dist/sw.js`) is generated at build time with a content-hashed precache, `cleanupOutdatedCaches` and a prompt-to-update flow, so each deploy invalidates old assets automatically. The manifest scope and `start_url` use the `/Dr.-Mithra-G.-Augustine/` base path; if the repository is renamed, update `base` in `vite.config.ts` as well.