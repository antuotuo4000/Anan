import React from 'react';
import ReactDOM from 'react-dom/client';
import { PageShell } from '../components/PageShell';
import { CompanyArchivePage } from '../pages/CompanyArchivePage';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PageShell activePage="company">
      <CompanyArchivePage />
    </PageShell>
  </React.StrictMode>
);
