import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import { App } from './App';
import type { Lang } from './data/types';

const root = document.getElementById('root')!;
// The built pages carry their language. The dev server has one page and goes by the address.
const built = root.firstElementChild !== null;
const indonesian = built ? document.documentElement.lang === 'id' : window.location.pathname.includes('/id');
const lang: Lang = indonesian ? 'id' : 'en';
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// The built pages arrive as finished HTML; the dev server starts from an empty root.
if (built) hydrateRoot(root, app);
else {
  document.documentElement.lang = lang;
  createRoot(root).render(app);
}
