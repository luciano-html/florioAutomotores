import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/montserrat/latin-800.css';
import 'leaflet/dist/leaflet.css';
import './fonts/taste-fonts.css';
import './menu.css';
import './opening.css';
import './flow.css';
import './site.css';
import './admin/admin.css';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
