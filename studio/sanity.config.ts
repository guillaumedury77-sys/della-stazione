import {frFRLocale} from '@sanity/locale-fr-fr'
import {buildLegacyTheme, defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes, SINGLETONS} from './schemas'
import {structure} from './structure'
import {Accueil} from './tools/Accueil'
import {AccueilIcon} from './tools/icones'

const singletons = new Set<string>(SINGLETONS)

/** Couleurs de la Stazione : bleu ardoise et orange. */
const theme = buildLegacyTheme({
  '--black': '#1d2a33',
  '--white': '#ffffff',
  '--brand-primary': '#2F4352',
  '--default-button-primary-color': '#2F4352',
  '--focus-color': '#F4A43A',
  '--main-navigation-color': '#2F4352',
  '--main-navigation-color--inverted': '#ffffff',
  '--state-success-color': '#2f8a4c',
})

export default defineConfig({
  name: 'della-stazione',
  title: 'Della Stazione, admin',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'a-remplacer',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  theme,

  plugins: [
    frFRLocale(),
    structureTool({name: 'modifier', title: 'Modifier', structure}),
  ],

  // L'accueil passe en premier : c'est l'écran qui s'ouvre à la connexion.
  tools: (prev) => [{name: 'accueil', title: 'Accueil', icon: AccueilIcon, component: Accueil}, ...prev],

  // Fonctions avancées inutiles ici : on les masque pour garder un écran simple.
  releases: {enabled: false},
  scheduledPublishing: {enabled: false},
  scheduledDrafts: {enabled: false},
  tasks: {enabled: false},

  schema: {
    types: schemaTypes,
    // Les documents uniques (horaires, infos…) ne peuvent pas être créés en double.
    templates: (prev) => prev.filter((t) => !singletons.has(t.schemaType)),
  },

  document: {
    // Pas de « Dupliquer » ni « Supprimer » sur les documents uniques.
    actions: (prev, {schemaType}) =>
      singletons.has(schemaType)
        ? prev.filter(({action}) => action === 'publish' || action === 'discardChanges' || action === 'restore')
        : prev,
    newDocumentOptions: (prev) => prev.filter((item) => !singletons.has(item.templateId)),
  },
})
