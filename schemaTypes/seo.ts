// schemas/seo.ts

import {defineField} from 'sanity'
import {MdAutoGraph} from 'react-icons/md'

const seoType = {
  name: 'seoSettings',
  title: 'Référencement SEO',
  type: 'document',
  icon: MdAutoGraph,
  fields: [
    defineField({
      name: 'title',
      title: 'Meta Title',
      type: 'string',
      description:
        'Titre affiché dans les résultats de recherche Google',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 5,
      description:
        'Description sous le titre dans les résultats Google (160 caractères max). Résume l’activité et les services proposés, Doit contenir des mots-clés principaux',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'siteName',
      title: 'Nom du site',
      type: 'string',
      description:
        'Nom de la marque tel qu’il apparaîtra sur les réseaux sociaux',
    }),
    defineField({
      name: 'baseUrl',
      title: 'URL de base',
      type: 'url',
      description:
        'URL complète de ton site (ex: https://maevacescoresia.fr)',
    }),
    defineField({
      name: 'ogImage',
      title: 'Image Open Graph',
      type: 'image',
      description:
        'Image partagée lorsque la page est partagée sur les réseaux sociaux (1200x630 recommandé)',
      options: {hotspot: true},
    }),
    defineField({
      name: 'iphoneImage',
      title: 'Image iPhone (Apple Touch Icon)',
      type: 'image',
      description:
        'Icône utilisée sur iPhone/iPad quand le site est ajouté à l’écran d’accueil (180x180 recommandé)',
    }),
  ],
  preview: {
    select: {title: 'title'},
    prepare: ({title}: {title?: string}) => ({
      title: 'Configuration SEO',
      subtitle: title,
    }),
  },
}

export default seoType
