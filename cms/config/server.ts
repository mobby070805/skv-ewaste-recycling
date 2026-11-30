import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // The CMS's public https address on Railway, e.g. https://cms.example.com.
  // Needed behind Railway's proxy so admin logins and file links use https.
  url: env('PUBLIC_URL', ''),
  proxy: { koa: env.bool('IS_PROXIED', !!env('PUBLIC_URL', '')) },
  app: {
    keys: env.array('APP_KEYS')!,
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
