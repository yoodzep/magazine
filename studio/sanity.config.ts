import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { codeInput } from '@sanity/code-input'
import { colorInput } from '@sanity/color-input'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'news-magazine',
  title: 'News Magazine CMS',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'pqsszp19',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Articles
            S.listItem()
              .title('Articles')
              .schemaType('article')
              .child(
                S.documentTypeList('article')
                  .title('Articles')
                  .defaultOrdering([{ field: 'publishedAt', direction: 'desc' }])
              ),
            
            // Authors
            S.listItem()
              .title('Authors')
              .schemaType('author')
              .child(S.documentTypeList('author').title('Authors')),
            
            S.divider(),
            
            // Categories
            S.listItem()
              .title('Categories')
              .schemaType('category')
              .child(
                S.documentTypeList('category')
                  .title('Categories')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }])
              ),
            
            // Tags
            S.listItem()
              .title('Tags')
              .schemaType('tag')
              .child(S.documentTypeList('tag').title('Tags')),
            
            S.divider(),
            
            // Site Settings (singleton)
            S.listItem()
              .title('Site Settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
              ),
          ]),
    }),
    visionTool(),
    codeInput(),
    colorInput(),
  ],

  schema: {
    types: schemaTypes,
  },
})
