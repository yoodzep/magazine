import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'pqsszp19', // Find this at manage.sanity.io
    dataset: 'production'
  }
})