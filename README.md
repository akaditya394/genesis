# GENESIS: From Stardust to Silicon

An interactive museum of humanity's past, present and possible futures.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

It is a static single-page app with no backend, accounts, API keys or tracking. The host must serve
`index.html` for unknown paths. What visitors write is kept in their own browser's localStorage.

## Adding content

All text and data live in `src/content`. Nothing else needs to change.

| File | Holds |
| --- | --- |
| `events.ts` | Timeline events |
| `civilizations.ts` | Atlas states and their outlines by year |
| `migration.ts` | Migration routes and sites |
| `discoveries.ts` | Daily Discovery entries, dated or undated |
| `past.ts`, `present.ts`, `future.ts`, `home.ts` | Chapters |
| `questions.ts` | Big Questions (experiments are in `src/pages/experiments.tsx`) |
| `sources.ts` | Every citation. Use `{src:id}` in any text to cite one |
| `data.ts` | Long-run statistics |
| `images.ts` | Picture credits. Files are `public/images/<id>-960.webp` and `<id>-1920.webp` |

Every claim takes a `level`: established, consensus, debated, projection or speculation. An unknown
source id throws an error when the page is opened.

The Future Simulator's model is in `src/lib/simulator.ts`. It is illustrative, not a forecast.
