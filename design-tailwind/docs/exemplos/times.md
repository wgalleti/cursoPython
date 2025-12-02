# Lista de Times

Pagina que exibe todos os times do campeonato em formato de cards.

## Preview

<a href="/design-tailwind/exemplo-estatico/times.html" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors no-underline!">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
  Ver exemplo em tela cheia
</a>

## Grid de Cards

```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
    {% for time in times %}
    <div class="bg-white rounded-xl shadow-lg overflow-hidden
                hover:shadow-xl hover:-translate-y-1
                transition-all duration-300">
        <!-- Header colorido -->
        <div class="h-20 bg-gradient-to-br from-red-500 to-red-700
                    flex items-center justify-center">
            <span class="text-white text-3xl font-bold">
                {{ time.sigla }}
            </span>
        </div>

        <!-- Conteudo -->
        <div class="p-5">
            <h3 class="text-xl font-bold text-gray-800 mb-1">
                {{ time.nome }}
            </h3>
            <p class="text-gray-500 text-sm mb-4">
                {{ time.cidade }}
            </p>

            <!-- Estatisticas -->
            <div class="grid grid-cols-3 gap-2 text-center mb-4">
                <div class="bg-gray-50 rounded-lg p-2">
                    <span class="block text-xl font-bold text-gray-800">
                        {{ time.pontos }}
                    </span>
                    <span class="text-xs text-gray-500">Pts</span>
                </div>
                <div class="bg-green-50 rounded-lg p-2">
                    <span class="block text-xl font-bold text-green-600">
                        {{ time.vitorias }}
                    </span>
                    <span class="text-xs text-gray-500">V</span>
                </div>
                <div class="bg-red-50 rounded-lg p-2">
                    <span class="block text-xl font-bold text-red-600">
                        {{ time.derrotas }}
                    </span>
                    <span class="text-xs text-gray-500">D</span>
                </div>
            </div>

            <!-- Botao -->
            <a href="{% url 'time_detalhe' time.id %}"
               class="block w-full text-center bg-primary-500 hover:bg-primary-600
                      text-white py-2 rounded-lg transition-colors">
                Ver Detalhes
            </a>
        </div>
    </div>
    {% endfor %}
</div>
```

## Cabecalho da Pagina

```html
<div class="flex flex-col sm:flex-row justify-between items-start
            sm:items-center gap-4 mb-8">
    <div>
        <h1 class="text-3xl font-bold text-gray-800">Times</h1>
        <p class="text-gray-500">{{ times.count }} times participando</p>
    </div>

    <a href="{% url 'time_criar' %}"
       class="bg-primary-500 hover:bg-primary-600 text-white
              px-4 py-2 rounded-lg flex items-center gap-2
              transition-colors">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M12 4v16m8-8H4"/>
        </svg>
        Novo Time
    </a>
</div>
```

## Filtro de Busca

```html
<div class="bg-white rounded-xl shadow p-4 mb-6">
    <div class="flex flex-col sm:flex-row gap-4">
        <!-- Busca -->
        <div class="relative flex-1">
            <input type="text"
                   placeholder="Buscar time..."
                   class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                          focus:ring-2 focus:ring-primary-500">
            <svg class="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
                 fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
        </div>

        <!-- Ordenar -->
        <select class="px-4 py-2 border border-gray-300 rounded-lg bg-white">
            <option value="pontos">Ordenar por Pontos</option>
            <option value="nome">Ordenar por Nome</option>
            <option value="vitorias">Ordenar por Vitorias</option>
        </select>
    </div>
</div>
```

## Estado Vazio

```html
{% if not times %}
<div class="bg-white rounded-xl shadow-lg p-12 text-center">
    <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none"
         stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
    </svg>
    <h3 class="text-xl font-semibold text-gray-800 mb-2">
        Nenhum time cadastrado
    </h3>
    <p class="text-gray-500 mb-6">
        Comece adicionando o primeiro time ao campeonato.
    </p>
    <a href="{% url 'time_criar' %}"
       class="inline-block bg-primary-500 hover:bg-primary-600 text-white
              px-6 py-2 rounded-lg transition-colors">
        Adicionar Time
    </a>
</div>
{% endif %}
```
