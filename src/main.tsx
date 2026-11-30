import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { router } from './app/router';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/generated.css';
import './styles/export.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Missing #root element');
}
const applicationRoot: HTMLElement = rootElement;

async function mount() {
  if (!router.state.initialized) {
    await new Promise<void>((resolve) => {
      const unsubscribe = router.subscribe((state) => {
        if (!state.initialized) return;
        unsubscribe();
        resolve();
      });
    });
  }

  const app = (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  if (applicationRoot.hasChildNodes()) {
    hydrateRoot(applicationRoot, app);
  } else {
    createRoot(applicationRoot).render(app);
  }
}

void mount();
