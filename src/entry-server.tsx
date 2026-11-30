import { renderToString } from 'react-dom/server';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { useRoutes } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { siteRoutes } from './app/routes';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/generated.css';
import './styles/export.css';

export type RenderedSite = {
  appHtml: string;
  headHtml: string;
  htmlAttributes: string;
  bodyAttributes: string;
};

function ServerRoutes() {
  return useRoutes(siteRoutes);
}

export function renderSite(pathname: string): RenderedSite {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={pathname || '/'}>
        <ServerRoutes />
      </StaticRouter>
    </HelmetProvider>,
  );
  const helmet = helmetContext.helmet;
  if (!helmet) throw new Error('React Helmet did not provide SSR metadata');
  return {
    appHtml,
    headHtml: [helmet.title, helmet.meta, helmet.link, helmet.script]
      .map((value) => value.toString())
      .filter(Boolean)
      .join('\n'),
    htmlAttributes: helmet.htmlAttributes.toString(),
    bodyAttributes: helmet.bodyAttributes.toString(),
  };
}
