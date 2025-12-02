# Partidas

Pagina que lista todas as partidas organizadas por rodada.

## Preview

<a href="/design-tailwind/exemplo-estatico/partidas.html" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors no-underline!">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
  Ver exemplo em tela cheia
</a>

## Estrutura por Rodada

```html
<div class="space-y-8">
    {% for rodada in rodadas %}
    <div class="bg-white rounded-xl shadow-lg overflow-hidden">
        <!-- Header da Rodada -->
        <div class="{% if rodada.proxima %}bg-amber-500{% elif rodada.recente %}bg-green-500{% else %}bg-primary-500{% endif %}
                    text-white px-6 py-4 flex justify-between items-center">
            <h2 class="text-xl font-bold flex items-center gap-2">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Rodada {{ rodada.numero }}
            </h2>
            <span class="bg-white/20 px-3 py-1 rounded-full text-sm">
                {% if rodada.proxima %}Proximas{% else %}Finalizada{% endif %}
            </span>
        </div>

        <!-- Lista de Partidas -->
        <div class="divide-y divide-gray-100">
            {% for partida in rodada.partidas %}
            <div class="p-6 hover:bg-gray-50 transition-colors">
                <!-- Conteudo da partida -->
            </div>
            {% endfor %}
        </div>
    </div>
    {% endfor %}
</div>
```

## Partida Agendada

```html
<div class="flex items-center justify-center gap-4">
    <!-- Time Casa -->
    <div class="text-right flex-1">
        <span class="font-bold text-gray-800 text-lg">{{ partida.time_casa.nome }}</span>
    </div>

    <!-- Data/Hora -->
    <div class="bg-amber-100 text-amber-700 px-5 py-3 rounded-xl
                font-bold text-center min-w-[120px]">
        <div class="text-xs text-amber-600 mb-1">
            {{ partida.data|date:"D, d/m" }}
        </div>
        <div class="text-xl">{{ partida.hora|time:"H:i" }}</div>
    </div>

    <!-- Time Visitante -->
    <div class="text-left flex-1">
        <span class="font-bold text-gray-800 text-lg">{{ partida.time_fora.nome }}</span>
    </div>
</div>
```

## Partida Finalizada

```html
<div class="flex items-center justify-center gap-4">
    <!-- Time Casa -->
    <div class="text-right flex-1">
        <span class="font-bold text-gray-800 text-lg">{{ partida.time_casa.nome }}</span>
        {% if partida.gols_casa > partida.gols_fora %}
        <span class="block text-xs text-green-600 font-semibold">Vencedor</span>
        {% endif %}
    </div>

    <!-- Placar -->
    <div class="bg-primary-100 text-primary-800 px-5 py-3 rounded-xl
                font-bold text-center min-w-[120px]">
        <div class="text-2xl">{{ partida.gols_casa }} x {{ partida.gols_fora }}</div>
        {% if partida.gols_casa == partida.gols_fora %}
        <div class="text-xs">Empate</div>
        {% endif %}
    </div>

    <!-- Time Visitante -->
    <div class="text-left flex-1">
        <span class="font-bold text-gray-800 text-lg">{{ partida.time_fora.nome }}</span>
        {% if partida.gols_fora > partida.gols_casa %}
        <span class="block text-xs text-green-600 font-semibold">Vencedor</span>
        {% endif %}
    </div>
</div>
```

## Filtros

```html
<div class="bg-white rounded-xl shadow p-4 mb-6">
    <div class="flex flex-wrap gap-4 items-center">
        <span class="text-gray-600 font-medium">Filtrar por:</span>

        <select class="bg-gray-100 border-0 rounded-lg px-4 py-2
                       focus:ring-2 focus:ring-primary-500">
            <option value="">Todas as rodadas</option>
            {% for i in rodadas %}
            <option value="{{ i.numero }}">Rodada {{ i.numero }}</option>
            {% endfor %}
        </select>

        <select class="bg-gray-100 border-0 rounded-lg px-4 py-2
                       focus:ring-2 focus:ring-primary-500">
            <option value="">Todos os status</option>
            <option value="agendada">Agendadas</option>
            <option value="finalizada">Finalizadas</option>
        </select>
    </div>
</div>
```

## Model de Partida

```python
# models.py
class Partida(models.Model):
    rodada = models.PositiveIntegerField()
    time_casa = models.ForeignKey(Time, on_delete=models.CASCADE, related_name='partidas_casa')
    time_fora = models.ForeignKey(Time, on_delete=models.CASCADE, related_name='partidas_fora')
    gols_casa = models.PositiveIntegerField(null=True, blank=True)
    gols_fora = models.PositiveIntegerField(null=True, blank=True)
    data = models.DateField()
    hora = models.TimeField()

    @property
    def finalizada(self):
        return self.gols_casa is not None and self.gols_fora is not None

    @property
    def vencedor(self):
        if not self.finalizada:
            return None
        if self.gols_casa > self.gols_fora:
            return self.time_casa
        elif self.gols_fora > self.gols_casa:
            return self.time_fora
        return None  # Empate
```
