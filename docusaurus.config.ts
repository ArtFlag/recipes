import type { Config } from '@docusaurus/types'
import type * as Preset from '@docusaurus/preset-classic'
import recentRecipesPlugin from './src/plugins/recent-recipes'

const config: Config = {
  title: 'Recipes',
  tagline: '',
  url: 'https://artflag.github.io',
  baseUrl: 'recipes/',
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
        src: 'img/logo.png',
      },
      items: [
        {
          label: 'Bread',
          position: 'left',
          to: '/pastry',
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
          label: 'Cocktails',
          position: 'left',
          to: '/cocktails',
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
          title: 'General',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/artflag/recipes',
            },
            {
              label: 'Oven stuff',
              href: '/recipes/oven',
            },
            {
              label: 'Temperatures',
              href: '/recipes/temperatures',
            },
            {
              label: 'Notes',
              href: '/recipes/notes',
            },
            {
              label: 'Household',
              href: '/recipes/household',
            },
            {
              label: 'Sauces',
              href: '/recipes/sauces',
            },
            {
              label: 'Grill',
              href: '/recipes/grill',
            },
            {
              label: 'Meats',
              href: '/recipes/meats',
            },
            {
              label: 'Beef cuts',
              href: '/recipes/beef-cuts',
            },
          ],
        },
        {
          title: 'Sweet',
          items: [
            {
              label: 'Pâtes',
              href: '/recipes/category/p%C3%A2tes',
            },
            {
              label: 'Biscuits',
              href: '/recipes/category/biscuits',
            },
            {
              label: 'Tartes',
              href: '/recipes/category/tartes',
            },
            {
              label: 'Gâteaux',
              href: '/recipes/category/g%C3%A2teaux',
            },
            {
              label: 'Autres',
              href: '/recipes/category/autres',
            },
          ],
        },
        {
          title: 'Savoury',
          items: [
            {
              label: 'Stocks',
              href: '/recipes/category/stocks',
            },
            {
              label: 'Indian',
              href: '/recipes/category/indian',
            },
            {
              label: 'Soups',
              href: '/recipes/category/soups',
            },
            {
              label: 'Autres',
              href: '/recipes/category/other',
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
          editUrl: 'https://github.com/artflag/recipes/edit/master/',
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
