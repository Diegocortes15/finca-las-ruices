export type AnalyticsProvider = 'plausible' | 'umami' | 'none';

export interface AnalyticsConfig {
  provider: AnalyticsProvider;
  domain?: string;
  scriptUrl?: string;
  websiteId?: string;
}

export function getAnalyticsScript(config: AnalyticsConfig): {
  src: string;
  attrs: Record<string, string>;
} | null {
  if (config.provider === 'plausible' && config.domain) {
    return {
      src: config.scriptUrl ?? 'https://plausible.io/js/script.js',
      attrs: { 'data-domain': config.domain, defer: '' },
    };
  }
  if (config.provider === 'umami' && config.scriptUrl && config.websiteId) {
    return {
      src: config.scriptUrl,
      attrs: { 'data-website-id': config.websiteId, defer: '' },
    };
  }
  return null;
}
