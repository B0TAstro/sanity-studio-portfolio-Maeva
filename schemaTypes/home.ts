// schemas/home.ts

import {defineArrayMember, defineField, defineType} from 'sanity'
import {BiHome} from 'react-icons/bi'

const homeType = defineType({
  name: 'homePage',
  title: 'Accueil - Page',
  type: 'document',
  icon: BiHome,
  fields: [
    defineField({
      name: 'title',
      title: 'Titre interne',
      type: 'string',
      initialValue: 'Accueil',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroTitle',
      title: 'Titre principal',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Sous-titre',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'heroImage',
      title: 'Image principale',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Texte alternatif',
          type: 'string',
          validation: (rule) => rule.required().warning('Important pour accessibilite et SEO.'),
        }),
      ],
    }),
    defineField({
      name: 'aboutTitle',
      title: 'Titre de la section a propos',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aboutText',
      title: 'Texte a propos',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'selectedProjects',
      title: 'Projets affiches',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'projectPage'}]})],
    }),
    defineField({
      name: 'contactTitle',
      title: 'Titre de contact',
      type: 'string',
      initialValue: 'Travaillons ensemble',
    }),
    defineField({
      name: 'contactEmail',
      title: 'Email de contact',
      type: 'string',
      validation: (rule) => rule.email().warning('Utilise un email valide.'),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Liens sociaux',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Libelle',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {title: 'label', subtitle: 'url'},
          },
        }),
      ],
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
    prepare: () => ({title: 'Accueil'}),
  },
})

export default homeType
