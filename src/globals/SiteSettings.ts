import type { GlobalConfig } from 'payload'

import { seoField } from '../fields/seo'

const linkFields = [
  { name: 'label', type: 'text' as const, required: true },
  {
    name: 'href',
    type: 'text' as const,
    required: true,
    admin: { description: 'Internal path (/docs) or full URL (https://…).' },
  },
]

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: { description: 'Navigation, footer, external links and the default share card.' },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'siteName', type: 'text', required: true, defaultValue: 'Klui' },
    {
      name: 'tagline',
      type: 'textarea',
      required: true,
      admin: { description: 'One line used in the footer and as the default meta description.' },
    },
    {
      name: 'cloudUrl',
      type: 'text',
      required: true,
      label: 'Cloud app URL',
      defaultValue: 'https://app.klui.fr',
      admin: { description: 'Where the primary "Open Klui Cloud" button points.' },
    },
    {
      name: 'cloudLabel',
      type: 'text',
      required: true,
      label: 'Cloud button label',
      defaultValue: 'Open Klui Cloud',
    },
    {
      name: 'githubUrl',
      type: 'text',
      required: true,
      label: 'GitHub URL',
    },
    {
      name: 'docsUrl',
      type: 'text',
      required: true,
      label: 'Docs URL',
      defaultValue: '/docs',
    },
    {
      name: 'blog',
      type: 'group',
      label: 'Blog index',
      fields: [
        { name: 'eyebrow', type: 'text', defaultValue: 'Blog' },
        { name: 'heading', type: 'text', required: true },
        { name: 'lead', type: 'textarea' },
      ],
    },
    {
      name: 'nav',
      type: 'array',
      label: 'Navigation links',
      maxRows: 4,
      fields: linkFields,
    },
    {
      name: 'footer',
      type: 'group',
      fields: [
        { name: 'tagline', type: 'textarea', label: 'Footer tagline' },
        {
          name: 'columns',
          type: 'array',
          maxRows: 3,
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              name: 'links',
              type: 'array',
              fields: linkFields,
            },
          ],
        },
        { name: 'note', type: 'text', label: 'Footer bottom note' },
      ],
    },
    seoField,
  ],
}
