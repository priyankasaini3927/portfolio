import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import ErrorBoundary from './components/ui/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary
      fallbackTitle="Application Error"
      fallbackMessage="Something went wrong while rendering the portfolio. Please try retrying or refreshing the page."
    >
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
