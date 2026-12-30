// @ts-check

const SITE = 'https://jointdevelopment.org';
const REPO = 'https://github.com/seanmcilroy29/JDF-membership-agreement';
// The JDF logo is loaded from jointdevelopment.org so it stays in step with the website.
// To self-host instead, save the SVG to static/img/ and change this to 'img/<file>'.
const JDF_LOGO = 'https://jointdevelopment.org/wp-content/uploads/sites/37/2019/10/jdf-horizontal-color.svg';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'JDF Membership Agreement: Staff Guide',
  tagline: 'What the Joint Development Foundation Membership Agreement Package requires, section by section',
  favicon: 'img/favicon.svg',

  // GitHub Pages (placeholder repo): https://seanmcilroy29.github.io/JDF-membership-agreement/
  // When the guide moves to the JDF organisation, change url, baseUrl, organizationName and projectName.
  url: 'https://seanmcilroy29.github.io',
  baseUrl: '/JDF-membership-agreement/',
  organizationName: 'seanmcilroy29',
  projectName: 'JDF-membership-agreement',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Links the first mention of each defined term to the page that explains it.
          // Runs before Docusaurus resolves .md links, so broken targets fail the build.
          beforeDefaultRemarkPlugins: [require('./plugins/remark-crosslink')],
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: `${REPO}/edit/main/`,
        },
        blog: false,
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/docs',
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 10,
        searchBarShortcutHint: true,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
      docs: { sidebar: { autoCollapseCategories: true } },
      navbar: {
        title: 'JDF Membership Agreement',
        logo: { alt: 'JDF Membership Agreement guide home', src: 'img/favicon.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'guide', position: 'left', label: 'Guide' },
          { to: '/docs/golden-rules', label: 'Before signing', position: 'left' },
          { to: '/docs/reference/request-checker', label: 'Request checker', position: 'left' },
          { to: '/docs/reference/faq', label: 'FAQ', position: 'left' },
          { to: '/docs/reference/glossary', label: 'Glossary', position: 'left' },
          { href: SITE, label: 'jointdevelopment.org', position: 'right' },
          { href: REPO, position: 'right', className: 'header-github-link', 'aria-label': 'GitHub repository' },
        ],
      },
      footer: {
        style: 'dark',
        logo: { alt: 'Joint Development Foundation', src: JDF_LOGO, href: SITE, width: 200, className: 'footer-jdf-logo' },
        links: [
          {
            title: 'Guide',
            items: [
              { label: 'Start here', to: '/docs/getting-started' },
              { label: 'Before anything is signed', to: '/docs/golden-rules' },
              { label: 'Joining and signing', to: '/docs/joining/document-package' },
              { label: 'Intellectual property', to: '/docs/ip/overview' },
              { label: 'Licences, policies and training', to: '/docs/ip/licences-and-resources' },
            ],
          },
          {
            title: 'Reference',
            items: [
              { label: 'Request checker', to: '/docs/reference/request-checker' },
              { label: 'FAQ', to: '/docs/reference/faq' },
              { label: 'Lessons from real cases', to: '/docs/reference/cases' },
              { label: 'Standard replies', to: '/docs/emails' },
              { label: 'Open questions', to: '/docs/reference/open-questions' },
            ],
          },
          {
            title: 'Joint Development Foundation',
            items: [
              { label: 'jointdevelopment.org', href: SITE },
              { label: 'JDF policies', href: `${SITE}/policies/` },
              { label: 'Start a project', href: `${SITE}/get-started/` },
              { label: 'JDF FAQ', href: `${SITE}/faq/` },
              { label: 'GitHub repository', href: REPO },
            ],
          },
        ],
        copyright: 'Joint Development Foundation Projects, LLC. Draft staff guidance, not legal advice. The executed agreement governs.',
      },
      prism: {},
    }),
};

module.exports = config;
