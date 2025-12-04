// docusaurus.config.js
const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'AI & Machine Learning: A Practical Guide for Developers',
  tagline: 'Master AI, ML, and LLMs with real, reproducible code examples',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://fatimaRiaz531.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/Humanoid-robotic-book/',

  // GitHub pages deployment config.
  organizationName: 'fatimaRiaz531', // Usually your GitHub org/user name.
  projectName: 'Humanoid-robotic-book', // Usually your repo name.

  onBrokenLinks: 'warn',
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
            'https://github.com/fatimaRiaz531/Humanoid-robotic-book/tree/master',
        },
        blog: {
          showReadingTime: true,
          editUrl:
            'https://github.com/fatimaRiaz531/Humanoid-robotic-book/tree/master',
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
            href: 'https://github.com/fatimaRiaz531/Humanoid-robotic-book',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: 'Get Started',
                to: '/docs/intro',
              },
              {
                label: 'All Chapters',
                to: '/docs/chapter-01-intro-ai',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'GitHub Discussions',
                href: 'https://github.com/fatimaRiaz531/Humanoid-robotic-book/discussions',
              },
              {
                label: 'GitHub Issues',
                href: 'https://github.com/fatimaRiaz531/Humanoid-robotic-book/issues',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                label: 'GitHub Repository',
                href: 'https://github.com/fatimaRiaz531/Humanoid-robotic-book',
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
        additionalLanguages: ['python', 'javascript', 'bash', 'json', 'yaml'],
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
