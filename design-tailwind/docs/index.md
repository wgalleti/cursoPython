---
layout: home

hero:
  name: "Design Tailwind"
  text: "Templates para Sistema de Campeonato"
  tagline: Componentes modernos e customizaveis com Tailwind CSS para seu projeto Django
  image:
    src: /logo.svg
    alt: Design Tailwind
  actions:
    - theme: brand
      text: Comecar
      link: /guia/introducao
    - theme: alt
      text: Ver Exemplos
      link: /exemplos/classificacao

features:
  - icon: 🎨
    title: Cores Customizaveis
    details: Paleta de cores facilmente configuravel atraves de variaveis CSS. Adapte para qualquer time ou marca.
  - icon: 📱
    title: Responsivo
    details: Layouts que funcionam perfeitamente em desktop, tablet e mobile usando os breakpoints do Tailwind.
  - icon: 🌙
    title: Dark Mode Ready
    details: Suporte nativo para modo escuro, permitindo uma experiencia visual confortavel em qualquer ambiente.
  - icon: ⚡
    title: Performance
    details: CSS otimizado e leve. Use via CDN para desenvolvimento ou compile para producao.
  - icon: 🔧
    title: Integracao Django
    details: Templates prontos para usar com Django, incluindo blocos e heranca de templates.
  - icon: 🎯
    title: Componentes Prontos
    details: Botoes, cards, tabelas, formularios e mais - tudo estilizado e pronto para usar.
---

<style>
:root {
  --vp-home-hero-name-color: transparent;
  --vp-home-hero-name-background: -webkit-linear-gradient(120deg, #8b5cf6 30%, #c084fc);
}

.dark {
  --vp-home-hero-name-background: -webkit-linear-gradient(120deg, #a78bfa 30%, #ddd6fe);
}
</style>

## Por que usar estes templates?

Este projeto foi criado para o **Curso de Programacao para Adolescentes**, onde desenvolvemos um sistema de gerenciamento de campeonato de futebol usando **Python** e **Django**.

Os templates fornecem uma base visual moderna e profissional, permitindo que os alunos foquem na logica de programacao enquanto tem uma interface atraente.

### Stack Tecnologica

| Tecnologia | Uso |
|------------|-----|
| **Tailwind CSS** | Framework de utilidades CSS |
| **Django** | Framework web Python |
| **HTML5** | Estrutura semantica |
| **JavaScript** | Interatividade (minimal) |

## Inicio Rapido

```html
<!-- Adicione no seu HTML -->
<script src="https://cdn.tailwindcss.com"></script>

<script>
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#8b5cf6',
          600: '#7c3aed',
        }
      }
    }
  }
}
</script>
```

::: tip Dica
Para desenvolvimento, o CDN do Tailwind e perfeito. Para producao, considere usar o CLI do Tailwind para gerar CSS otimizado.
:::
