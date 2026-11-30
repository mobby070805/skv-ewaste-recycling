/**
 * Adds one sample category and one published sample article, for checking the
 * website's blog locally. Run with `npm run seed:sample` while Strapi is
 * stopped. Safe to run twice: it skips anything that already exists.
 * Not for production: delete the sample from the admin once real articles exist.
 */
const { createStrapi, compileStrapi } = require('@strapi/strapi');

const text = (t) => ({ type: 'text', text: t });

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';

  const categories = app.documents('api::category.category');
  let guides = (await categories.findMany({ filters: { slug: 'guides' } }))[0];
  if (!guides) guides = await categories.create({ data: { name: 'Guides', slug: 'guides' } });

  const articles = app.documents('api::article.article');
  const slug = 'sample-preparing-office-laptops-for-pickup';
  const existing = await articles.findMany({ filters: { slug } });
  if (existing.length === 0) {
    await articles.create({
      status: 'published',
      data: {
        title: 'Sample: Preparing Office Laptops for an E-Waste Pickup',
        slug,
        excerpt:
          'A sample article to check the blog. Replace it with a real post from the Strapi admin, then delete this one.',
        authorName: 'SKV Team',
        category: guides.documentId,
        body: [
          { type: 'paragraph', children: [text('This is sample content created by the setup script. It shows how headings, paragraphs and lists appear on the website.')] },
          { type: 'heading', level: 2, children: [text('Before the pickup')] },
          {
            type: 'list',
            format: 'unordered',
            children: [
              { type: 'list-item', children: [text('Count the devices and note where they are.')] },
              { type: 'list-item', children: [text('Decide which drives need erasure or destruction.')] },
              { type: 'list-item', children: [text('Share the list with the collection team.')] },
            ],
          },
          { type: 'heading', level: 2, children: [text('On the day')] },
          { type: 'paragraph', children: [text('Keep the devices in one place so they can be checked against your list and loaded quickly.')] },
        ],
      },
    });
    console.log('Sample article created.');
  } else {
    console.log('Sample article already exists.');
  }

  await app.destroy();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
