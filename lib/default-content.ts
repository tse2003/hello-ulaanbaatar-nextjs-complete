import type {PageSlug,SitePage} from './content-types';
import about from '../content/about.json';
import company from '../content/company.json';
import team from '../content/team.json';
import sponsors from '../content/sponsors.json';
import fashionFitness from '../content/fashion-fitness.json';
import partnership from '../content/partnership.json';
const originals={about,company,team,sponsors,'fashion-fitness':fashionFitness,partnership};
export function defaultPage(slug:PageSlug):SitePage {
  return structuredClone(originals[slug]) as SitePage;
}
