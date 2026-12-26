# stageindo

Stageindo live event portfolio by Senyum Indonesia Creative.
Published at https://senyumindonesiacreative.github.io/stageindo/ (Indonesian) and `/stageindo/en/` (English).

The page is a theatre with one velvet curtain. Visitors brush it with the pointer, peek through the
gap, or pull the rope. It opens on the first photo, closes between the eight shows, and falls once
more behind the booking form.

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
| `shows.ts` | The eight shows: name, date, text, picture, film, and where the curtain parts |
| `photos.ts` | The photos on the rail, in order |
| `services.ts` | The four services. Each name is in two halves, because it parts to show a picture |
| `site.ts` | WhatsApp, email, Instagram and links to the other sites |
| `copy.ts` | All other words on the page |

### Pictures and films

Pictures come from Google Drive or from the stills of a YouTube film, by id. A Drive file must be
shared as **Anyone with the link: Viewer**. The id is the long part of the sharing link:
`drive.google.com/file/d/THIS_PART/view`. When a picture cannot load, its description takes its place.

Only the opening stage photo is stored in the repository, in `src/assets`, because the whole first
screen depends on it.

### Add a show

1. Copy an entry in `shows.ts` and change its texts, picture and film.
2. `split` is where its curtain parts, from 0 (left) to 1 (right). Put it over the subject.
3. `focus` and `focusNarrow` say which part of the picture stays in view on wide and narrow screens.

All shows have the same size and the same time on stage. Keep it that way: nothing is featured.

## The curtain

`src/lib/curtain.ts` draws the cloth in a WebGL 2 shader, `src/lib/useCurtain.ts` runs it while it is
on screen, and `src/components/Theatre.tsx` decides when it opens. The scenery only changes while the
curtain is closed. Visitors who prefer less motion, or whose browser has no WebGL 2, get the same
content as a plain column without the curtain: everything animated hangs on the `live` class that
`index.html` sets on the page.

## Work without internet access to Drive

Put pictures in `dev-media/` (ignored by git), named `<drive id>.jpg` or `yt_<youtube id>_<frame>.jpg`,
and start with `VITE_MEDIA=local npm run dev`. Never publish a build made this way.
