export interface MapEmbed {
  src: string;
  title: string;
  width: number;
  height: number;
  loading: 'lazy' | 'eager';
  referrerPolicy: 'no-referrer-when-downgrade';
  allowFullscreen: boolean;
}

export interface MapInput {
  embedSrc: string;
  title: string;
}

export function buildGoogleMapsEmbed({ embedSrc, title }: MapInput): MapEmbed {
  return {
    src: embedSrc,
    title,
    width: 600,
    height: 450,
    loading: 'lazy',
    referrerPolicy: 'no-referrer-when-downgrade',
    allowFullscreen: true,
  };
}
