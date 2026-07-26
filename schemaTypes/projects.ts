// schemas/projects.ts

import {defineArrayMember, defineField, defineType} from 'sanity'
import {BiCollection} from 'react-icons/bi'

const projectsType = defineType({
  name: 'projectsPage',
  title: 'Projets - Page',
  type: 'document',
  icon: BiCollection,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      initialValue: 'Projets',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Sous-titre',
      type: 'string',
    }),
    defineField({
      name: 'paragraph',
      title: 'Paragraphe',
      type: 'text',
      rows: 5,
    }),
    defineField({
      name: 'projectListMode',
      title: 'Mode de liste des projets',
      type: 'string',
      initialValue: 'year',
      options: {
        layout: 'radio',
        list: [
          {title: 'Lister par année', value: 'year'},
          {title: 'Liste personnalisée', value: 'custom'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'customProjects',
      title: 'Ordre personnalisé des projets',
      type: 'array',
      description: 'Le premier élément sera affiché en premier, le dernier en dernier.',
      hidden: ({parent}) => parent?.projectListMode !== 'custom',
      of: [defineArrayMember({type: 'reference', to: [{type: 'projectPage'}]})],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'reference',
      to: [{type: 'seoSettings'}],
    }),
    defineField({
      name: 'contactForm',
      title: 'Formulaire de contact',
      type: 'reference',
      to: [{type: 'contactFormSettings'}],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Page Projets'}),
  },
})

export default projectsType
