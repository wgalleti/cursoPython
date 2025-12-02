# Responsividade

Tailwind usa uma abordagem **mobile-first**, onde estilos sem prefixo aplicam-se a todos os tamanhos de tela, e prefixos sao usados para telas maiores.

## Breakpoints

| Prefixo | Largura Minima | Dispositivos |
|---------|---------------|--------------|
| (nenhum) | 0px | Todos |
| `sm:` | 640px | Celulares grandes |
| `md:` | 768px | Tablets |
| `lg:` | 1024px | Laptops |
| `xl:` | 1280px | Desktops |
| `2xl:` | 1536px | Telas grandes |

## Exemplo Pratico: Grid de Times

```html
<!-- 1 coluna no mobile, 2 no tablet, 4 no desktop -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="bg-white p-4 rounded-lg shadow">Time 1</div>
    <div class="bg-white p-4 rounded-lg shadow">Time 2</div>
    <div class="bg-white p-4 rounded-lg shadow">Time 3</div>
    <div class="bg-white p-4 rounded-lg shadow">Time 4</div>
</div>
```

## Menu Responsivo

```html
<nav class="bg-white shadow">
    <div class="container mx-auto px-4">
        <div class="flex justify-between items-center h-16">
            <!-- Logo -->
            <a href="/" class="font-bold text-xl">Campeonato</a>

            <!-- Menu Desktop (escondido no mobile) -->
            <div class="hidden md:flex gap-6">
                <a href="/" class="hover:text-primary-600">Inicio</a>
                <a href="/times" class="hover:text-primary-600">Times</a>
                <a href="/partidas" class="hover:text-primary-600">Partidas</a>
            </div>

            <!-- Botao Menu Mobile (escondido no desktop) -->
            <button class="md:hidden p-2">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
        </div>
    </div>
</nav>
```

## Tabela Responsiva

Para tabelas em dispositivos moveis:

```html
<!-- Wrapper com scroll horizontal -->
<div class="overflow-x-auto">
    <table class="min-w-full">
        <thead>
            <tr class="bg-primary-500 text-white">
                <th class="p-3 text-left">Time</th>
                <th class="p-3">J</th>
                <th class="p-3">V</th>
                <th class="p-3">E</th>
                <th class="p-3">D</th>
                <th class="p-3">Pts</th>
            </tr>
        </thead>
        <tbody>
            <!-- ... -->
        </tbody>
    </table>
</div>
```

## Escondendo/Mostrando Elementos

```html
<!-- Visivel apenas no mobile -->
<div class="block md:hidden">
    Versao mobile
</div>

<!-- Visivel apenas no desktop -->
<div class="hidden md:block">
    Versao desktop
</div>
```

## Espacamentos Responsivos

```html
<!-- Padding menor no mobile, maior no desktop -->
<div class="p-4 md:p-6 lg:p-8">
    Conteudo
</div>

<!-- Margem responsiva -->
<div class="mt-4 md:mt-8">
    Conteudo
</div>
```

## Tamanho de Texto Responsivo

```html
<!-- Titulo responsivo -->
<h1 class="text-2xl md:text-4xl lg:text-5xl font-bold">
    Campeonato 2024
</h1>
```

## Layout Flexivel

```html
<!-- Stack no mobile, lado a lado no desktop -->
<div class="flex flex-col md:flex-row gap-4">
    <div class="md:w-2/3">Conteudo principal</div>
    <div class="md:w-1/3">Sidebar</div>
</div>
```

::: tip Teste sempre
Use as ferramentas de desenvolvedor do navegador (F12) para testar diferentes tamanhos de tela.
:::

## Proximo passo

Veja como preparar seu projeto para [producao](/guia/producao).
