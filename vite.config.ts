import { createReadStream, existsSync } from 'node:fs';
import { join, normalize } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';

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

export default defineConfig(({ mode }) => {
  const base = '/stageindo/';
  const env = loadEnv(mode, process.cwd());
  const local = (process.env.VITE_MEDIA ?? env.VITE_MEDIA) === 'local';
  return {
    base,
    plugins: [react(), tailwindcss(), ...(local ? [localMedia(base)] : [])],
  };
});
