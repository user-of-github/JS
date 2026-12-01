import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import { appRouter } from './app/router/router.config.ts';
import './i18n';

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof appRouter;
  }
}

// Render the app
const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider router={appRouter} />
    </StrictMode>,
  );
}
