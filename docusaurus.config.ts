import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'
import type { Options as RedirectsOptions } from '@docusaurus/plugin-client-redirects'
import recentRecipesPlugin from './src/plugins/recent-recipes'
import redirects from './src/redirects'

const config: Config = {
  title: 'Recipes',
  tagline: '',
  url: 'https://artflag.github.io',
  baseUrl: '/recipes/',
  onBrokenLinks: 'throw',
  favicon: '/favicon-32x32.png',
  organizationName: 'artflag',
  projectName: 'recipes',
  trailingSlash: false,
  themeConfig: {
    navbar: {
      title: 'Recipes',
      logo: {
        alt: 'Logo',
        src: 'img/ui/logo.png',
      },
      items: [
        {
          label: 'Baking',
          position: 'left',
          to: '/baking',
        },
        {
          label: 'Sweet',
          position: 'left',
          to: '/sweet',
        },
        {
          label: 'Savoury',
          position: 'left',
          to: '/savoury',
        },
        {
          label: 'Drinks',
          position: 'left',
          to: '/drinks',
        },
        {
          label: 'Guides',
          position: 'left',
          to: '/guides',
        },
        {
          label: 'Tags',
          position: 'left',
          to: '/tags',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Guides',
          items: [
            {
              label: 'Oven stuff',
              to: '/guides/oven',
            },
            {
              label: 'Temperatures',
              to: '/guides/temperatures',
            },
            {
              label: 'Meats',
              to: '/guides/meats',
            },
            {
              label: 'Beef cuts',
              to: '/guides/beef-cuts',
            },
            {
              label: 'Grill',
              to: '/guides/grill',
            },
            {
              label: 'Household',
              to: '/guides/household',
            },
            {
              label: 'Notes',
              to: '/guides/notes',
            },
          ],
        },
        {
          title: 'Browse',
          items: [
            {
              label: 'Baking',
              to: '/baking',
            },
            {
              label: 'Sweet',
              to: '/sweet',
            },
            {
              label: 'Savoury',
              to: '/savoury',
            },
            {
              label: 'Drinks',
              to: '/drinks',
            },
            {
              label: 'Sauces compendium',
              to: '/savoury/basics/sauces',
            },
            {
              label: 'All tags',
              to: '/tags',
            },
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/artflag/recipes',
            },
          ],
        },
      ],
      copyright: `Built with Docusaurus`,
    },
  } satisfies Preset.ThemeConfig,
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.ts'),
          editUrl: 'https://github.com/artflag/recipes/edit/main/',
          routeBasePath: '',
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/local-search.css'],
        },
      } satisfies Preset.Options,
    ],
  ],
  stylesheets: [
    {
      href: '/recipes/apple-touch-icon.png',
      rel: 'apple-touch-icon',
      sizes: '180x180',
    },
    {
      href: '/recipes/favicon-32x32.png',
      rel: 'icon',
      sizes: '32x32',
    },
    {
      href: '/recipes/favicon-16x16.png',
      rel: 'icon',
      sizes: '16x16',
    },
    {
      href: '/recipes/site.webmanifest',
      rel: 'manifest',
    },
    {
      href: '/recipes/safari-pinned-tab.svg',
      rel: 'mask-icon',
      color: '#5bbad5',
    },
  ],
  plugins: [
    recentRecipesPlugin,
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects,
      } satisfies RedirectsOptions,
    ],
    [
      '@cmfcmf/docusaurus-search-local',
      {
        // see https://github.com/cmfcmf/docusaurus-search-local?tab=readme-ov-file#usage
        indexDocs: true,
        indexDocSidebarParentCategories: 0,
        includeParentCategoriesInPageTitle: false,
        indexBlog: false,
        indexPages: false,
        language: 'en',
        maxSearchResults: 10,
        lunr: {
          tokenizerSeparator: /[\s\-]+/,
          titleBoost: 5,
          contentBoost: 1,
          tagsBoost: 3,
        },
      },
    ],
  ],
  markdown: {
    format: 'mdx',
    // https://docusaurus.io/docs/migration/v3#using-the-mdx-extension
    mdx1Compat: {
      comments: false,
      admonitions: false,
      headingIds: false,
    },
  },
}

export default config
