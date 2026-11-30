type SiteRuntimeConfig = {
  siteId: number;
  apiBase: string;
  contactApiBase: string;
  analyticsEnabled: boolean;
  analyticsPublicKey: string;
};

const configuredAPIBase = String(import.meta.env.VITE_PUBLIC_API_BASE_URL ?? '').trim();

export const siteRuntime: SiteRuntimeConfig = {
  siteId: 1438,
  apiBase: configuredAPIBase || '',
  contactApiBase: configuredAPIBase || 'https://www.360zhiwang.com',
  analyticsEnabled: true,
  analyticsPublicKey: '',
};
