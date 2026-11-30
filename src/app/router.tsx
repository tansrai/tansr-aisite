import { createBrowserRouter } from 'react-router-dom';
import SiteLayout from '../components/layout/SiteLayout';
import NotFoundPage from '../pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/HomePage')).default }),
      },
      {
        path: '404',
        lazy: async () => ({ Component: (await import('../pages/Route404Page')).default }),
      },
      {
        path: 'about',
        lazy: async () => ({ Component: (await import('../pages/AboutPage')).default }),
      },
      {
        path: 'articles',
        lazy: async () => ({ Component: (await import('../pages/ArticlesPage')).default }),
      },
      {
        path: 'cases',
        lazy: async () => ({ Component: (await import('../pages/CasesPage')).default }),
      },
      {
        path: 'cases/application-scenario',
        lazy: async () => ({
          Component: (await import('../pages/CasesApplicationScenarioPage')).default,
        }),
      },
      {
        path: 'contact',
        lazy: async () => ({ Component: (await import('../pages/ContactPage')).default }),
      },
      {
        path: 'faq',
        lazy: async () => ({ Component: (await import('../pages/FaqPage')).default }),
      },
      {
        path: 'privacy',
        lazy: async () => ({ Component: (await import('../pages/PrivacyPage')).default }),
      },
      {
        path: 'products',
        lazy: async () => ({ Component: (await import('../pages/ProductsPage')).default }),
      },
      {
        path: 'products/product-1',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct1Page')).default }),
      },
      {
        path: 'products/product-2',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct2Page')).default }),
      },
      {
        path: 'products/product-3',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct3Page')).default }),
      },
      {
        path: 'products/product-4',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct4Page')).default }),
      },
      {
        path: 'products/product-5',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct5Page')).default }),
      },
      {
        path: 'products/product-6',
        lazy: async () => ({ Component: (await import('../pages/ProductsProduct6Page')).default }),
      },
      {
        path: 'resources',
        lazy: async () => ({ Component: (await import('../pages/ResourcesPage')).default }),
      },
      {
        path: 'resources/download',
        lazy: async () => ({ Component: (await import('../pages/ResourcesDownloadPage')).default }),
      },
      {
        path: 'terms',
        lazy: async () => ({ Component: (await import('../pages/TermsPage')).default }),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
