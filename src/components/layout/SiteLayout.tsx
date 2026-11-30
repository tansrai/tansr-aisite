import type { PropsWithChildren } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AnalyticsBeacon from '../runtime/AnalyticsBeacon';
import GeneratedImageRuntime from '../runtime/GeneratedImageRuntime';
import KnowledgeLeadFormsRuntime from '../runtime/KnowledgeLeadFormsRuntime';
import SiteContactRuntime from '../runtime/SiteContactRuntime';
import KnowledgeNavigationRuntime from '../runtime/KnowledgeNavigationRuntime';
import AdaptedTemplateRuntime from '../runtime/AdaptedTemplateRuntime';
import NavigationRuntime from '../runtime/NavigationRuntime';
import VideoRuntime from '../runtime/VideoRuntime';
import HeroTitleFitRuntime from '../runtime/HeroTitleFitRuntime';
import { routeChromeForPathname } from './routeChrome';

export function SiteChrome({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const { Header, Footer } = routeChromeForPathname(pathname);
  return (
    <>
      <Header />
      {children}
      <Footer />
      <AnalyticsBeacon />
      <GeneratedImageRuntime />
      <NavigationRuntime />
      <KnowledgeLeadFormsRuntime />
      <SiteContactRuntime />
      <KnowledgeNavigationRuntime />
      <AdaptedTemplateRuntime />
      <VideoRuntime />
      <HeroTitleFitRuntime />
    </>
  );
}

export default function SiteLayout() {
  return (
    <SiteChrome>
      <Outlet />
    </SiteChrome>
  );
}
