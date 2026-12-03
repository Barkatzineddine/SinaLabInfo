import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

// index.html carries a default description for clients without JavaScript.
// Each page renders its own <meta name="description"> (hoisted by React 19):
// remove the static one so that only a single description remains.
document.querySelector('meta[name="description"][data-static]')?.remove();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
