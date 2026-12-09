import React from 'react';
import ReactDOM from 'react-dom/client';
import { PageShell } from '../components/PageShell';
import { HomePage } from '../pages/HomePage';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PageShell activePage="home">
      <HomePage />
    </PageShell>
  </React.StrictMode>
);
