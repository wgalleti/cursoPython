# Formularios

Formularios estilizados para cadastro de times e partidas.

## Input de Texto

```html
<div class="mb-4">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        Nome do Time
    </label>
    <input type="text"
           class="w-full px-4 py-2 border border-gray-300 rounded-lg
                  focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                  transition-colors"
           placeholder="Ex: Flamengo">
</div>
```

## Select

```html
<div class="mb-4">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        Estado
    </label>
    <select class="w-full px-4 py-2 border border-gray-300 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                   transition-colors bg-white">
        <option value="">Selecione...</option>
        <option value="RJ">Rio de Janeiro</option>
        <option value="SP">Sao Paulo</option>
        <option value="MG">Minas Gerais</option>
    </select>
</div>
```

## Textarea

```html
<div class="mb-4">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        Descricao
    </label>
    <textarea rows="4"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg
                     focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                     transition-colors resize-none"
              placeholder="Descreva o time..."></textarea>
</div>
```

## Checkbox

```html
<label class="flex items-center gap-2 cursor-pointer">
    <input type="checkbox"
           class="w-5 h-5 text-primary-500 border-gray-300 rounded
                  focus:ring-primary-500">
    <span class="text-gray-700">Time ativo no campeonato</span>
</label>
```

## Radio Buttons

```html
<div class="space-y-2">
    <label class="block text-sm font-medium text-gray-700 mb-2">
        Resultado
    </label>

    <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" name="resultado" value="vitoria"
               class="w-5 h-5 text-primary-500 border-gray-300
                      focus:ring-primary-500">
        <span class="text-gray-700">Vitoria</span>
    </label>

    <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" name="resultado" value="empate"
               class="w-5 h-5 text-primary-500 border-gray-300
                      focus:ring-primary-500">
        <span class="text-gray-700">Empate</span>
    </label>

    <label class="flex items-center gap-2 cursor-pointer">
        <input type="radio" name="resultado" value="derrota"
               class="w-5 h-5 text-primary-500 border-gray-300
                      focus:ring-primary-500">
        <span class="text-gray-700">Derrota</span>
    </label>
</div>
```

## Input com Icone

```html
<div class="mb-4">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        Buscar
    </label>
    <div class="relative">
        <input type="text"
               class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                      focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
               placeholder="Buscar time...">
        <svg class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
    </div>
</div>
```

## Input de Numero (Placar)

```html
<div class="flex items-center gap-4">
    <div class="text-center">
        <label class="block text-sm font-medium text-gray-700 mb-1">Time A</label>
        <input type="number" min="0" max="99"
               class="w-20 px-4 py-3 text-center text-2xl font-bold
                      border border-gray-300 rounded-lg
                      focus:ring-2 focus:ring-primary-500"
               value="0">
    </div>

    <span class="text-2xl font-bold text-gray-400 mt-6">x</span>

    <div class="text-center">
        <label class="block text-sm font-medium text-gray-700 mb-1">Time B</label>
        <input type="number" min="0" max="99"
               class="w-20 px-4 py-3 text-center text-2xl font-bold
                      border border-gray-300 rounded-lg
                      focus:ring-2 focus:ring-primary-500"
               value="0">
    </div>
</div>
```

## Formulario Completo

```html
<form class="bg-white rounded-xl shadow-lg p-6 max-w-lg mx-auto">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Cadastrar Time</h2>

    <div class="space-y-4">
        <!-- Nome -->
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Nome do Time *
            </label>
            <input type="text" required
                   class="w-full px-4 py-2 border border-gray-300 rounded-lg
                          focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
        </div>

        <!-- Cidade -->
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Cidade
            </label>
            <input type="text"
                   class="w-full px-4 py-2 border border-gray-300 rounded-lg
                          focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
        </div>

        <!-- Estado -->
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
                Estado
            </label>
            <select class="w-full px-4 py-2 border border-gray-300 rounded-lg
                          focus:ring-2 focus:ring-primary-500 bg-white">
                <option value="">Selecione...</option>
                <option value="RJ">Rio de Janeiro</option>
                <option value="SP">Sao Paulo</option>
            </select>
        </div>

        <!-- Ativo -->
        <label class="flex items-center gap-2">
            <input type="checkbox" checked
                   class="w-5 h-5 text-primary-500 rounded">
            <span class="text-gray-700">Time ativo</span>
        </label>
    </div>

    <!-- Botoes -->
    <div class="flex gap-3 mt-6 pt-6 border-t">
        <button type="submit"
                class="flex-1 bg-primary-500 hover:bg-primary-600 text-white
                       py-2 rounded-lg font-medium transition-colors">
            Salvar
        </button>
        <button type="button"
                class="px-6 bg-gray-200 hover:bg-gray-300 text-gray-700
                       py-2 rounded-lg font-medium transition-colors">
            Cancelar
        </button>
    </div>
</form>
```

## Estado de Erro

```html
<div class="mb-4">
    <label class="block text-sm font-medium text-gray-700 mb-1">
        Nome do Time
    </label>
    <input type="text"
           class="w-full px-4 py-2 border-2 border-red-500 rounded-lg
                  focus:ring-2 focus:ring-red-500 focus:border-red-500
                  bg-red-50">
    <p class="mt-1 text-sm text-red-600">
        Este campo e obrigatorio
    </p>
</div>
```
