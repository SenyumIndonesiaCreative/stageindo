// Writes the finished pages: / in Indonesian, /en/ in English, and the 404 page GitHub Pages serves.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const template = await readFile('dist/index.html', 'utf8');
const { head, languages, render } = await import(pathToFileURL('dist-ssr/entry-server.js').href);

const assets = await readdir('dist/assets');
const fonts = assets
  .filter((name) => /^(rozha-one-latin-400|outfit-latin-wght)-normal.*\.woff2$/.test(name))
  .map((name) => `<link rel="preload" href="/stageindo/assets/${name}" as="font" type="font/woff2" crossorigin />`)
  .join('\n    ');

for (const lang of languages) {
  const html = template
    .replace('<html lang="id">', `<html lang="${lang}">`)
    .replace('<!--head-->', () => `${fonts}\n    ${head(lang)}`)
    .replace('<!--app-->', () => render(lang));
  const folder = lang === 'id' ? 'dist' : `dist/${lang}`;
  await mkdir(folder, { recursive: true });
  await writeFile(`${folder}/index.html`, html);
  console.log(`${folder}/index.html ${(html.length / 1024).toFixed(1)} kB`);
}

const styles = assets.filter((name) => name.endsWith('.css')).map((name) => `<link rel="stylesheet" href="/stageindo/assets/${name}" />`);
const lost = await readFile('src/404.html', 'utf8');
await writeFile('dist/404.html', lost.replace('<!--styles-->', `${fonts}\n    ${styles.join('\n    ')}`));
await writeFile('dist/.nojekyll', '');
await rm('dist-ssr', { recursive: true, force: true });
