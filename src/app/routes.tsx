import type { RouteObject } from 'react-router-dom';
import SiteLayout from '../components/layout/SiteLayout';
import NotFoundPage from '../pages/NotFoundPage';
import HomePage from '../pages/HomePage';
import Route404Page from '../pages/Route404Page';
import AboutPage from '../pages/AboutPage';
import ArticlesPage from '../pages/ArticlesPage';
import CasesPage from '../pages/CasesPage';
import CasesApplicationScenarioPage from '../pages/CasesApplicationScenarioPage';
import ContactPage from '../pages/ContactPage';
import FaqPage from '../pages/FaqPage';
import PrivacyPage from '../pages/PrivacyPage';
import ProductsPage from '../pages/ProductsPage';
import ProductsProduct1Page from '../pages/ProductsProduct1Page';
import ProductsProduct2Page from '../pages/ProductsProduct2Page';
import ProductsProduct3Page from '../pages/ProductsProduct3Page';
import ProductsProduct4Page from '../pages/ProductsProduct4Page';
import ProductsProduct5Page from '../pages/ProductsProduct5Page';
import ProductsProduct6Page from '../pages/ProductsProduct6Page';
import ResourcesPage from '../pages/ResourcesPage';
import ResourcesDownloadPage from '../pages/ResourcesDownloadPage';
import TermsPage from '../pages/TermsPage';

export const siteRoutes: RouteObject[] = [
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '404', element: <Route404Page /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'articles', element: <ArticlesPage /> },
      { path: 'cases', element: <CasesPage /> },
      { path: 'cases/application-scenario', element: <CasesApplicationScenarioPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'faq', element: <FaqPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'products', element: <ProductsPage /> },
      { path: 'products/product-1', element: <ProductsProduct1Page /> },
      { path: 'products/product-2', element: <ProductsProduct2Page /> },
      { path: 'products/product-3', element: <ProductsProduct3Page /> },
      { path: 'products/product-4', element: <ProductsProduct4Page /> },
      { path: 'products/product-5', element: <ProductsProduct5Page /> },
      { path: 'products/product-6', element: <ProductsProduct6Page /> },
      { path: 'resources', element: <ResourcesPage /> },
      { path: 'resources/download', element: <ResourcesDownloadPage /> },
      { path: 'terms', element: <TermsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
