// schemas/projects.ts

import {defineArrayMember, defineField, defineType} from 'sanity'
import {BiArchive} from 'react-icons/bi'

const projectsType = defineType({
  name: 'projectsPage',
  title: 'Projets - List',
  type: 'document',
  icon: BiArchive,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre',
      type: 'string',
      initialValue: 'Projets',
      validation: (rule) => rule.required(),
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
      description: 'Le premier élément sera affiché en premier, le dernier en dernier',
      hidden: ({parent}) => parent?.projectListMode !== 'custom',
      of: [defineArrayMember({type: 'reference', to: [{type: 'projectPage'}]})],
    }),
  ],
  preview: {
    select: {
      projectListMode: 'projectListMode',
    },
    prepare(selection: {projectListMode?: 'year' | 'custom'}) {
      const {projectListMode} = selection
      const modeLabel = projectListMode === 'custom' ? 'Liste personnalisée' : 'Lister par année'

      return {
        title: 'Projets - List',
        subtitle: `Mode: ${modeLabel}`,
      }
    }
  },
})

export default projectsType
