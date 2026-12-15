import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, baseSlug } from '../../lib/site';

export async function GET(context) {
  const posts = (await getCollection('posts', ({ data }) => !data.draft && data.lang === 'en')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

  return rss({
    title: SITE.enName,
    description: SITE.enDescription,
    site: context.site,
    trailingSlash: true,
    customData: '<language>en</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/en/posts/${baseSlug(post.id)}/`,
    })),
  });
}
