import type { CollectionEntry } from 'astro:content';
import type { Locale } from '@lib/i18n';

export type SiteEntry = CollectionEntry<'site'>;
export type BiographyEntry = CollectionEntry<'biography'>;
export type FarmEntry = CollectionEntry<'farm'>;
export type ProcessEntry = CollectionEntry<'process'>;
export type ProductEntry = CollectionEntry<'product'>;

export interface ContentBundle {
  locale: Locale;
  site: SiteEntry;
  biography: BiographyEntry;
  farm: FarmEntry;
  product: ProductEntry;
  process: ProcessEntry[];
}
