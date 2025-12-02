# Documentacao - Design Tailwind

Documentacao do projeto Design Tailwind usando VitePress.

## Desenvolvimento Local

```bash
# Entrar na pasta docs
cd docs

# Instalar dependencias
npm install

# Iniciar servidor de desenvolvimento
npm run docs:dev
```

O site estara disponivel em `http://localhost:5173`

## Build

```bash
npm run docs:build
```

Os arquivos serao gerados em `.vitepress/dist`

## Preview do Build

```bash
npm run docs:preview
```

## Deploy no GitHub Pages

O deploy e automatico via GitHub Actions quando houver push na branch `main`.

### Configuracao necessaria:

1. Vá em **Settings > Pages** do repositorio
2. Em **Source**, selecione **GitHub Actions**
3. Faca push para a branch `main`

O site sera publicado em: `https://<usuario>.github.io/design-tailwind/`

## Estrutura

```
docs/
├── .vitepress/
│   ├── config.mts      # Configuracao do VitePress
│   └── theme/
│       ├── index.ts    # Tema customizado
│       └── custom.css  # Estilos roxo light/dark
├── public/
│   ├── logo.svg        # Logo do site
│   └── exemplo-estatico/  # Exemplos HTML
├── guia/               # Paginas de guia
├── componentes/        # Documentacao de componentes
├── exemplos/           # Exemplos de paginas
└── index.md           # Homepage
```

## Personalizacao

### Alterar cores

Edite as variaveis CSS em `.vitepress/theme/custom.css`:

```css
:root {
  --vp-c-brand-1: #8b5cf6;  /* Cor principal */
  --vp-c-brand-2: #7c3aed;  /* Cor hover */
}
```

### Alterar base URL

Se for publicar em outro repositorio, edite `base` em `.vitepress/config.mts`:

```ts
export default defineConfig({
  base: '/nome-do-repo/',
  // ...
})
```
