import './styles/accessibility.css';
import { lazy, StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { sitePath, siteUrl } from './config/urls';

const path = sitePath(location.pathname);
if (path === '/support') location.replace(siteUrl('/#experience'));
const Page = ['/', '/qa', '/automation', '/development'].includes(path)
  ? lazy(() => import('./pages/Home'))
  : lazy(() => import('./pages/CaseLayout'));
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  </StrictMode>,
);
