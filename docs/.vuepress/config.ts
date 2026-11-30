import { defineUserConfig, PageHeader } from 'vuepress'
import { defaultTheme } from '@vuepress/theme-default'
import { viteBundler } from '@vuepress/bundler-vite'
import { getDirname, path } from '@vuepress/utils'

const __dirname = getDirname(import.meta.url)

import { registerComponentsPlugin } from "@vuepress/plugin-register-components"

function htmlDecode(input: string): string {
  return input.replace("&#39;", "'").replace("&amp;", "&").replace("&quot;", '"')
}

function fixPageHeader(header: PageHeader) {
  header.title = htmlDecode(header.title)
  header.children.forEach(child => fixPageHeader(child))
}

export default defineUserConfig({
  lang: 'en-GB',
  title: 'Road map',
  description: "Generate your team's road-maps from structured data.",

  head: [
    ['meta', { name: "description", content: "Road map is a tool which allows you to generate your team's road-maps from structured data." }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ["script", {
      async: "",
      src: "https://analytics.sierrasoftworks.com/tracker.js",
      "data-api": "https://analytics.sierrasoftworks.com",
      "data-auto-capture-exceptions": "true",
    }],
  ],

  extendsPage(page, app) {
    const fixedHeaders = page.headers || []
    fixedHeaders.forEach(header => fixPageHeader(header))

    page.headers = fixedHeaders;
  },

  // The theme helper imports a VuePress `@temp` module, which only resolves when
  // it is bundled into the SSR build rather than loaded from node_modules.
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ['@vuepress/theme-helper'] } } }),

  theme: defaultTheme({
    logo: {
      light: 'https://cdn.sierrasoftworks.com/logos/icon.png',
      dark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/SierraSoftworks/roadmap" },
    ],

    editLink: {
      pattern: "https://github.com/SierraSoftworks/roadmap/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },

    nav: [
      {
        text: "Getting Started",
        link: "/guide/README.md",
      },
      {
        text: "Tools",
        link: "/tools/README.md",
      },
      {
        text: "Report an Issue",
        link: "https://github.com/SierraSoftworks/roadmap/issues/new",
        target: "_blank"
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: "Getting Started",
          items: [
            { link: '/guide/README.md' },
          ]
        },
        {
          text: "Advanced",
          items: [
            { link: '/guide/advanced/schema.md' },
          ]
        }
      ],
      '/tools/': [
        {
          text: 'Tools',
          items: [
            { link: '/tools/README.md' },
          ]
        },
        {
          text: 'Visualizations',
          items: [
            { link: '/tools/visualizations/graphviz/README.md' },
          ]
        },
        {
          text: 'Documentation',
          items: [
            { link: '/tools/documentation/docfx/README.md' },
            { link: '/tools/documentation/html/README.md' },
            { link: '/tools/documentation/markdown/README.md' },
            { link: '/tools/documentation/web-viewer/README.md' },
            { link: '/tools/documentation/mkdocs/README.md' },
          ]
        }
      ]
    }
  }),

  plugins: [
    registerComponentsPlugin({
      componentsDir: path.resolve(__dirname, './components'),
    })
  ]
})
