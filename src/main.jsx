// src/main.jsx

import { StrictMode } from 'react';
import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// 1. Import ThemeProvider here
import { ThemeProvider } from "./context/ThemeContext";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 2. Wrap the <App /> component with <ThemeProvider> */}
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);