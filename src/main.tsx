import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/projects.css';
import './styles/fanCollector.css';
import './styles/timeline.css';
import './styles/technologies.css';
import './styles/contact.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
