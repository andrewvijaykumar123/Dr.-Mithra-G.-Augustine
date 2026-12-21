# Content guide

Types are in `src/types/content.ts`. Every entry needs a unique `id`, and every `sourceIds` value must exist in `src/data/sources.ts`
(`npm test` checks this).

- **Source**: add to `sources.ts` first, with `rightsStatus`.
- **Timeline event**: `timeline.ts` — set `confidence` to `confirmed` (two or more sources), `reported` (one source) or `disputed`.
- **Photograph**: put the file in `public/photos/`, add an entry to `photos.ts` (`src: import.meta.env.BASE_URL + 'photos/x.jpg'`), with alt text, attribution, `rightsStatus: 'cleared'`. Record it in MEDIA_RIGHTS.md. Prefer WebP/AVIF and sizes under 300 KB.
- **Video**: `videos.ts` with the YouTube ID of an officially embeddable video; link a `milestoneIds` entry.
- **Article**: `articles.ts` — headline, publisher, date, and a short summary in your own words.
- **Tribute**: `tributes.ts` — only attributable, permitted remembrances.
- **Quotation**: `quotes.ts` — choose the right `kind`. Only a verbatim, sourced statement may be a "Direct quotation".
- **Submissions**: arrive by email (see DEPLOYMENT.md); an editor verifies and adds them by hand.
