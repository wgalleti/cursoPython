# Detalhe do Time

Pagina que exibe informacoes completas de um time especifico.

## Preview

<a href="/design-tailwind/exemplo-estatico/detalhe-time.html" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
  Ver exemplo em tela cheia
</a>

## Header do Time

```html
<div class="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-8
            text-white relative overflow-hidden">
    <!-- Decoracao -->
    <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full
                -translate-y-1/2 translate-x-1/2"></div>

    <div class="relative z-10">
        <!-- Breadcrumb -->
        <nav class="text-red-200 text-sm mb-4">
            <a href="/" class="hover:text-white">Inicio</a>
            <span class="mx-2">/</span>
            <a href="/times" class="hover:text-white">Times</a>
            <span class="mx-2">/</span>
            <span class="text-white">{{ time.nome }}</span>
        </nav>

        <div class="flex flex-col md:flex-row justify-between items-start
                    md:items-center gap-4">
            <div>
                <div class="flex items-center gap-3 mb-2">
                    <h1 class="text-4xl font-bold">{{ time.nome }}</h1>
                    {% if time.posicao == 1 %}
                    <span class="bg-green-500 text-white text-sm font-bold
                                px-3 py-1 rounded-full">
                        1o Lugar
                    </span>
                    {% endif %}
                </div>
                <p class="text-red-200">{{ time.cidade }}</p>
            </div>

            <!-- Pontos -->
            <div class="bg-white/10 backdrop-blur rounded-xl px-6 py-4 text-center">
                <span class="text-5xl font-bold">{{ time.pontos }}</span>
                <span class="block text-red-200 text-sm">pontos</span>
            </div>
        </div>
    </div>
</div>
```

## Cards de Estatisticas

```html
<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
    <div class="bg-gray-50 rounded-xl p-4 text-center">
        <span class="text-3xl font-bold text-gray-800">{{ time.jogos }}</span>
        <span class="block text-gray-500 text-sm mt-1">Jogos</span>
    </div>
    <div class="bg-green-50 rounded-xl p-4 text-center">
        <span class="text-3xl font-bold text-green-600">{{ time.vitorias }}</span>
        <span class="block text-gray-500 text-sm mt-1">Vitorias</span>
    </div>
    <div class="bg-yellow-50 rounded-xl p-4 text-center">
        <span class="text-3xl font-bold text-yellow-600">{{ time.empates }}</span>
        <span class="block text-gray-500 text-sm mt-1">Empates</span>
    </div>
    <div class="bg-red-50 rounded-xl p-4 text-center">
        <span class="text-3xl font-bold text-red-600">{{ time.derrotas }}</span>
        <span class="block text-gray-500 text-sm mt-1">Derrotas</span>
    </div>
</div>
```

## Ultimas Partidas

```html
<div class="bg-white rounded-xl shadow-lg overflow-hidden">
    <div class="bg-gray-800 text-white px-6 py-4">
        <h2 class="text-lg font-bold">Ultimas Partidas</h2>
    </div>

    <div class="divide-y divide-gray-200">
        {% for partida in time.ultimas_partidas %}
        <div class="p-4 hover:bg-gray-50 transition-colors">
            <div class="flex items-center gap-4">
                <!-- Badge de resultado -->
                {% if partida.resultado == 'V' %}
                <span class="w-10 h-10 bg-green-500 text-white rounded-full
                            flex items-center justify-center font-bold">V</span>
                {% elif partida.resultado == 'E' %}
                <span class="w-10 h-10 bg-yellow-500 text-white rounded-full
                            flex items-center justify-center font-bold">E</span>
                {% else %}
                <span class="w-10 h-10 bg-red-500 text-white rounded-full
                            flex items-center justify-center font-bold">D</span>
                {% endif %}

                <div>
                    <div class="font-semibold text-gray-800">
                        {{ partida.time_casa.nome }} {{ partida.gols_casa }}
                        x {{ partida.gols_fora }} {{ partida.time_fora.nome }}
                    </div>
                    <div class="text-sm text-gray-500">
                        Rodada {{ partida.rodada }} - {{ partida.data|date:"d/m/Y" }}
                    </div>
                </div>
            </div>
        </div>
        {% endfor %}
    </div>
</div>
```

## Barra de Aproveitamento

```html
<div class="bg-white rounded-xl shadow-lg p-6">
    <h3 class="text-lg font-bold text-gray-800 mb-4">Aproveitamento</h3>

    <div class="mb-4">
        <div class="flex justify-between text-sm mb-2">
            <span class="text-gray-600">Aproveitamento geral</span>
            <span class="font-bold text-primary-600">{{ time.aproveitamento }}%</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3">
            <div class="bg-primary-500 h-3 rounded-full transition-all"
                 style="width: {{ time.aproveitamento }}%"></div>
        </div>
    </div>

    <!-- Ultimas 5 partidas -->
    <div class="pt-4 border-t border-gray-200">
        <span class="text-sm text-gray-600 block mb-2">Ultimas 5 partidas</span>
        <div class="flex gap-2">
            {% for resultado in time.ultimos_resultados %}
            {% if resultado == 'V' %}
            <span class="w-8 h-8 bg-green-500 text-white rounded-full
                        flex items-center justify-center font-bold text-xs">V</span>
            {% elif resultado == 'E' %}
            <span class="w-8 h-8 bg-yellow-500 text-white rounded-full
                        flex items-center justify-center font-bold text-xs">E</span>
            {% else %}
            <span class="w-8 h-8 bg-red-500 text-white rounded-full
                        flex items-center justify-center font-bold text-xs">D</span>
            {% endif %}
            {% endfor %}
        </div>
    </div>
</div>
```

## Calculo do Aproveitamento

```python
# models.py
class Time(models.Model):
    # ...

    @property
    def aproveitamento(self):
        if self.jogos == 0:
            return 0
        pontos_maximos = self.jogos * 3
        return round((self.pontos / pontos_maximos) * 100)

    @property
    def ultimos_resultados(self):
        """Retorna lista dos ultimos 5 resultados: ['V', 'V', 'D', 'E', 'V']"""
        partidas = self.get_ultimas_partidas(5)
        resultados = []
        for p in partidas:
            if p.vencedor == self:
                resultados.append('V')
            elif p.vencedor is None:
                resultados.append('E')
            else:
                resultados.append('D')
        return resultados
```
