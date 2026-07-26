// schemas/project.ts

import { defineField, defineType } from 'sanity'
import { BiBookmarkPlus } from 'react-icons/bi'

const projectType = defineType({
  name: 'projectPage',
  title: 'Projet - Item',
  type: 'document',
  icon: BiBookmarkPlus,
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
    select: {
      title: 'title',
      subtitle: 'subtitle',
    },
    prepare({ title, subtitle }) {
      return {
        title: title,
        subtitle: subtitle || 'Projet - Item',
      }
    },
  },
})

export default projectType
