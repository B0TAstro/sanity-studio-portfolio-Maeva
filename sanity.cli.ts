import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'g5v1usgl',
    dataset: 'production',
  },
  project: {
    basePath: process.env.SANITY_STUDIO_BASE_PATH,
  },
  deployment: {
    autoUpdates: true,
  },
})
