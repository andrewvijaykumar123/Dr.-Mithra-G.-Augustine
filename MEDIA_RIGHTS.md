# Media rights register

| Item | Where it lives | Status |
|---|---|---|
| Portraits and historical photographs | Not hosted | **None cleared yet.** Four photographs at The Hindu, The Week and MCC Alumni are shown as source-linked cards only. |
| YouTube videos (2) | Official MCC channel | Official YouTube embed (`youtube-nocookie.com`), loaded after click; not downloaded or rehosted. Thumbnails served by YouTube. |
| Article text | Not reproduced | Original short summaries with links. |
| Open Graph image | `public/og-image.png` | Typographic title card created for this site (`scripts/make-og.mjs`). Not a photograph. |
| Fonts | Self-hosted via @fontsource | SIL Open Font License. |

## Rules
- Never rehost newspaper photographs or article text without written permission.
- Never use AI-generated or stock images as historical photographs.
- To add a photograph: obtain written permission, record the grantor and terms in this file, then add it to `src/data/photos.ts` with `rightsStatus: 'cleared'`. Set `downloadable: true` only if the grantor allows downloads.
