# Design Templates - Tailwind CSS

Templates prontos para o sistema de campeonato usando Tailwind CSS com cores customizaveis.

## Como Usar

### 1. Incluir Tailwind no Projeto

Adicione no `<head>` do seu HTML:

```html
<!-- Tailwind CSS via CDN (desenvolvimento) -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- Configuracao de cores customizadas -->
<script>
tailwind.config = {
    theme: {
        extend: {
            colors: {
                // CORES PRIMARIAS - Altere aqui!
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',  // Cor principal
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
                // CORES SECUNDARIAS - Altere aqui!
                secondary: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',  // Cor principal
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                },
                // COR DE DESTAQUE (para lider, vitorias, etc)
                accent: {
                    500: '#f59e0b',
                    600: '#d97706',
                },
                // COR DE PERIGO (para derrotas, erros)
                danger: {
                    500: '#ef4444',
                    600: '#dc2626',
                }
            }
        }
    }
}
</script>
```

### 2. Paletas de Cores Sugeridas

**Azul Classico (padrao):**
```javascript
primary: { 500: '#3b82f6', 600: '#2563eb' }
secondary: { 500: '#22c55e', 600: '#16a34a' }
```

**Vermelho (Flamengo, etc):**
```javascript
primary: { 500: '#dc2626', 600: '#b91c1c' }
secondary: { 500: '#000000', 600: '#1f2937' }
```

**Verde (Palmeiras, etc):**
```javascript
primary: { 500: '#16a34a', 600: '#15803d' }
secondary: { 500: '#ffffff', 600: '#f3f4f6' }
```

**Roxo Moderno:**
```javascript
primary: { 500: '#8b5cf6', 600: '#7c3aed' }
secondary: { 500: '#ec4899', 600: '#db2777' }
```

**Escuro (Dark Mode):**
```javascript
primary: { 500: '#6366f1', 600: '#4f46e5' }
secondary: { 500: '#22d3ee', 600: '#06b6d4' }
```

### 3. Templates Disponiveis

| Arquivo | Descricao |
|---------|-----------|
| `base.html` | Template base com navegacao e footer |
| `home.html` | Pagina inicial com classificacao |
| `times.html` | Lista de times em cards |
| `detalhe-time.html` | Pagina de detalhes do time |
| `partidas.html` | Lista de partidas por rodada |
| `formulario.html` | Formulario de cadastro |
| `components.html` | Referencia de componentes |

### 4. Integrando com Django

No Django, os templates ficam em `app/templates/app/`:

```
times/
  templates/
    times/
      base.html
      home.html
      lista.html
      detalhe.html
```

Substitua os valores estaticos por variaveis Django:

```html
<!-- Antes (estatico) -->
<td>Flamengo</td>
<td>15</td>

<!-- Depois (Django) -->
<td>{{ time.nome }}</td>
<td>{{ time.pontos }}</td>
```

### 5. Classes Tailwind Mais Usadas

**Layout:**
- `container mx-auto` - Container centralizado
- `flex`, `grid` - Layouts flexiveis
- `gap-4` - Espacamento entre elementos
- `p-4`, `m-4` - Padding e margin
- `rounded-lg` - Bordas arredondadas

**Cores:**
- `bg-primary-500` - Background cor primaria
- `text-primary-600` - Texto cor primaria
- `border-secondary-500` - Borda cor secundaria
- `hover:bg-primary-600` - Hover com cor mais escura

**Tipografia:**
- `text-xl`, `text-2xl` - Tamanhos de fonte
- `font-bold`, `font-semibold` - Pesos
- `text-center` - Alinhamento

**Efeitos:**
- `shadow-lg` - Sombra
- `transition` - Transicao suave
- `hover:scale-105` - Efeito de zoom no hover

### 6. Responsividade

Tailwind usa prefixos para breakpoints:

```html
<!-- Diferentes layouts por tamanho de tela -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
```

| Prefixo | Tamanho |
|---------|---------|
| `sm:` | >= 640px |
| `md:` | >= 768px |
| `lg:` | >= 1024px |
| `xl:` | >= 1280px |

### 7. Producao

Para producao, use o Tailwind CLI para gerar CSS otimizado:

```bash
npm install -D tailwindcss
npx tailwindcss init
npx tailwindcss -i ./src/input.css -o ./dist/output.css --minify
```

Ou continue usando o CDN para projetos simples/educacionais.
