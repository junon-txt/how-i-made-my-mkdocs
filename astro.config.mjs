// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://junon-txt.github.io',
  base: '/how-i-made-my-mkdocs',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'How I made my MkDocs',
      description:
        'A friendly, step-by-step guide to publishing your own free website with GitHub, Markdown and MkDocs. No coding experience needed.',
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/junon-txt/how-i-made-my-mkdocs' },
      ],
      customCss: ['./src/styles/custom.css'],
      lastUpdated: false,
      pagination: true,
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      components: {
        Footer: './src/components/overrides/Footer.astro',
      },
      sidebar: [
        { label: 'Start here', link: '/' },
        {
          label: '1. GitHub',
          items: [
            { label: 'What is GitHub?', slug: 'github/what-is-it' },
            { label: 'How we will use it', slug: 'github/how-we-use-it' },
            { label: 'Create your account', slug: 'github/register' },
            { label: 'Set up your project', slug: 'github/setup' },
          ],
        },
        {
          label: '2. Markdown',
          items: [
            { label: 'What is Markdown?', slug: 'markdown/what-is-it' },
            { label: 'Try it yourself', slug: 'markdown/playground' },
          ],
        },
        {
          label: '3. MkDocs',
          items: [
            { label: 'What is MkDocs?', slug: 'mkdocs/what-is-it' },
            { label: 'The settings file', slug: 'mkdocs/settings-file' },
          ],
        },
        {
          label: '4. Extra tools',
          badge: { text: 'optional', variant: 'note' },
          items: [
            { label: 'Do I need them?', slug: 'tools' },
            { label: 'Python', slug: 'tools/python' },
            { label: 'Poetry', slug: 'tools/poetry' },
          ],
        },
        { label: '5. A practical example', slug: 'example' },
        { label: '6. The template', slug: 'template' },
        { label: 'Glossary', slug: 'glossary' },
      ],
    }),
  ],
});
