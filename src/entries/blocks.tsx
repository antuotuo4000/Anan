import React from 'react';
import ReactDOM from 'react-dom/client';
import { PageShell } from '../components/PageShell';
import { BlocksPage } from '../pages/BlocksPage';

const initialCat = new URLSearchParams(window.location.search).get('cat');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PageShell activePage={initialCat === 'fin' ? 'fin' : 'blocks'}>
      <BlocksPage />
    </PageShell>
  </React.StrictMode>
);
