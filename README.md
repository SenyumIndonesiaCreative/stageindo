# stageindo

Stageindo live event portfolio by Senyum Indonesia Creative.
Published at https://senyumindonesiacreative.github.io/stageindo/ (English) and `/stageindo/id/` (Indonesian).
`/stageindo/en/` forwards to the main address.

The first screen is a sound wave made of the eight shows. Every bar is a sliver of a picture. Drag the
wave, click a bar or use the arrow keys, and the bar at the frame opens to the whole picture. The rest
of the page follows the same idea: narrow things open up when someone turns to them.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173/stageindo/
npm run build    # type check, build, and write both languages as finished pages into dist/
npm run preview  # serve dist/
```

A push to `main` publishes the site through `.github/workflows/pages.yml`. In the repository settings,
Pages must have **GitHub Actions** as its source.

## Change the content

Everything on the page is in `src/data`. Every text has an `id` and an `en` version, and both are
written by hand.

| File | Holds |
| --- | --- |
| `shows.ts` | The eight shows: name, date, text, picture and film |
| `photos.ts` | The photos of the gallery, in order |
| `services.ts` | The four services. Each name is in two halves, because it parts to show a picture |
| `site.ts` | WhatsApp, email, Instagram and links to the other sites |
| `copy.ts` | All other words on the page |

### Pictures and films

Pictures come from Google Drive or from the stills of a YouTube film, by id. A Drive file must be
shared as **Anyone with the link: Viewer**. The id is the long part of the sharing link:
`drive.google.com/file/d/THIS_PART/view`. When a picture cannot load, its description takes its place.

### Add a show

1. Copy an entry in `shows.ts` and change its texts, picture and film.
2. `focus` and `focusNarrow` say which part of the picture stays in view on wide and narrow screens.
   `focus` is also the strip that shows while the bar is still a sliver.

All shows have the same size and the same place in the wave, which has no end. Keep it that way: nothing is
featured.

## The wave

`src/lib/wave.ts` draws the wave on a canvas, and `src/components/Hero.tsx` holds the words and buttons
around it. The stylesheet decides where the open picture stands: the script measures `.wave__frame`.
With less motion preferred, the wave stands still and only changes when asked. Without scripts, the
first picture and the list of shows are still there.

## The loader

`src/loader/loader.js` is written into the page by `vite.config.ts` and runs first. The wordmark folds into
the icon, and the bars move until the first picture and the fonts are there. Then the five bars open into the
middle of the wave (`src/lib/wave.ts`) and the red dot flies to the logo. It shows when the page is opened or
refreshed, but not when the language changes. It never waits longer than `LONGEST`, and any click or key skips
it. With less motion preferred, or without scripts, the page simply opens.

A new tab, or the first visit of the day, starts with the long version (`src/loader/stage.js`): the s turns
into a stage and folds back into the wordmark, and the rest is the same. A refresh shows the short one. To see
one again, add `?loader` or `?loader=long` to the address.

## Work without internet access to Drive

Put pictures in `dev-media/` (ignored by git), named `<drive id>.jpg` or `yt_<youtube id>_<frame>.jpg`,
and start with `VITE_MEDIA=local npm run dev`. Never publish a build made this way.
