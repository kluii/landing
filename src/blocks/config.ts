import type { Block, Field } from 'payload'

const actionsField: Field = {
  name: 'actions',
  type: 'array',
  label: 'Buttons',
  maxRows: 2,
  fields: [
    { name: 'label', type: 'text', required: true },
    {
      name: 'href',
      type: 'text',
      required: true,
      admin: { description: 'Internal path (/selfhosted) or full URL (https://…).' },
    },
    {
      name: 'style',
      type: 'select',
      defaultValue: 'primary',
      options: [
        { label: 'Primary', value: 'primary' },
        { label: 'Ghost', value: 'ghost' },
      ],
    },
  ],
}

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    { name: 'eyebrow', type: 'text', label: 'Eyebrow' },
    { name: 'heading', type: 'text', required: true, label: 'Headline' },
    { name: 'lead', type: 'textarea', required: true, label: 'Lead paragraph' },
    actionsField,
    {
      name: 'command',
      type: 'text',
      label: 'Command line',
      admin: { description: 'Optional one-line install command shown under the buttons.' },
    },
    { name: 'note', type: 'text', label: 'Small print' },
    {
      name: 'showcase',
      type: 'group',
      label: 'Product visual',
      fields: [
        {
          name: 'type',
          type: 'select',
          defaultValue: 'screenshot',
          options: [
            { label: 'App screenshot', value: 'screenshot' },
            { label: 'Terminal', value: 'terminal' },
            { label: 'None', value: 'none' },
          ],
        },
        {
          name: 'screenshot',
          type: 'upload',
          relationTo: 'media',
          label: 'App screenshot',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'screenshot',
            description:
              'Upload a real screenshot of Klui. When empty, a clean placeholder slot is shown.',
          },
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Caption',
          admin: {
            description: 'Optional quiet mono label below or beside the visual.',
          },
        },
        {
          name: 'terminalLabel',
          type: 'text',
          label: 'Terminal label',
          admin: { condition: (_, siblingData) => siblingData?.type === 'terminal' },
        },
        {
          name: 'terminalCode',
          type: 'textarea',
          label: 'Terminal contents',
          admin: { condition: (_, siblingData) => siblingData?.type === 'terminal' },
        },
      ],
    },
  ],
}

export const FeatureSplitBlock: Block = {
  slug: 'featureSplit',
  labels: { singular: 'Feature split', plural: 'Feature splits' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true, label: 'Heading' },
    { name: 'body', type: 'textarea', required: true, label: 'Body' },
    {
      name: 'bullets',
      type: 'array',
      label: 'Bullet points',
      maxRows: 4,
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'action',
      type: 'group',
      fields: [
        { name: 'label', type: 'text' },
        { name: 'href', type: 'text' },
      ],
    },
    {
      name: 'visual',
      type: 'group',
      label: 'Visual',
      fields: [
        {
          name: 'type',
          type: 'select',
          defaultValue: 'list',
          options: [
            { label: 'Ledger list', value: 'list' },
            { label: 'Terminal', value: 'terminal' },
            { label: 'Image', value: 'image' },
          ],
        },
        {
          name: 'listHeadLeft',
          type: 'text',
          label: 'List left column header',
          admin: { condition: (_, siblingData) => siblingData?.type === 'list' },
        },
        {
          name: 'listHeadRight',
          type: 'text',
          label: 'List right column header',
          admin: { condition: (_, siblingData) => siblingData?.type === 'list' },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Ledger rows',
          maxRows: 6,
          admin: { condition: (_, siblingData) => siblingData?.type === 'list' },
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'meta', type: 'text' },
          ],
        },
        {
          name: 'terminalLabel',
          type: 'text',
          admin: { condition: (_, siblingData) => siblingData?.type === 'terminal' },
        },
        {
          name: 'terminalCode',
          type: 'textarea',
          admin: { condition: (_, siblingData) => siblingData?.type === 'terminal' },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          admin: { condition: (_, siblingData) => siblingData?.type === 'image' },
        },
      ],
    },
    {
      name: 'reverse',
      type: 'checkbox',
      label: 'Put the visual on the left',
      defaultValue: false,
    },
  ],
}

export const FeatureGridBlock: Block = {
  slug: 'featureGrid',
  labels: { singular: 'Feature grid', plural: 'Feature grids' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea', label: 'Intro' },
    {
      name: 'items',
      type: 'array',
      label: 'Features',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'board',
          options: [
            { label: 'Board', value: 'board' },
            { label: 'Card', value: 'card' },
            { label: 'Bolt', value: 'bolt' },
            { label: 'Lock', value: 'lock' },
            { label: 'Search', value: 'search' },
            { label: 'API', value: 'api' },
          ],
        },
      ],
    },
  ],
}

export const StepsBlock: Block = {
  slug: 'steps',
  labels: { singular: 'Steps', plural: 'Steps' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      label: 'Steps',
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea', required: true },
        { name: 'code', type: 'textarea', label: 'Command' },
      ],
    },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'lead', type: 'textarea' },
    {
      name: 'items',
      type: 'array',
      label: 'Questions',
      minRows: 1,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
  ],
}

export const CtaBlock: Block = {
  slug: 'cta',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'eyebrow', type: 'text' },
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    actionsField,
    { name: 'note', type: 'text', label: 'Small print' },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [{ name: 'content', type: 'richText', required: true }],
}

export const pageBlocks = [
  HeroBlock,
  FeatureSplitBlock,
  FeatureGridBlock,
  StepsBlock,
  FaqBlock,
  CtaBlock,
  RichTextBlock,
]
