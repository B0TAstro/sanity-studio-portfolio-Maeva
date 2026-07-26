// schemas/seo.ts

import {defineField} from 'sanity'
import {MdAutoGraph} from 'react-icons/md'

const seoType = {
  name: 'seoSettings',
  title: 'Référencement SEO - Configuration',
  type: 'document',
  icon: MdAutoGraph,
  fields: [
    defineField({
      name: 'title',
      title: 'Meta Title',
      type: 'string',
      description:
        'Titre affiché dans les résultats de recherche Google. Doit contenir la marque et les mots-clés principaux.',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 5,
      description:
        'Description sous le titre dans les résultats Google (160 caractères max). Résume l’activité.',
      validation: (Rule) => Rule.required().max(160),
    }),
    defineField({
      name: 'siteName',
      title: 'Nom du site',
      type: 'string',
      description:
        'Nom de la marque tel qu’il apparaîtra sur les réseaux sociaux et dans les balises OpenGraph.',
    }),
    defineField({
      name: 'baseUrl',
      title: 'URL de base',
      type: 'url',
      description:
        'URL complète de ton site (ex: https://maevacescoresia.fr). Utilisée pour les balises canoniques et OpenGraph.',
    }),
    defineField({
      name: 'ogImage',
      title: 'Image Open Graph',
      type: 'image',
      description:
        'Image partagée lorsque la page est partagée sur les réseaux sociaux (1200x630 recommandé).',
      options: {hotspot: true},
    }),
  ],
}

export default seoType
