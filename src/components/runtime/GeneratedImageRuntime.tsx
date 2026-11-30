import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { runtimeAPIURL } from '../../lib/runtime-api';

const promptSelector = '[data-geo-image2-prompt]';

function imagePrompt(element: HTMLElement) {
  const raw = element.dataset.geoImage2Prompt?.trim() ?? '';
  if (!raw) return '';
  try {
    const parsed = new URL(raw, window.location.href);
    if (parsed.pathname !== '/api/v1/ai/images2') return '';
    return runtimeAPIURL(parsed.pathname + parsed.search);
  } catch {
    return '';
  }
}

function isGeneratedPromptURL(raw: string) {
  try {
    return new URL(raw, window.location.href).pathname === '/api/v1/ai/images2';
  } catch {
    return false;
  }
}

function removeFallbacks(element: HTMLElement) {
  element
    .querySelectorAll<HTMLElement>(
      ':scope > .visual-placeholder,:scope > .template-hero-fallback,:scope > .template-faq-fallback,:scope > .template-services-fallback,:scope > .template-case-fallback,:scope > .template-cta-fallback,:scope > .service-sprite,:scope > .geo-inline-image-fallback',
    )
    .forEach((node) => node.remove());
}

function installGeneratedImage(element: HTMLElement) {
  if (element.dataset.geoGeneratedVisualInstalled === 'true') return;
  const sourceImage =
    element instanceof HTMLImageElement
      ? element
      : element.querySelector<HTMLImageElement>('img:not(.geo-generated-slot-image)');
  const sourceURL = sourceImage?.getAttribute('src')?.trim() ?? '';
  if (sourceURL && !isGeneratedPromptURL(sourceURL)) {
    element.removeAttribute('data-geo-image2-prompt');
    element.dataset.geoGeneratedVisualInstalled = 'true';
    element.dataset.geoGeneratedVisualReady = 'source';
    removeFallbacks(element);
    return;
  }
  const prompt = imagePrompt(element);
  if (!prompt) return;
  element.dataset.geoGeneratedVisualInstalled = 'true';
  const probe = new Image();
  probe.onload = () => {
    if (element instanceof HTMLImageElement) {
      element.src = prompt;
      element.dataset.geoGeneratedVisualReady = 'image';
      return;
    }
    const mediaTarget = element.matches(
      '[data-geo-media-slot],.hero-visual,.about-visual,.faq-visual,.case-visual,.cta-visual,.card-visual,.geo-honor-card-media,.product-consult-card,.detail-feature-grid article',
    );
    if (mediaTarget) {
      let image = element.querySelector<HTMLImageElement>(':scope > img.geo-generated-slot-image');
      if (!image) {
        image = document.createElement('img');
        image.className = 'geo-generated-slot-image';
        image.alt =
          element.dataset.geoImageAlt || element.getAttribute('aria-label') || '企业官网示意配图';
        element.insertBefore(image, element.firstChild);
      }
      image.src = prompt;
      removeFallbacks(element);
      element.dataset.geoGeneratedVisualReady = 'image';
      return;
    }
    element.style.setProperty(
      '--geo-generated-visual',
      'url("' + prompt.replace(/"/g, '%22') + '")',
    );
    element.dataset.geoGeneratedVisualReady = 'background';
  };
  probe.onerror = () => {
    element.dataset.geoGeneratedVisualReady = 'pending';
  };
  probe.src = prompt;
}

function installFallbackImages() {
  document.querySelectorAll<HTMLImageElement>('img[data-geo-fallback-src]').forEach((image) => {
    if (image.dataset.geoFallbackGuard === 'true') return;
    image.dataset.geoFallbackGuard = 'true';
    const useFallback = () => {
      if (image.dataset.geoFallbackAttempted === 'true') return;
      const fallback = image.dataset.geoFallbackSrc?.trim() ?? '';
      if (!fallback || fallback === image.getAttribute('src')) return;
      image.dataset.geoFallbackAttempted = 'true';
      image.removeAttribute('srcset');
      image.removeAttribute('sizes');
      image.src = fallback;
    };
    image.addEventListener('error', useFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) useFallback();
  });
}

export default function GeneratedImageRuntime() {
  const location = useLocation();
  useEffect(() => {
    document.querySelectorAll<HTMLElement>(promptSelector).forEach(installGeneratedImage);
    installFallbackImages();
  }, [location.pathname, location.search]);
  return null;
}
