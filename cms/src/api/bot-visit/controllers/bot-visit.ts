import { timingSafeEqual } from 'crypto';
import { factories } from '@strapi/strapi';

const GROUPS = ['ai-asked', 'ai-training', 'search-engine', 'bot-scanner'];
const OUTCOMES = ['page', 'redirect'];

const sameSecret = (given: string, expected: string) => {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export default factories.createCoreController('api::bot-visit.bot-visit', ({ strapi }) => ({
  /** POST /api/bot-visits/log from the website: { group, agent, path, outcome, visitedAt }. */
  async log(ctx) {
    const expected = process.env.REVALIDATE_SECRET;
    const given = ctx.request.headers['x-log-secret'];
    if (!expected || typeof given !== 'string' || !sameSecret(given, expected)) return ctx.unauthorized();

    const b = (ctx.request.body ?? {}) as Record<string, unknown>;
    const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
    const group = str(b.group, 20);
    const outcome = str(b.outcome, 10);
    const agent = str(b.agent, 60);
    const path = str(b.path, 300);
    const at = new Date(str(b.visitedAt, 40));
    if (!GROUPS.includes(group) || !OUTCOMES.includes(outcome) || !agent || !path.startsWith('/') || isNaN(at.getTime()))
      return ctx.badRequest('Invalid bot visit');

    await strapi.documents('api::bot-visit.bot-visit').create({
      data: { group, outcome, agent, path, visitedAt: at.toISOString() } as never,
    });
    ctx.status = 204;
  },
}));
