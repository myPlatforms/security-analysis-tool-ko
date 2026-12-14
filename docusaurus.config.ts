import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// ⚠️ 한글 번역본 (Korean translation).
// 원문(Original): https://github.com/databricks-industry-solutions/security-analysis-tool
// 원문 문서(Original docs): https://databricks-industry-solutions.github.io/security-analysis-tool/
// Databricks License (LICENSE 파일 참조)에 따라 번역·재배포되었으며, 원문에서 수정(번역)되었습니다.

const config: Config = {
  title: 'SAT (한글)',
  tagline: 'Security Analysis Tool(SAT)은 고객의 Databricks 계정 및 워크스페이스 보안 구성을 분석합니다. (공식 문서 기반으로 작성된 한국어 버전)',
  favicon: 'img/logo.svg',

  url: 'https://myplatforms.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/security-analysis-tool-ko/',
  trailingSlash: true,

  // GitHub pages deployment config.
  organizationName: 'myPlatforms', // GitHub org/user name.
  projectName: 'security-analysis-tool-ko', // repo name.
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',
  onDuplicateRoutes: 'throw',
  onBrokenAnchors: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  // html lang=ko + Docusaurus 기본 테마 UI를 한국어로 렌더링
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },

  plugins: [
    async (context, options) => {
      return {
        name: "docusaurus-plugin-tailwindcss",
        configurePostCss(postcssOptions) {
          postcssOptions.plugins = [
            require('tailwindcss'),
            require('autoprefixer'),
          ];
          return postcssOptions;
        },
      }
    },
    'docusaurus-plugin-image-zoom',
    'docusaurus-lunr-search'
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          // routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],


  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Security Analysis Tool (SAT) · 한글',
      logo: {
        alt: 'SAT Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'search',
          position: 'right',
        },
        {
          href: 'https://databricks-industry-solutions.github.io/security-analysis-tool/',
          label: '원문(EN)',
          position: 'right',
        },
        {
          href: 'https://github.com/databricks-industry-solutions/security-analysis-tool',
          position: 'right',

          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },

      ],
    },
    footer: {
      links: [
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Databricks, Inc. · 공식 문서 기반으로 작성된 한국어 버전 — <a href="https://github.com/databricks-industry-solutions/security-analysis-tool">원문 리포지토리</a> / <a href="https://databricks-industry-solutions.github.io/security-analysis-tool/">원문 문서</a>. Databricks License에 따라 번역·재배포됨. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
    },
    zoom: {
      selector: 'article img',
      background: {
        light: '#F8FAFC',
        dark: '#F8FAFC',
      },
    }
  } satisfies Preset.ThemeConfig,
};

export default config;
