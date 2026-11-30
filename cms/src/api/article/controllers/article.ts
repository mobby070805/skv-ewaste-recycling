import { factories } from '@strapi/strapi';

/**
 * The public API (used by the website) only ever returns published articles.
 * Without this, anyone could add ?status=draft to the URL and read drafts.
 * Editors still see drafts in the admin, which uses its own API.
 */
export default factories.createCoreController('api::article.article', () => ({
  async find(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.find(ctx);
  },
  async findOne(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.findOne(ctx);
  },
}));
