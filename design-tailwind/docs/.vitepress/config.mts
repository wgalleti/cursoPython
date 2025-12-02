import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Design Tailwind",
  description: "Templates para Sistema de Campeonato com Tailwind CSS",

  // Base URL para GitHub Pages (ajuste para seu repo)
  base: '/design-tailwind/',

  // Limpar URLs (sem .html)
  cleanUrls: true,

  // Idioma
  lang: 'pt-BR',

  // Head
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#8b5cf6' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:locale', content: 'pt_BR' }],
  ],

  // Tema
  themeConfig: {
    logo: '/logo.svg',

    // Navegacao principal
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guia', link: '/guia/introducao' },
      { text: 'Componentes', link: '/componentes/botoes' },
      { text: 'Exemplos', link: '/exemplos/classificacao' },
    ],

    // Sidebar
    sidebar: {
      '/guia/': [
        {
          text: 'Primeiros Passos',
          items: [
            { text: 'Introducao', link: '/guia/introducao' },
            { text: 'Instalacao', link: '/guia/instalacao' },
            { text: 'Cores Customizadas', link: '/guia/cores' },
          ]
        },
        {
          text: 'Integracao',
          items: [
            { text: 'Django Templates', link: '/guia/django' },
            { text: 'Responsividade', link: '/guia/responsividade' },
            { text: 'Producao', link: '/guia/producao' },
          ]
        }
      ],
      '/componentes/': [
        {
          text: 'Componentes',
          items: [
            { text: 'Botoes', link: '/componentes/botoes' },
            { text: 'Cards', link: '/componentes/cards' },
            { text: 'Tabelas', link: '/componentes/tabelas' },
            { text: 'Formularios', link: '/componentes/formularios' },
            { text: 'Navegacao', link: '/componentes/navegacao' },
          ]
        }
      ],
      '/exemplos/': [
        {
          text: 'Paginas de Exemplo',
          items: [
            { text: 'Classificacao', link: '/exemplos/classificacao' },
            { text: 'Lista de Times', link: '/exemplos/times' },
            { text: 'Partidas', link: '/exemplos/partidas' },
            { text: 'Detalhe do Time', link: '/exemplos/detalhe-time' },
          ]
        }
      ]
    },

    // Links sociais
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wgalleti/design-tailwind' }
    ],

    // Rodape
    footer: {
      message: 'Feito com VitePress para o Curso de Programacao',
      copyright: 'MIT License'
    },

    // Busca
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Buscar',
            buttonAriaLabel: 'Buscar'
          },
          modal: {
            noResultsText: 'Nenhum resultado para',
            resetButtonTitle: 'Limpar busca',
            footer: {
              selectText: 'selecionar',
              navigateText: 'navegar',
              closeText: 'fechar'
            }
          }
        }
      }
    },

    // Textos customizados
    outline: {
      label: 'Nesta pagina'
    },

    docFooter: {
      prev: 'Anterior',
      next: 'Proximo'
    },

    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Mudar para modo claro',
    darkModeSwitchTitle: 'Mudar para modo escuro',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',
  }
})
