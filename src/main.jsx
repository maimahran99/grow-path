import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './style.css';
import './refresh.css';
import './growpath.css';
import './catalog-layout.css';
import './hero-fix.css';
import './wide-layout.css';
import './focused-home.css';
import './responsive-polish.css';

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
