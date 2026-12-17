import { factories } from '@strapi/strapi';

/** The public API serves published pages only; drafts stay in the admin. */
export default factories.createCoreController('api::industry-page.industry-page', () => ({
  async find(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.find(ctx);
  },
  async findOne(ctx) {
    ctx.query = { ...ctx.query, status: 'published' };
    return super.findOne(ctx);
  },
}));
