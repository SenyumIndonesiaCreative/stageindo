# stageindo

Stageindo live event portfolio by Senyum Indonesia Creative.
Published at https://senyumindonesiacreative.github.io/stageindo/ (Indonesian) and `/stageindo/en/` (English).

The stage lamps in the opening photo are the navigation. Each show owns one lamp and one colour, and
the bar at the bottom of the screen is the lighting desk that holds the same eight lamps.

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
| `shows.ts` | The eight shows: title, date, text, colour, lamp position, pictures, film |
| `photos.ts` | The photo wall, in the order of the light, from red to daylight |
| `services.ts` | The four services |
| `site.ts` | WhatsApp, email, Instagram and links to the other sites |
| `copy.ts` | All other words on the page |

### Pictures and films

Pictures come from Google Drive or from the stills of a YouTube film, by id. A Drive file must be
shared as **Anyone with the link: Viewer**. The id is the long part of the sharing link:
`drive.google.com/file/d/THIS_PART/view`. When a picture cannot load, its description takes its place.

Only the opening stage photo is stored in the repository, in `src/assets`, because the whole first
screen depends on it.

### Add a show

1. Copy an entry in `shows.ts` and change its texts, colour and film.
2. Give it a free lamp: `lamp` is a position in the opening photo, in percent from the left and top.
3. Fit the title. Every line is stretched to the same length with the width of the typeface, from 62
   (narrow) to 125 (wide). `size` is the type size in percent of the title's box.
4. Add `live: { start: 6 }` to let a YouTube film play silently behind the title on large screens,
   from that second on. Visitors can pause it, and it stays off for anyone who prefers less motion.

## Work without internet access to Drive

Put pictures in `dev-media/` (ignored by git), named `<drive id>.jpg` or `yt_<youtube id>_<frame>.jpg`,
and start with `VITE_MEDIA=local npm run dev`. Never publish a build made this way.
