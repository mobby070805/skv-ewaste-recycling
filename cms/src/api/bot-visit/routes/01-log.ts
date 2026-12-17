/**
 * The website reports bot visits here. It proves itself with the
 * REVALIDATE_SECRET both services already share, so no extra token is needed.
 */
export default {
  routes: [
    {
      method: 'POST',
      path: '/bot-visits/log',
      handler: 'api::bot-visit.bot-visit.log',
      config: { auth: false, policies: [] },
    },
  ],
};
