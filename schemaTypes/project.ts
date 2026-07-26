// schemas/project.ts

import {defineField, defineType} from 'sanity'
import {BiBriefcase} from 'react-icons/bi'

const projectType = defineType({
  name: 'projectPage',
  title: 'Projet - Page',
  type: 'document',
  icon: BiBriefcase,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      initialValue: 'Project',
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
    prepare: () => ({title: 'Project'}),
  },
})

export default projectType
