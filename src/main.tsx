import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource-variable/inter/wght.css';
import '@fontsource/noto-naskh-arabic/arabic-400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/home.css';
import './styles/pages.css';
import { App } from './App';

document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

// Vercel toolbar: only on preview deployments / local dev, loaded lazily so it never ships to visitors' critical path.
if (import.meta.env.DEV || location.hostname.endsWith('.vercel.app')) {
  import('@vercel/toolbar').then((m) => m.mountVercelToolbar()).catch(() => {});
}
