import {defaultPage} from './default-content';
import type {PageSlug,SitePage} from './content-types';

// All site content is bundled from the static JSON files in content/.
export function getPageContent(slug:PageSlug):SitePage {
  return defaultPage(slug);
}
