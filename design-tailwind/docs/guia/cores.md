# Cores Customizadas

Uma das grandes vantagens do Tailwind e a facilidade de customizar cores. Voce pode criar paletas que combinam com qualquer time ou marca.

## Estrutura de Cores

Cada cor no Tailwind tem diferentes tonalidades, de `50` (mais clara) ate `900` (mais escura):

```javascript
primary: {
    50: '#faf5ff',   // Muito clara (backgrounds)
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',  // Cor principal
    600: '#9333ea',  // Hover
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',  // Muito escura
}
```

## Paletas Sugeridas

### Roxo Moderno (Padrao)

```javascript
primary: { 500: '#8b5cf6', 600: '#7c3aed' }
secondary: { 500: '#64748b', 600: '#475569' }
```

<div style="display: flex; gap: 8px; margin: 16px 0;">
  <div style="width: 60px; height: 40px; background: #8b5cf6; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #7c3aed; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #64748b; border-radius: 8px;"></div>
</div>

### Azul Classico

```javascript
primary: { 500: '#3b82f6', 600: '#2563eb' }
secondary: { 500: '#22c55e', 600: '#16a34a' }
```

<div style="display: flex; gap: 8px; margin: 16px 0;">
  <div style="width: 60px; height: 40px; background: #3b82f6; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #2563eb; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #22c55e; border-radius: 8px;"></div>
</div>

### Vermelho (Flamengo, Internacional)

```javascript
primary: { 500: '#dc2626', 600: '#b91c1c' }
secondary: { 500: '#171717', 600: '#0a0a0a' }
```

<div style="display: flex; gap: 8px; margin: 16px 0;">
  <div style="width: 60px; height: 40px; background: #dc2626; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #b91c1c; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #171717; border-radius: 8px;"></div>
</div>

### Verde (Palmeiras, Chapecoense)

```javascript
primary: { 500: '#16a34a', 600: '#15803d' }
secondary: { 500: '#fafafa', 600: '#f5f5f5' }
```

<div style="display: flex; gap: 8px; margin: 16px 0;">
  <div style="width: 60px; height: 40px; background: #16a34a; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #15803d; border-radius: 8px;"></div>
  <div style="width: 60px; height: 40px; background: #f5f5f5; border-radius: 8px; border: 1px solid #e5e7eb;"></div>
</div>

### Preto e Branco (Corinthians, Santos)

```javascript
primary: { 500: '#171717', 600: '#0a0a0a' }
secondary: { 500: '#fafafa', 600: '#f5f5f5' }
```

## Cores de Status

Alem das cores principais, use cores de status para feedback visual:

```javascript
colors: {
    // Sucesso (vitorias, confirmacoes)
    success: { 500: '#22c55e', 600: '#16a34a' },

    // Alerta (empates, atencao)
    warning: { 500: '#f59e0b', 600: '#d97706' },

    // Erro (derrotas, erros)
    danger: { 500: '#ef4444', 600: '#dc2626' },
}
```

## Como usar as cores

No HTML, use as classes de cor do Tailwind:

```html
<!-- Background -->
<div class="bg-primary-500">Fundo roxo</div>
<div class="bg-primary-100">Fundo roxo claro</div>

<!-- Texto -->
<p class="text-primary-600">Texto roxo</p>
<p class="text-secondary-500">Texto cinza</p>

<!-- Bordas -->
<div class="border-2 border-primary-500">Borda roxa</div>

<!-- Hover -->
<button class="bg-primary-500 hover:bg-primary-600">
    Botao com hover
</button>
```

::: tip Dica de contraste
Para textos sobre fundos escuros, use `text-white`. Para fundos claros, use tonalidades `600` ou `700`.
:::

## Proximo passo

Aprenda a [integrar com Django](/guia/django).
