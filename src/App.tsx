import { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';

function HydrationReady() {
  useEffect(() => {
    document.documentElement.setAttribute('data-react-hydrated', 'true');
    return () => document.documentElement.removeAttribute('data-react-hydrated');
  }, []);
  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <HydrationReady />
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
