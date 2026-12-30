import { SITE_URL } from '@/lib/config';

export default function sitemap() {
  return ['', '/automations', '/testing', '/book'].map(path => ({ url: `${SITE_URL}${path}` }));
}
