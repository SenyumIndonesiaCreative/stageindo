import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import { LETTERS } from './src/data/wordmark.ts';

/**
 * With VITE_MEDIA=local the page reads photos from ./dev-media instead of Google Drive and
 * YouTube, so it can be worked on offline. The folder is not committed.
 */
function localMedia(base: string): Plugin {
  const serve: Connect.NextHandleFunction = (req, res, next) => {
    const prefix = `${base}dev-media/`;
    const path = decodeURIComponent((req.url ?? '').split('?')[0]);
    if (!path.startsWith(prefix)) return next();
    const file = join(process.cwd(), 'dev-media', normalize(path.slice(prefix.length)));
    if (!file.startsWith(join(process.cwd(), 'dev-media')) || !existsSync(file)) {
      res.statusCode = 404;
      res.end();
      return;
    }
    res.setHeader('Content-Type', 'image/jpeg');
    createReadStream(file).pipe(res);
  };
  return {
    name: 'local-media',
    configureServer: (server) => void server.middlewares.use(serve),
    configurePreviewServer: (server) => void server.middlewares.use(serve),
  };
}

/** Writes the loader into the page itself, so it runs before anything else has to arrive. */
function loader(): Plugin {
  return {
    name: 'loader',
    transformIndexHtml: (html) => {
      const read = (name: string) => readFileSync(join(process.cwd(), 'src/loader', name), 'utf8');
      const code = read('stage.js') + read('loader.js').replace('__LETTERS__', () => JSON.stringify(LETTERS));
      return html.replace('<!--loader-->', () => `<script>\n{\n${code}}\n</script>`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const base = '/stageindo/';
  const env = loadEnv(mode, process.cwd());
  const local = (process.env.VITE_MEDIA ?? env.VITE_MEDIA) === 'local';
  return {
    base,
    plugins: [react(), tailwindcss(), loader(), ...(local ? [localMedia(base)] : [])],
  };
});
