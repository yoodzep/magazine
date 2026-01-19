import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'general', title: 'General' },
    { name: 'breaking', title: 'Breaking News' },
    { name: 'social', title: 'Social Media' },
    { name: 'newsletter', title: 'Newsletter' },
    { name: 'footer', title: 'Footer' },
  ],
  fields: [
    // General
    defineField({
      name: 'siteName',
      title: 'Site Name',
      type: 'string',
      group: 'general',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
      group: 'general',
      description: 'A short tagline for the site',
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      group: 'general',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'favicon',
      title: 'Favicon',
      type: 'image',
      group: 'general',
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      group: 'general',
      rows: 3,
      description: 'Used for SEO meta description',
    }),

    // Breaking News
    defineField({
      name: 'breakingNews',
      title: 'Breaking News Banner',
      type: 'object',
      group: 'breaking',
      fields: [
        {
          name: 'enabled',
          title: 'Show Banner',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'text',
          title: 'Banner Text',
          type: 'string',
          description: 'Keep it short and impactful',
        },
        {
          name: 'link',
          title: 'Link to Article',
          type: 'reference',
          to: [{ type: 'article' }],
        },
      ],
    }),

    // Social Links
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      group: 'social',
      fields: [
        {
          name: 'facebook',
          title: 'Facebook',
          type: 'url',
        },
        {
          name: 'twitter',
          title: 'Twitter/X',
          type: 'url',
        },
        {
          name: 'instagram',
          title: 'Instagram',
          type: 'url',
        },
        {
          name: 'youtube',
          title: 'YouTube',
          type: 'url',
        },
        {
          name: 'linkedin',
          title: 'LinkedIn',
          type: 'url',
        },
        {
          name: 'tiktok',
          title: 'TikTok',
          type: 'url',
        },
      ],
    }),

    // Newsletter
    defineField({
      name: 'newsletter',
      title: 'Newsletter Settings',
      type: 'object',
      group: 'newsletter',
      fields: [
        {
          name: 'heading',
          title: 'Heading',
          type: 'string',
          initialValue: 'Stay informed',
        },
        {
          name: 'description',
          title: 'Description',
          type: 'text',
          rows: 2,
          initialValue: 'Get the latest stories and insights delivered straight to your inbox.',
        },
        {
          name: 'provider',
          title: 'Email Provider',
          type: 'string',
          description: 'e.g., Mailchimp, ConvertKit, Buttondown',
        },
        {
          name: 'formAction',
          title: 'Form Action URL',
          type: 'url',
          description: 'The URL your newsletter signup form should submit to',
        },
      ],
    }),

    // Footer
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      group: 'footer',
      fields: [
        {
          name: 'aboutText',
          title: 'About Text',
          type: 'text',
          rows: 3,
          description: 'Short description shown in footer',
        },
        {
          name: 'copyright',
          title: 'Copyright Text',
          type: 'string',
          description: 'e.g., "© 2024 News Magazine. All rights reserved."',
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'siteName',
    },
    prepare({ title }) {
      return {
        title: title || 'Site Settings',
        subtitle: 'Global site configuration',
      }
    },
  },
})
