# Classificacao

A tabela de classificacao e o coracao do sistema de campeonato.

## Preview

<a href="/design-tailwind/exemplo-estatico/index.html" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors no-underline!">
  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
  </svg>
  Ver exemplo em tela cheia
</a>

## Estrutura Basica

```html
<div class="bg-white rounded-xl shadow-lg overflow-hidden">
    <!-- Cabecalho -->
    <div class="bg-gradient-to-r from-primary-500 to-purple-600 px-6 py-4">
        <h2 class="text-xl font-bold text-white">Classificacao</h2>
    </div>

    <!-- Tabela -->
    <table class="w-full">
        <thead>
            <tr class="bg-gray-50 text-gray-600 text-sm">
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
            {% for time in classificacao %}
            <tr class="border-b hover:bg-gray-50 transition-colors">
                <!-- Posicao -->
                <td class="py-3 px-4">
                    {% if forloop.counter == 1 %}
                    <span class="bg-yellow-400 text-yellow-900 w-7 h-7
                                rounded-full flex items-center justify-center
                                font-bold text-sm">
                        {{ forloop.counter }}
                    </span>
                    {% elif forloop.counter <= 4 %}
                    <span class="bg-green-100 text-green-700 w-7 h-7
                                rounded-full flex items-center justify-center
                                font-bold text-sm">
                        {{ forloop.counter }}
                    </span>
                    {% elif forloop.counter >= 7 %}
                    <span class="bg-red-100 text-red-700 w-7 h-7
                                rounded-full flex items-center justify-center
                                font-bold text-sm">
                        {{ forloop.counter }}
                    </span>
                    {% else %}
                    <span class="bg-gray-100 text-gray-600 w-7 h-7
                                rounded-full flex items-center justify-center
                                font-bold text-sm">
                        {{ forloop.counter }}
                    </span>
                    {% endif %}
                </td>

                <!-- Time -->
                <td class="py-3 px-4">
                    <a href="{% url 'time_detalhe' time.id %}"
                       class="font-semibold text-gray-800 hover:text-primary-600">
                        {{ time.nome }}
                    </a>
                </td>

                <!-- Estatisticas -->
                <td class="py-3 px-4 text-center">{{ time.jogos }}</td>
                <td class="py-3 px-4 text-center text-green-600">{{ time.vitorias }}</td>
                <td class="py-3 px-4 text-center">{{ time.empates }}</td>
                <td class="py-3 px-4 text-center text-red-600">{{ time.derrotas }}</td>
                <td class="py-3 px-4 text-center">
                    {% if time.saldo_gols > 0 %}
                    <span class="text-green-600">+{{ time.saldo_gols }}</span>
                    {% elif time.saldo_gols < 0 %}
                    <span class="text-red-600">{{ time.saldo_gols }}</span>
                    {% else %}
                    0
                    {% endif %}
                </td>

                <!-- Pontos -->
                <td class="py-3 px-4 text-center">
                    <span class="font-bold text-primary-600 text-lg">
                        {{ time.pontos }}
                    </span>
                </td>
            </tr>
            {% endfor %}
        </tbody>
    </table>
</div>
```

## Legenda de Cores

```html
<div class="flex flex-wrap gap-4 mt-4 text-sm">
    <div class="flex items-center gap-2">
        <span class="w-4 h-4 bg-yellow-400 rounded"></span>
        <span class="text-gray-600">Lider</span>
    </div>
    <div class="flex items-center gap-2">
        <span class="w-4 h-4 bg-green-100 rounded"></span>
        <span class="text-gray-600">Classificados</span>
    </div>
    <div class="flex items-center gap-2">
        <span class="w-4 h-4 bg-red-100 rounded"></span>
        <span class="text-gray-600">Zona de rebaixamento</span>
    </div>
</div>
```

## Calculo de Pontos (Python)

```python
# models.py
class Time(models.Model):
    nome = models.CharField(max_length=100)

    @property
    def pontos(self):
        return (self.vitorias * 3) + self.empates

    @property
    def saldo_gols(self):
        return self.gols_pro - self.gols_contra
```

## View para Classificacao

```python
# views.py
from django.db.models import F

def classificacao(request):
    times = Time.objects.annotate(
        pontos=F('vitorias') * 3 + F('empates'),
        saldo=F('gols_pro') - F('gols_contra')
    ).order_by('-pontos', '-saldo', '-gols_pro')

    return render(request, 'classificacao.html', {'times': times})
```

::: tip Ordenacao
A classificacao segue a ordem: Pontos > Saldo de Gols > Gols Pro.
:::
