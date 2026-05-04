import type { Locale } from './i18n';

export interface SeoMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  locale: Locale;
  alternateUrls: { locale: Locale; href: string }[];
}

export interface OrganizationSchema {
  '@context': 'https://schema.org';
  '@type': 'Organization' | 'LocalBusiness';
  name: string;
  description: string;
  url: string;
  logo?: string;
  email?: string;
  address?: {
    '@type': 'PostalAddress';
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  geo?: {
    '@type': 'GeoCoordinates';
    latitude: number;
    longitude: number;
  };
}

export interface ProductSchema {
  '@context': 'https://schema.org';
  '@type': 'Product';
  name: string;
  description: string;
  brand: { '@type': 'Brand'; name: string };
  category: string;
  countryOfOrigin: string;
}

export function buildOrganizationSchema(input: {
  name: string;
  description: string;
  url: string;
  logo?: string;
  email?: string;
  town: string;
  department: string;
  country: string;
  lat: number;
  lng: number;
}): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: input.name,
    description: input.description,
    url: input.url,
    logo: input.logo,
    email: input.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: input.town,
      addressRegion: input.department,
      addressCountry: input.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: input.lat,
      longitude: input.lng,
    },
  };
}

export function buildProductSchema(input: {
  name: string;
  description: string;
  brandName: string;
  countryOfOrigin: string;
}): ProductSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    description: input.description,
    brand: { '@type': 'Brand', name: input.brandName },
    category: 'Single-origin coffee',
    countryOfOrigin: input.countryOfOrigin,
  };
}
