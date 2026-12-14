import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '8zkl54o8',
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  // Adresse de l'admin une fois publié : https://della-stazione.sanity.studio
  studioHost: 'della-stazione',
  deployment: {appId: 'uy0eh5awlywwol6lvr2pp91b', autoUpdates: true},
})
