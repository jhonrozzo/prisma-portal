import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function mountApp() {
  const rootEl = document.getElementById('root');
  if (!rootEl) {
    console.error('[Prisma] #root element not found — React could not mount.');
    return;
  }
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// Mount when DOM is ready, whether script loads sync or deferred
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
