# Cards

Cards sao containers versateis para agrupar informacoes relacionadas.

## Card Basico

```html
<div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-xl font-bold text-gray-800 mb-2">Titulo do Card</h3>
    <p class="text-gray-600">
        Conteudo do card com informacoes relevantes.
    </p>
</div>
```

## Card de Time

```html
<div class="bg-white rounded-xl shadow-lg overflow-hidden
            hover:shadow-xl transition-shadow duration-300">
    <!-- Header com cor do time -->
    <div class="bg-red-600 h-24 flex items-center justify-center">
        <span class="text-white text-4xl font-bold">FLA</span>
    </div>

    <!-- Conteudo -->
    <div class="p-6">
        <h3 class="text-xl font-bold text-gray-800 mb-1">Flamengo</h3>
        <p class="text-gray-500 text-sm mb-4">Rio de Janeiro</p>

        <!-- Estatisticas -->
        <div class="grid grid-cols-3 gap-4 text-center">
            <div>
                <span class="block text-2xl font-bold text-gray-800">15</span>
                <span class="text-xs text-gray-500">Pontos</span>
            </div>
            <div>
                <span class="block text-2xl font-bold text-green-600">5</span>
                <span class="text-xs text-gray-500">Vitorias</span>
            </div>
            <div>
                <span class="block text-2xl font-bold text-gray-800">1</span>
                <span class="text-xs text-gray-500">Derrota</span>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <div class="px-6 pb-6">
        <a href="#" class="block w-full text-center bg-primary-500
                          hover:bg-primary-600 text-white py-2 rounded-lg
                          transition-colors">
            Ver Detalhes
        </a>
    </div>
</div>
```

## Card de Partida

```html
<div class="bg-white rounded-xl shadow-md p-6">
    <div class="flex items-center justify-between">
        <!-- Time Casa -->
        <div class="text-center flex-1">
            <div class="w-16 h-16 bg-red-100 rounded-full
                        flex items-center justify-center mx-auto mb-2">
                <span class="text-red-600 font-bold text-xl">FLA</span>
            </div>
            <span class="font-semibold">Flamengo</span>
        </div>

        <!-- Placar -->
        <div class="px-6 text-center">
            <span class="text-3xl font-bold text-gray-800">3 x 1</span>
            <span class="block text-sm text-gray-500 mt-1">Final</span>
        </div>

        <!-- Time Visitante -->
        <div class="text-center flex-1">
            <div class="w-16 h-16 bg-blue-100 rounded-full
                        flex items-center justify-center mx-auto mb-2">
                <span class="text-blue-600 font-bold text-xl">GRE</span>
            </div>
            <span class="font-semibold">Gremio</span>
        </div>
    </div>
</div>
```

## Card de Estatisticas

```html
<div class="bg-white rounded-xl shadow-md p-6">
    <h3 class="text-lg font-bold text-gray-800 mb-4">Estatisticas</h3>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div class="bg-gray-50 rounded-lg p-4 text-center">
            <span class="block text-3xl font-bold text-gray-800">6</span>
            <span class="text-gray-500 text-sm">Jogos</span>
        </div>
        <div class="bg-green-50 rounded-lg p-4 text-center">
            <span class="block text-3xl font-bold text-green-600">5</span>
            <span class="text-gray-500 text-sm">Vitorias</span>
        </div>
        <div class="bg-yellow-50 rounded-lg p-4 text-center">
            <span class="block text-3xl font-bold text-yellow-600">0</span>
            <span class="text-gray-500 text-sm">Empates</span>
        </div>
        <div class="bg-red-50 rounded-lg p-4 text-center">
            <span class="block text-3xl font-bold text-red-600">1</span>
            <span class="text-gray-500 text-sm">Derrotas</span>
        </div>
    </div>
</div>
```

## Card com Hover Animado

```html
<div class="bg-white rounded-xl shadow-md p-6
            transform hover:-translate-y-2 hover:shadow-xl
            transition-all duration-300 cursor-pointer">
    <h3 class="text-xl font-bold text-gray-800">Card Interativo</h3>
    <p class="text-gray-600 mt-2">
        Este card tem animacao no hover.
    </p>
</div>
```

## Grid de Cards

```html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- Card 1 -->
    <div class="bg-white rounded-xl shadow-md p-6">...</div>

    <!-- Card 2 -->
    <div class="bg-white rounded-xl shadow-md p-6">...</div>

    <!-- Card 3 -->
    <div class="bg-white rounded-xl shadow-md p-6">...</div>
</div>
```

::: tip Sombras
Use `shadow-sm` para cards sutis, `shadow-md` para destaque medio, e `shadow-lg` ou `shadow-xl` para cards em destaque.
:::
