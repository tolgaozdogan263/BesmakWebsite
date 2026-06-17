// @ts-check
// Not: Bu dosya CommonJS modül yapısındadır.

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Kullanım Kılavuzu',
  tagline: 'Ürünümüzü Keşfedin ve Öğrenin',
  favicon: 'img/favicon.ico',

  // Sitenizin canlıya çıkacağı URL adresini buraya yazmalısınız.
  url: 'https://kullanici-kilavuzu.example.com',
  baseUrl: '/',

  organizationName: 'firma-adiniz', 
  projectName: 'dokuman-site', 

  // --- KIRIK LİNK HATASINI ENGELLEME ---
  // Build sırasında hata verip çökmemesi için 'throw' olan değeri 'warn' yapıyoruz.
  onBrokenLinks: 'warn',
  markdown: {
    format: 'detect',
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // --- ÇOKLU DİL (i18n) AYARLARI ---
  i18n: {
    defaultLocale: 'tr', 
    locales: ['tr', 'en'], 
    localeConfigs: {
      tr: { label: 'Türkçe', direction: 'ltr' },
      en: { label: 'English', direction: 'ltr' },
    },
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/', // Dokümantasyon ana sayfa yapıldı
          editUrl: undefined, 
        },
        blog: false, 
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  // --- OFFLINE VE PWA (ÇEVRİMDIŞI KULLANIM) EKLENTİSİ ---
  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {
        debug: false,
        offlineModeActivationStrategies: [
          'always',
          'mobile',
          'standalone',
        ],
        pwaHead: [
          {
            tagName: 'link',
            rel: 'icon',
            href: '/img/logo.svg',
          },
          {
            tagName: 'link',
            rel: 'manifest',
            href: '/manifest.json', // Offline çalışma kurallarını belirten dosya
          },
          {
            tagName: 'meta',
            name: 'theme-color',
            color: '#25c2a0',
          },
        ],
      },
    ],
  ],

  themeConfig: {
    docs: {
      sidebar: {
      hideable: true,          // Sol menünün altına açıp kapatma butonu (ok işareti) ekler
      autoCollapseCategories: true, // Bir kategori açılınca diğerlerini otomatik kapatır
      },
    },
    navbar: {
  title: 'BESMAK Destek',
  logo: {
    alt: 'BESMAK Logo',
    src: 'img/besmak_logo.png',
  },
  items: [
    {
      to: '/kilavuzlar',
      label: 'Kılavuzlar', // Sadece düz metin bırakıyoruz
      position: 'left',
    },
    {
      type: 'localeDropdown',
      position: 'right',
    },
  ],
},
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Dokümantasyon',
          items: [
            {
              label: 'Hızlı Başlangıç',
              to: '/',
            },
          ],
        },
        {
          title: 'Şirket',
          items: [
            {
              label: 'Besmak Ana Web Sayfası',
              href: 'https://besmaklab.com/tr/anasayfa/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} BesmakLab, AŞ.`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
    },
  },
};

module.exports = config;