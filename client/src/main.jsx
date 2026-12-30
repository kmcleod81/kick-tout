import React from 'react';
import { createRoot } from 'react-dom/client';
// Bootstrap comes first so that our own styles can override it
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);
