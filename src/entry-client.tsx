import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/index.css';
import { App } from './App';
import type { Lang } from './data/types';

const root = document.getElementById('root')!;
const lang: Lang = window.location.pathname.includes('/en') ? 'en' : 'id';
const app = (
  <StrictMode>
    <App lang={lang} />
  </StrictMode>
);

// The built pages arrive as finished HTML; the dev server starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, app);
else {
  document.documentElement.lang = lang;
  createRoot(root).render(app);
}
