# Instalacao

Existem duas formas de usar o Tailwind CSS no seu projeto: via **CDN** (mais simples) ou via **CLI** (mais performatico).

## Via CDN (Recomendado para desenvolvimento)

Adicione o script do Tailwind no `<head>` do seu HTML:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Meu Campeonato</title>

    <!-- Tailwind CSS via CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <!-- Seu conteudo aqui -->
</body>
</html>
```

::: tip Vantagem
O CDN e perfeito para prototipacao rapida e projetos educacionais. Nao precisa de configuracao adicional.
:::

## Configurando Cores Customizadas

Para personalizar as cores, adicione a configuracao logo apos o script do Tailwind:

```html
<script src="https://cdn.tailwindcss.com"></script>

<script>
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#faf5ff',
                    100: '#f3e8ff',
                    200: '#e9d5ff',
                    300: '#d8b4fe',
                    400: '#c084fc',
                    500: '#a855f7',  // Cor principal
                    600: '#9333ea',
                    700: '#7e22ce',
                    800: '#6b21a8',
                    900: '#581c87',
                },
                secondary: {
                    50: '#f8fafc',
                    100: '#f1f5f9',
                    500: '#64748b',
                    600: '#475569',
                },
            }
        }
    }
}
</script>
```

## Via CLI (Recomendado para producao)

Para projetos em producao, use o CLI do Tailwind:

### 1. Instalar dependencias

```bash
npm install -D tailwindcss
npx tailwindcss init
```

### 2. Configurar `tailwind.config.js`

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./templates/**/*.html",
    "./**/templates/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#a855f7',
          600: '#9333ea',
        },
      },
    },
  },
  plugins: [],
}
```

### 3. Criar arquivo CSS de entrada

```css
/* src/input.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. Gerar CSS otimizado

```bash
npx tailwindcss -i ./src/input.css -o ./static/css/output.css --minify
```

### 5. Incluir no template

```html
<link href="{% static 'css/output.css' %}" rel="stylesheet">
```

## Proximo passo

Aprenda a [customizar as cores](/guia/cores) para combinar com seu projeto.
