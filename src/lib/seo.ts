import { SITE } from '@/site.config';

export interface ArticleSchemaInput {
  url: string;
  title: string;
  description: string;
  published: Date;
  modified?: Date;
  tags?: string[];
}

export function buildArticleSchema({
  url,
  title,
  description,
  published,
  modified,
  tags = [],
}: ArticleSchemaInput): Record<string, unknown> {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: title,
    description,
    url,
    datePublished: published.toISOString(),
    dateModified: (modified ?? published).toISOString(),
    author: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: 'zh-TW',
    keywords: tags,
  };
}
