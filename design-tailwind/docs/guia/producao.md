# Producao

Para projetos em producao, e importante otimizar o CSS do Tailwind. Aqui esta como fazer isso.

## Por que otimizar?

O CDN do Tailwind carrega **todo** o CSS framework (~3MB). Em producao, voce precisa apenas das classes que realmente usa, resultando em arquivos muito menores (~10-50KB).

## Usando Tailwind CLI

### 1. Instalar Node.js

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado:

```bash
node --version
# v18.x.x ou superior
```

### 2. Instalar Tailwind

Na pasta do seu projeto Django:

```bash
npm init -y
npm install -D tailwindcss
npx tailwindcss init
```

### 3. Configurar `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Todos os templates HTML
    "./templates/**/*.html",
    "./**/templates/**/*.html",
    // Arquivos JavaScript (se usar)
    "./static/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
        },
        secondary: {
          500: '#64748b',
          600: '#475569',
        },
        success: { 500: '#22c55e', 600: '#16a34a' },
        warning: { 500: '#f59e0b', 600: '#d97706' },
        danger: { 500: '#ef4444', 600: '#dc2626' },
      },
    },
  },
  plugins: [],
}
```

### 4. Criar CSS de entrada

Crie o arquivo `static/src/input.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Seus estilos customizados aqui */
@layer components {
  .btn-primary {
    @apply bg-primary-500 hover:bg-primary-600 text-white
           px-4 py-2 rounded-lg transition-colors;
  }
}
```

### 5. Gerar CSS otimizado

```bash
# Desenvolvimento (com watch)
npx tailwindcss -i ./static/src/input.css -o ./static/css/output.css --watch

# Producao (minificado)
npx tailwindcss -i ./static/src/input.css -o ./static/css/output.css --minify
```

### 6. Atualizar templates

Substitua o CDN pelo CSS gerado:

```django
{% load static %}
<!DOCTYPE html>
<html>
<head>
    <!-- Remova o script do CDN -->
    <!-- <script src="https://cdn.tailwindcss.com"></script> -->

    <!-- Use o CSS otimizado -->
    <link href="{% static 'css/output.css' %}" rel="stylesheet">
</head>
```

## Script no package.json

Adicione scripts uteis:

```json
{
  "scripts": {
    "css:dev": "tailwindcss -i ./static/src/input.css -o ./static/css/output.css --watch",
    "css:build": "tailwindcss -i ./static/src/input.css -o ./static/css/output.css --minify"
  }
}
```

Agora use:

```bash
npm run css:dev   # Desenvolvimento
npm run css:build # Producao
```

## Integrando com Django collectstatic

Para deploy, adicione ao seu workflow:

```bash
# 1. Gerar CSS otimizado
npm run css:build

# 2. Coletar arquivos estaticos
python manage.py collectstatic --noinput
```

## CI/CD com GitHub Actions

Exemplo de workflow:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Build CSS
        run: |
          npm install
          npm run css:build

      - name: Setup Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.11'

      - name: Deploy
        run: |
          pip install -r requirements.txt
          python manage.py collectstatic --noinput
          # ... resto do deploy
```

::: warning Lembre-se
Sempre gere o CSS de producao antes de fazer deploy. O CDN nao deve ser usado em producao.
:::
