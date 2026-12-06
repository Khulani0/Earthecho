import type { APIRoute } from 'astro';
import template from '../../data/admin-config.yml?raw';

// The CMS settings file is generated so its site address matches SITE_URL.
export const GET: APIRoute = ({ site }) => {
  const url = (site?.href ?? '').replace(/\/$/, '');
  return new Response(template.replaceAll('__SITE_URL__', url), {
    headers: { 'Content-Type': 'text/yaml; charset=utf-8' },
  });
};
