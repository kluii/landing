import type { Field } from 'payload'

export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO and sharing',
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta title',
      admin: { description: 'Falls back to the page title. Keep it under 60 characters.' },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta description',
      maxLength: 200,
      admin: {
        description: 'Shown in search results and link previews. 150 to 160 characters works best.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Social image',
      admin: { description: 'Optional 1200 x 630 image. The site-wide image is used when empty.' },
    },
    {
      name: 'noIndex',
      type: 'checkbox',
      label: 'Hide from search engines',
      defaultValue: false,
    },
  ],
}
