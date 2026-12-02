import type { CollectionConfig } from 'payload'

import { pageBlocks } from '../blocks/config'
import { seoField } from '../fields/seo'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description: 'Marketing pages. Add a page, then link to it from the site navigation.',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description:
          'Home is "home". Other pages use their path without a slash, for example "selfhosted".',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      label: 'Page sections',
      blocks: pageBlocks,
      minRows: 1,
    },
    seoField,
  ],
}
