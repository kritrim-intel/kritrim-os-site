import { hydrateRoot } from 'react-dom/client';
import '../styles/site.css';
import Page from '../pages/downloads';

// Hydrates the server-rendered markup, so the page works before and without JavaScript.
hydrateRoot(document.getElementById('root')!, <Page />);
