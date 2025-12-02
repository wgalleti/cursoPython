# Tabelas

Tabelas sao essenciais para exibir a classificacao do campeonato.

## Tabela de Classificacao

```html
<div class="bg-white rounded-xl shadow-lg overflow-hidden">
    <table class="w-full">
        <thead>
            <tr class="bg-primary-500 text-white">
                <th class="py-3 px-4 text-left">#</th>
                <th class="py-3 px-4 text-left">Time</th>
                <th class="py-3 px-4 text-center">J</th>
                <th class="py-3 px-4 text-center">V</th>
                <th class="py-3 px-4 text-center">E</th>
                <th class="py-3 px-4 text-center">D</th>
                <th class="py-3 px-4 text-center">SG</th>
                <th class="py-3 px-4 text-center font-bold">Pts</th>
            </tr>
        </thead>
        <tbody>
            <tr class="border-b hover:bg-gray-50 transition-colors">
                <td class="py-3 px-4">
                    <span class="bg-yellow-400 text-yellow-900 w-6 h-6
                                rounded-full flex items-center justify-center
                                text-sm font-bold">
                        1
                    </span>
                </td>
                <td class="py-3 px-4 font-semibold">Flamengo</td>
                <td class="py-3 px-4 text-center">6</td>
                <td class="py-3 px-4 text-center text-green-600">5</td>
                <td class="py-3 px-4 text-center">0</td>
                <td class="py-3 px-4 text-center text-red-600">1</td>
                <td class="py-3 px-4 text-center">+8</td>
                <td class="py-3 px-4 text-center font-bold text-primary-600">15</td>
            </tr>
            <!-- Mais linhas... -->
        </tbody>
    </table>
</div>
```

## Linha com Destaque (Lider)

```html
<tr class="border-b bg-yellow-50 hover:bg-yellow-100 transition-colors">
    <td class="py-3 px-4">
        <span class="bg-yellow-400 text-yellow-900 w-6 h-6
                    rounded-full flex items-center justify-center
                    text-sm font-bold">
            1
        </span>
    </td>
    <td class="py-3 px-4 font-bold text-yellow-800">Flamengo</td>
    <!-- ... -->
</tr>
```

## Linha com Zona de Rebaixamento

```html
<tr class="border-b bg-red-50 hover:bg-red-100 transition-colors">
    <td class="py-3 px-4">
        <span class="bg-red-500 text-white w-6 h-6
                    rounded-full flex items-center justify-center
                    text-sm font-bold">
            8
        </span>
    </td>
    <td class="py-3 px-4 font-semibold text-red-800">Vasco</td>
    <!-- ... -->
</tr>
```

## Tabela Responsiva

```html
<div class="overflow-x-auto">
    <table class="min-w-full">
        <!-- Conteudo da tabela -->
    </table>
</div>
```

## Tabela Compacta (Mobile)

```html
<!-- Versao mobile: esconde colunas menos importantes -->
<table class="w-full">
    <thead>
        <tr class="bg-primary-500 text-white text-sm">
            <th class="py-2 px-2">#</th>
            <th class="py-2 px-2 text-left">Time</th>
            <th class="py-2 px-2 hidden sm:table-cell">J</th>
            <th class="py-2 px-2 hidden md:table-cell">V</th>
            <th class="py-2 px-2 hidden md:table-cell">E</th>
            <th class="py-2 px-2 hidden md:table-cell">D</th>
            <th class="py-2 px-2 hidden sm:table-cell">SG</th>
            <th class="py-2 px-2 font-bold">Pts</th>
        </tr>
    </thead>
    <!-- ... -->
</table>
```

## Tabela com Acoes

```html
<table class="w-full">
    <thead>
        <tr class="bg-gray-100">
            <th class="py-3 px-4 text-left">Time</th>
            <th class="py-3 px-4 text-left">Cidade</th>
            <th class="py-3 px-4 text-right">Acoes</th>
        </tr>
    </thead>
    <tbody>
        <tr class="border-b hover:bg-gray-50">
            <td class="py-3 px-4">Flamengo</td>
            <td class="py-3 px-4 text-gray-600">Rio de Janeiro</td>
            <td class="py-3 px-4 text-right">
                <a href="#" class="text-primary-600 hover:text-primary-700 mr-3">
                    Editar
                </a>
                <button class="text-red-600 hover:text-red-700">
                    Excluir
                </button>
            </td>
        </tr>
    </tbody>
</table>
```

## Tabela Zebrada

```html
<tbody>
    <tr class="bg-white hover:bg-gray-50">...</tr>
    <tr class="bg-gray-50 hover:bg-gray-100">...</tr>
    <tr class="bg-white hover:bg-gray-50">...</tr>
    <tr class="bg-gray-50 hover:bg-gray-100">...</tr>
</tbody>

<!-- Ou use odd/even do Tailwind -->
<tr class="odd:bg-white even:bg-gray-50 hover:bg-gray-100">
```

::: tip Performance
Para tabelas grandes, considere usar paginacao ou virtualizacao.
:::
