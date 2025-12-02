import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Curso de Programacao",
  description: "Aprenda a programar construindo um sistema de campeonato de futebol",

  // Base URL para GitHub Pages
  base: '/cursoPython/',

  // Limpar URLs
  cleanUrls: true,

  // Ignorar links mortos (os MDs originais tem links relativos diferentes)
  ignoreDeadLinks: true,

  // Idioma
  lang: 'pt-BR',

  // Head
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#8b5cf6' }],
    ['meta', { name: 'og:type', content: 'website' }],
    ['meta', { name: 'og:locale', content: 'pt_BR' }],
    ['meta', { name: 'og:title', content: 'Curso de Programacao em Python' }],
    ['meta', { name: 'og:description', content: 'Aprenda Python e Django construindo um sistema real' }],
  ],

  // Tema
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Curso de Programacao',

    // Navegacao principal
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Comecar', link: '/comecando' },
      {
        text: 'Modulos',
        items: [
          {
            text: 'Fase 1: Descobrindo', items: [
              { text: '0. Introducao', link: '/modulos/00-introducao' },
              { text: '1. Logica e Algoritmos', link: '/modulos/01-logica-e-algoritmos' },
            ]
          },
          {
            text: 'Fase 2: Fundamentos', items: [
              { text: '2. Variaveis e Tipos', link: '/modulos/02-variaveis-e-tipos' },
              { text: '3. Operadores', link: '/modulos/03-operadores-e-expressoes' },
              { text: '4. Condicionais', link: '/modulos/04-estruturas-condicionais' },
              { text: '5. Repeticao', link: '/modulos/05-estruturas-de-repeticao' },
            ]
          },
          {
            text: 'Fase 3: Organizando Dados', items: [
              { text: '6. Listas e Tuplas', link: '/modulos/06-listas-e-tuplas' },
              { text: '7. Dicionarios', link: '/modulos/07-dicionarios-e-conjuntos' },
              { text: '8. Funcoes', link: '/modulos/08-funcoes' },
            ]
          },
          {
            text: 'Fase 4: Evolucao', items: [
              { text: '9. Orientacao a Objetos', link: '/modulos/09-orientacao-a-objetos' },
              { text: '10. Arquivos e Excecoes', link: '/modulos/10-arquivos-e-excecoes' },
            ]
          },
          {
            text: 'Fase 5: Web', items: [
              { text: '11. Introducao Web', link: '/modulos/11-introducao-web' },
              { text: '12. HTML e CSS', link: '/modulos/12-html-css-basico' },
              { text: '13. Django Setup', link: '/modulos/13-django-setup' },
            ]
          },
        ]
      },
      { text: 'Projeto Final', link: '/projeto/' },
      { text: 'Exemplo', link: '/exemplo-estatico/index.html' },
    ],

    // Sidebar
    sidebar: {
      '/modulos/': [
        {
          text: 'Fase 1: Descobrindo a Programacao',
          collapsed: false,
          items: [
            { text: '0. Introducao', link: '/modulos/00-introducao' },
            { text: '1. Logica e Algoritmos', link: '/modulos/01-logica-e-algoritmos' },
          ]
        },
        {
          text: 'Fase 2: Fundamentos do Python',
          collapsed: false,
          items: [
            { text: '2. Variaveis e Tipos', link: '/modulos/02-variaveis-e-tipos' },
            { text: '3. Operadores e Expressoes', link: '/modulos/03-operadores-e-expressoes' },
            { text: '4. Estruturas Condicionais', link: '/modulos/04-estruturas-condicionais' },
            { text: '5. Estruturas de Repeticao', link: '/modulos/05-estruturas-de-repeticao' },
          ]
        },
        {
          text: 'Fase 3: Organizando Dados',
          collapsed: false,
          items: [
            { text: '6. Listas e Tuplas', link: '/modulos/06-listas-e-tuplas' },
            { text: '7. Dicionarios e Conjuntos', link: '/modulos/07-dicionarios-e-conjuntos' },
            { text: '8. Funcoes', link: '/modulos/08-funcoes' },
          ]
        },
        {
          text: 'Fase 4: Evolucao do Sistema',
          collapsed: false,
          items: [
            { text: '9. Orientacao a Objetos', link: '/modulos/09-orientacao-a-objetos' },
            { text: '10. Arquivos e Excecoes', link: '/modulos/10-arquivos-e-excecoes' },
          ]
        },
        {
          text: 'Fase 5: Desenvolvimento Web',
          collapsed: false,
          items: [
            { text: '11. Introducao Web', link: '/modulos/11-introducao-web' },
            { text: '12. HTML e CSS Basico', link: '/modulos/12-html-css-basico' },
            { text: '13. Django Setup', link: '/modulos/13-django-setup' },
          ]
        },
      ],
      '/projeto/': [
        {
          text: 'Projeto Final',
          items: [
            { text: 'Visao Geral', link: '/projeto/' },
            { text: 'Parte 1: Base', link: '/projeto/parte1' },
            { text: 'Parte 2: Funcionalidades', link: '/projeto/parte2' },
            { text: 'Parte 3: Finalizacao', link: '/projeto/parte3' },
          ]
        }
      ]
    },

    // Links sociais
    socialLinks: [
      { icon: 'github', link: 'https://github.com/wgalleti/cursoPython' }
    ],

    // Rodape
    footer: {
      message: 'Curso de Programacao em Python',
      copyright: 'Feito por William Gallëti 🤙🏻'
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
      label: 'Nesta pagina',
      level: [2, 3]
    },

    docFooter: {
      prev: 'Modulo Anterior',
      next: 'Proximo Modulo'
    },

    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Mudar para modo claro',
    darkModeSwitchTitle: 'Mudar para modo escuro',
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Voltar ao topo',

    // Editar no GitHub
    editLink: {
      pattern: 'https://github.com/wgalleti/cursoPython/edit/main/docs/:path',
      text: 'Editar esta pagina'
    },

    lastUpdated: {
      text: 'Atualizado em',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    }
  }
})
