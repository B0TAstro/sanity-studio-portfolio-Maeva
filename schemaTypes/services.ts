// schemas/services.ts

import {defineField, defineType} from 'sanity'
import {BiBriefcaseAlt2} from 'react-icons/bi'

const servicesType = defineType({
  name: 'servicesPage',
  title: 'Services - Page',
  type: 'document',
  icon: BiBriefcaseAlt2,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      initialValue: 'Services',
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
  ],
  preview: {
    prepare: () => ({title: 'Services'}),
  },
})

export default servicesType
