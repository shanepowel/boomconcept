import { editorialLists } from './editorial-lists'
import { pageSections, sectionLabels } from '../../../web/src/content/page-sections'
import { defineArrayMember, defineField, defineType } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'brand', title: 'Brand', default: true },
    { name: 'proof', title: 'Proof' },
    { name: 'workplace', title: 'Workplace and team' },
    { name: 'contact', title: 'Contact and legal' },
  ],
  fields: [
    defineField({ name: 'name', type: 'string', group: 'brand', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'text', rows: 3, group: 'brand', description: 'Default meta description.' }),
    defineField({ name: 'teamSize', title: 'Team size', type: 'string', group: 'brand', description: 'Number of specialists, for example 65.' }),
    defineField({ name: 'proofPoints', title: 'Proof points', type: 'array', group: 'proof', of: [defineArrayMember({ type: 'string' })], description: 'Legacy homepage credentials. The editorial homepage places proof beside the relevant story.' }),
    defineField({ name: 'stats', type: 'array', group: 'proof', of: [defineArrayMember({ type: 'stat' })], validation: (r) => r.max(4) }),
    defineField({
      name: 'workplace',
      title: 'Great Place To Work results',
      type: 'object',
      group: 'workplace',
      fields: [
        defineField({ name: 'source', title: 'Source link', type: 'url' }),
        defineField({ name: 'headline', type: 'object', fields: [
          defineField({ name: 'boom', title: 'BOOM! score', type: 'string', description: 'For example 96%.' }),
          defineField({ name: 'typical', title: 'Typical UK company', type: 'string', description: 'For example 54%.' }),
        ] }),
        defineField({ name: 'lists', title: 'Rankings', type: 'array', description: 'The second ranking is the one quoted on the home page.', of: [defineArrayMember({ type: 'object', fields: [
          defineField({ name: 'rank', type: 'string' }),
          defineField({ name: 'name', type: 'string' }),
        ], preview: { select: { title: 'rank', subtitle: 'name' } } })] }),
      ],
    }),
    defineField({
      name: 'glassdoor',
      title: 'Glassdoor quote',
      type: 'object',
      group: 'workplace',
      fields: [
        defineField({ name: 'quote', type: 'text', rows: 2 }),
        defineField({ name: 'attribution', type: 'string' }),
        defineField({ name: 'rating', type: 'string' }),
        defineField({ name: 'url', title: 'Link', type: 'url' }),
      ],
    }),
    defineField({
      name: 'teamMix',
      title: 'Team mix',
      type: 'object',
      group: 'workplace',
      fields: [
        defineField({ name: 'where', title: 'Where the team is based', type: 'text', rows: 2 }),
        defineField({ name: 'disciplines', type: 'array', of: [defineArrayMember({ type: 'object', fields: [
          defineField({ name: 'count', type: 'string' }),
          defineField({ name: 'label', type: 'string' }),
          defineField({ name: 'note', type: 'string' }),
        ], preview: { select: { title: 'label', subtitle: 'count' } } })] }),
        defineField({ name: 'backgrounds', title: 'Degree backgrounds', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
      ],
    }),
    defineField({ name: 'offices', type: 'array', group: 'contact', of: [defineArrayMember({ type: 'office' })] }),
    defineField({ name: 'enquiriesEmail', title: 'Enquiries email', type: 'string', group: 'contact', validation: (r) => r.email() }),
    defineField({ name: 'careersEmail', title: 'Careers email', type: 'string', group: 'contact', validation: (r) => r.email() }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn URL', type: 'url', group: 'contact' }),
    defineField({ name: 'companyNumber', title: 'Company number', type: 'string', group: 'contact' }),
    defineField({ name: 'vatNumber', title: 'VAT number', type: 'string', group: 'contact' }),
    defineField({ name: 'registeredOffice', title: 'Registered office', type: 'string', group: 'contact', description: 'As shown at Companies House.' }),
    defineField({
      name: 'danishEntity',
      title: 'Danish entity',
      type: 'object',
      group: 'contact',
      fields: [defineField({ name: 'name', type: 'string' }), defineField({ name: 'cvr', title: 'CVR number', type: 'string' })],
    }),
    defineField({ name: 'sustainabilityUrl', title: 'Sustainability report URL', type: 'url', group: 'contact' }),
    defineField({ name: 'legal', title: 'Legal links', type: 'array', group: 'contact', of: [defineArrayMember({ type: 'legalLink' })] }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
})

const sectionFields = Object.entries(pageSections).flatMap(([page, sections]) =>
  Object.keys(sections).map((id) => defineField({
    name: id,
    title: sectionLabels[id as keyof typeof sectionLabels],
    type: 'object',
    hidden: ({ document }) => document?._id?.replace(/^drafts\./, '') !== `page-${page}`,
    fields: [
      defineField({ name: 'title', title: 'Heading', type: 'string', validation: (rule) => rule.max(140) }),
      defineField({ name: 'intro', title: 'Copy', type: 'text', rows: 4, validation: (rule) => rule.max(600) }),
    ],
  })),
)

export const pageCopy = defineType({
  name: 'pageCopy',
  title: 'Page copy',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'sections', title: 'Page sections' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    editorialLists,
    defineField({ name: 'eyebrow', type: 'string', group: 'hero', description: 'Small label above the headline.' }),
    defineField({ name: 'title', title: 'Headline', type: 'string', group: 'hero', validation: (r) => r.required().max(90) }),
    defineField({ name: 'lede', title: 'Intro', type: 'text', rows: 4, group: 'hero', validation: (r) => r.max(420) }),
    defineField({ name: 'image', title: 'Hero photograph', type: 'editorialImage', group: 'hero' }),
    defineField({
      name: 'servicesCopy',
      title: 'Services detail',
      type: 'object',
      group: 'sections',
      hidden: ({ document }) => document?._id?.replace(/^drafts\./, '') !== 'page-services',
      fields: [
        defineField({
          name: 'disciplines', type: 'array',
          of: [defineArrayMember({ type: 'object', fields: [
            defineField({ name: 'id', title: 'Section URL ID', type: 'string', readOnly: true }),
            defineField({ name: 'name', type: 'string' }),
            defineField({ name: 'heading', type: 'string' }),
            defineField({ name: 'body', type: 'text' }),
            defineField({ name: 'questions', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
            defineField({ name: 'services', type: 'array', of: [defineArrayMember({ type: 'string' })] }),
          ], preview: { select: { title: 'name' } } })],
          options: { disableActions: ['add', 'remove', 'duplicate'] },
        }),
        ...(['capabilities', 'processSteps'] as const).map((name) => defineField({
          name, type: 'array',
          of: [defineArrayMember({ type: 'object', fields: [
            defineField({ name: 'title', type: 'string' }),
            defineField({ name: 'body', type: 'text' }),
          ] })],
        })),
      ],
    }),
    defineField({
      name: 'lineups',
      title: 'Example briefs',
      type: 'array',
      group: 'hero',
      hidden: ({ document }) => document?._id !== 'page-home' && document?._id !== 'drafts.page-home',
      validation: (rule) => rule.max(5),
      of: [defineArrayMember({
        name: 'briefLineup',
        title: 'Example brief',
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', validation: (rule) => rule.required().max(65) }),
          defineField({ name: 'approach', type: 'text', rows: 3, validation: (rule) => rule.required().max(300) }),
          defineField({ name: 'disciplines', type: 'array', of: [defineArrayMember({ type: 'string' })], validation: (rule) => rule.unique().max(4) }),
          defineField({ name: 'people', type: 'array', of: [defineArrayMember({ type: 'reference', to: [{ type: 'teamMember' }] })], validation: (rule) => rule.unique().max(3) }),
          defineField({ name: 'caseStudy', title: 'Related case study', type: 'reference', to: [{ type: 'caseStudy' }] }),
        ],
      })],
    }),
    defineField({
      name: 'sections',
      title: 'Section headings and introductions',
      description: 'Pages use their built-in copy when you leave these fields unset.',
      type: 'object',
      group: 'sections',
      hidden: ({ document }) => !Object.hasOwn(pageSections, document?._id?.replace(/^(drafts\.)?page-/, '') ?? ''),
      fields: sectionFields,
    }),
    defineField({ name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo', validation: (r) => r.max(65).warning('Search engines truncate long titles.') }),
    defineField({ name: 'seoDescription', title: 'SEO description', type: 'text', rows: 3, group: 'seo', validation: (r) => r.max(160).warning('Keep it under 160 characters.') }),
  ],
  preview: { select: { title: 'title', subtitle: 'eyebrow' } },
})

export const pressKit = defineType({
  name: 'pressKit',
  title: 'Press',
  type: 'document',
  groups: [
    { name: 'about', title: 'About', default: true },
    { name: 'contact', title: 'Media contact' },
    { name: 'news', title: 'Releases and coverage' },
  ],
  fields: [
    defineField({
      name: 'boilerplate',
      title: 'Boilerplate',
      type: 'text',
      rows: 5,
      group: 'about',
      description: 'The "About BOOM!" paragraph journalists can quote. Leave empty to use the site description and team size from Site settings.',
    }),
    defineField({
      name: 'spokespeople',
      title: 'Spokespeople',
      type: 'array',
      group: 'about',
      description: 'Team members journalists can interview. Their photo, role and bio come from the Team list.',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'teamMember' }] })],
      validation: (rule) => rule.unique().max(4),
    }),
    defineField({ name: 'contactName', title: 'Contact name', type: 'string', group: 'contact' }),
    defineField({ name: 'contactRole', title: 'Contact role', type: 'string', group: 'contact' }),
    defineField({
      name: 'contactEmail',
      title: 'Press email',
      type: 'string',
      group: 'contact',
      description: 'Leave empty to use the enquiries email from Site settings.',
      validation: (rule) => rule.email(),
    }),
    defineField({ name: 'contactPhone', title: 'Press phone', type: 'string', group: 'contact' }),
    defineField({
      name: 'releases',
      title: 'Press releases',
      type: 'array',
      group: 'news',
      description: 'Newest first. The section is hidden until there is at least one.',
      of: [defineArrayMember({
        name: 'pressRelease',
        type: 'object',
        fields: [
          defineField({ name: 'title', type: 'string', validation: (rule) => rule.required().max(120) }),
          defineField({ name: 'date', type: 'date', validation: (rule) => rule.required() }),
          defineField({ name: 'summary', type: 'text', rows: 3, validation: (rule) => rule.max(280) }),
          defineField({ name: 'file', title: 'Release (PDF)', type: 'file', options: { accept: 'application/pdf' } }),
          defineField({ name: 'url', title: 'Or a link to the release', type: 'url', validation: (rule) => rule.uri({ scheme: ['https'] }) }),
        ],
        preview: { select: { title: 'title', subtitle: 'date' } },
      })],
    }),
    defineField({
      name: 'coverage',
      title: 'Coverage',
      type: 'array',
      group: 'news',
      description: 'Articles and interviews about BOOM!. Newest first. Hidden until there is at least one.',
      of: [defineArrayMember({
        name: 'coverageItem',
        type: 'object',
        fields: [
          defineField({ name: 'outlet', title: 'Publication', type: 'string', validation: (rule) => rule.required() }),
          defineField({ name: 'headline', type: 'string', validation: (rule) => rule.required() }),
          defineField({ name: 'date', type: 'date', validation: (rule) => rule.required() }),
          defineField({ name: 'url', type: 'url', validation: (rule) => rule.required().uri({ scheme: ['https'] }) }),
        ],
        preview: { select: { title: 'headline', subtitle: 'outlet' } },
      })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Press' }) },
})
