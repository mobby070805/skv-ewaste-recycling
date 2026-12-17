import { factories } from '@strapi/strapi';

/** Reading the visits needs an API token (the public role gets no access). */
export default factories.createCoreRouter('api::bot-visit.bot-visit', {
  only: ['find', 'findOne'],
});
