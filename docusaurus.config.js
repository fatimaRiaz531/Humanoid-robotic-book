// docusaurus.config.js
const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AI & Machine Learning: A Practical Guide for Developers',
  tagline: 'Master AI, ML, and LLMs with real, reproducible code examples',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://github.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/Humaniod-Robotics-Book/',

  // GitHub pages deployment config.
  organizationName: 'fatimaRiaz531', // Usually your GitHub org/user name.
  projectName: 'Humaniod-Robotics-Book', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is in Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebar.js'),
          editUrl:
            'https://github.com/fatimaRiaz531/Humaniod-Robotics-Book/tree/main',
          remarkPlugins: [require('remark-math')],
          rehypePlugins: [require('rehype-katex')],
        },
        blog: {
          showReadingTime: true,
          editUrl:
            'https://github.com/fatimaRiaz531/Humaniod-Robotics-Book/tree/main',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/ai-ml-book.png',
      navbar: {
        title: 'AI/ML Book',
        logo: {
          alt: 'AI/ML Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Learn',
          },
          {
            href: 'https://github.com/YOUR_GITHUB_USERNAME/Humaniod-Robotics-Book',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Content',
            items: [
              {
                label: 'Chapters',
                to: '/docs/intro',
              },
              {
                label: 'Code Examples',
                to: '/docs/intro#code-examples',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'OpenAI',
                href: 'https://openai.com',
              },
              {
                label: 'Hugging Face',
                href: 'https://huggingface.co',
              },
              {
                label: 'PyTorch',
                href: 'https://pytorch.org',
              },
              {
                label: 'TensorFlow',
                href: 'https://tensorflow.org',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub Repository',
                href: 'https://github.com/YOUR_GITHUB_USERNAME/Humaniod-Robotics-Book',
              },
              {
                label: 'License (MIT)',
                href: 'https://opensource.org/licenses/MIT',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} AI/ML Technical Book. Built with Docusaurus. Licensed under MIT.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: [
          'python',
          'javascript',
          'bash',
          'json',
          'yaml',
          'dockerfile',
        ],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
    }),

  plugins: [],
};

module.exports = config;
