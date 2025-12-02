# Botoes

Botoes sao elementos essenciais para interacao. Veja os diferentes estilos disponiveis.

## Botao Primario

```html
<button class="bg-primary-500 hover:bg-primary-600 text-white
               px-6 py-2 rounded-lg font-medium
               transition-colors duration-200">
    Salvar
</button>
```

<div class="demo">
  <button style="background: #8b5cf6; color: white; padding: 8px 24px; border-radius: 8px; border: none; cursor: pointer;">
    Salvar
  </button>
</div>

## Botao Secundario

```html
<button class="bg-gray-200 hover:bg-gray-300 text-gray-700
               px-6 py-2 rounded-lg font-medium
               transition-colors duration-200">
    Cancelar
</button>
```

## Botao Outline

```html
<button class="border-2 border-primary-500 text-primary-500
               hover:bg-primary-500 hover:text-white
               px-6 py-2 rounded-lg font-medium
               transition-colors duration-200">
    Ver mais
</button>
```

## Botao com Icone

```html
<button class="bg-primary-500 hover:bg-primary-600 text-white
               px-4 py-2 rounded-lg font-medium
               transition-colors duration-200
               flex items-center gap-2">
    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 4v16m8-8H4"/>
    </svg>
    Novo Time
</button>
```

## Tamanhos

```html
<!-- Pequeno -->
<button class="bg-primary-500 text-white px-3 py-1 rounded text-sm">
    Pequeno
</button>

<!-- Medio (padrao) -->
<button class="bg-primary-500 text-white px-4 py-2 rounded-lg">
    Medio
</button>

<!-- Grande -->
<button class="bg-primary-500 text-white px-6 py-3 rounded-lg text-lg">
    Grande
</button>
```

## Botoes de Status

```html
<!-- Sucesso -->
<button class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
    Confirmar
</button>

<!-- Alerta -->
<button class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg">
    Pendente
</button>

<!-- Perigo -->
<button class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
    Excluir
</button>
```

## Botao Desabilitado

```html
<button class="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed"
        disabled>
    Indisponivel
</button>
```

## Botao Full Width

```html
<button class="w-full bg-primary-500 hover:bg-primary-600 text-white
               py-3 rounded-lg font-medium transition-colors">
    Entrar
</button>
```

## Grupo de Botoes

```html
<div class="flex gap-2">
    <button class="bg-primary-500 text-white px-4 py-2 rounded-lg">
        Salvar
    </button>
    <button class="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg">
        Cancelar
    </button>
</div>
```

## Link como Botao

```html
<a href="/times"
   class="inline-block bg-primary-500 hover:bg-primary-600 text-white
          px-6 py-2 rounded-lg font-medium transition-colors">
    Ver Times
</a>
```

::: tip Acessibilidade
Sempre use `<button>` para acoes e `<a>` para navegacao. Use `aria-label` quando necessario.
:::
