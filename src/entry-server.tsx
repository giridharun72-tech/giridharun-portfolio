import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export function renderRoute(pathname: string): string {
  return renderToString(
    <StrictMode>
      <App initialPath={pathname} isPrerender />
    </StrictMode>
  );
}
