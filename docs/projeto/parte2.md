# ⚽ Projeto Campeonato - Parte 2: Views e Templates

## 🎨 Passo 6: Views

### times/views.py

```python
from django.shortcuts import render, get_object_or_404
from .models import Time
from partidas.models import Partida

def home(request):
    """Página inicial com tabela de classificação"""
    times = Time.objects.all()
    ultimas_partidas = Partida.objects.filter(finalizada=True)[:5]
    proximas_partidas = Partida.objects.filter(finalizada=False)[:5]
    
    context = {
        'times': times,
        'ultimas_partidas': ultimas_partidas,
        'proximas_partidas': proximas_partidas,
    }
    return render(request, 'times/home.html', context)

def tabela_classificacao(request):
    """Tabela completa de classificação"""
    times = Time.objects.all()
    return render(request, 'times/tabela.html', {'times': times})

def detalhe_time(request, time_id):
    """Detalhes de um time específico"""
    time = get_object_or_404(Time, id=time_id)
    
    # Últimas 5 partidas do time
    partidas_casa = Partida.objects.filter(
        time_casa=time, 
        finalizada=True
    )[:3]
    partidas_visitante = Partida.objects.filter(
        time_visitante=time,
        finalizada=True
    )[:3]
    
    # Combinar e ordenar por data
    ultimas_partidas = sorted(
        list(partidas_casa) + list(partidas_visitante),
        key=lambda x: x.data,
        reverse=True
    )[:5]
    
    context = {
        'time': time,
        'ultimas_partidas': ultimas_partidas,
    }
    return render(request, 'times/detalhe.html', context)
```

### partidas/views.py

```python
from django.shortcuts import render, get_object_or_404
from .models import Partida

def lista_partidas(request):
    """Lista todas as partidas"""
    rodada_filtro = request.GET.get('rodada')
    
    if rodada_filtro:
        partidas = Partida.objects.filter(rodada=rodada_filtro)
    else:
        partidas = Partida.objects.all()
    
    # Todas as rodadas disponíveis
    rodadas = Partida.objects.values_list('rodada', flat=True).distinct()
    
    context = {
        'partidas': partidas,
        'rodadas': sorted(rodadas),
        'rodada_selecionada': rodada_filtro,
    }
    return render(request, 'partidas/lista.html', context)

def detalhe_partida(request, partida_id):
    """Detalhes de uma partida específica"""
    partida = get_object_or_404(Partida, id=partida_id)
    return render(request, 'partidas/detalhe.html', {'partida': partida})
```

## 🛣️ Passo 7: URLs

### times/urls.py

```python
from django.urls import path
from . import views

app_name = 'times'

urlpatterns = [
    path('', views.home, name='home'),
    path('tabela/', views.tabela_classificacao, name='tabela'),
    path('time/<int:time_id>/', views.detalhe_time, name='detalhe'),
]
```

### partidas/urls.py

```python
from django.urls import path
from . import views

app_name = 'partidas'

urlpatterns = [
    path('', views.lista_partidas, name='lista'),
    path('<int:partida_id>/', views.detalhe_partida, name='detalhe'),
]
```

## 📄 Passo 8: Templates Base

### times/templates/base.html

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}Campeonato de Futebol{% endblock %}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }

        .navbar {
            background: rgba(255, 255, 255, 0.95);
            padding: 1rem 2rem;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 100;
        }

        .navbar-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.5rem;
            font-weight: bold;
            color: #667eea;
            text-decoration: none;
        }

        .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
        }

        .nav-links a {
            text-decoration: none;
            color: #333;
            font-weight: 500;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: #667eea;
        }

        .container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 2rem;
        }

        .card {
            background: white;
            border-radius: 10px;
            padding: 2rem;
            margin-bottom: 2rem;
            box-shadow: 0 5px 20px rgba(0,0,0,0.1);
        }

        .card-title {
            font-size: 2rem;
            margin-bottom: 1.5rem;
            color: #333;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .btn {
            display: inline-block;
            padding: 0.75rem 1.5rem;
            background: #667eea;
            color: white;
            text-decoration: none;
            border-radius: 5px;
            transition: background 0.3s;
            border: none;
            cursor: pointer;
        }

        .btn:hover {
            background: #5568d3;
        }

        .btn-secondary {
            background: #6c757d;
        }

        .btn-secondary:hover {
            background: #5a6268;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid #eee;
        }

        th {
            background: #f8f9fa;
            font-weight: 600;
            color: #333;
        }

        tr:hover {
            background: #f8f9fa;
        }

        .badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 20px;
            font-size: 0.875rem;
            font-weight: 500;
        }

        .badge-success {
            background: #d4edda;
            color: #155724;
        }

        .badge-warning {
            background: #fff3cd;
            color: #856404;
        }

        .badge-danger {
            background: #f8d7da;
            color: #721c24;
        }

        .text-center {
            text-align: center;
        }

        .mt-2 {
            margin-top: 2rem;
        }

        .flex {
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        .flex-between {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="navbar-content">
            <a href="{% url 'times:home' %}" class="logo">⚽ Campeonato</a>
            <ul class="nav-links">
                <li><a href="{% url 'times:home' %}">Início</a></li>
                <li><a href="{% url 'times:tabela' %}">Tabela</a></li>
                <li><a href="{% url 'partidas:lista' %}">Partidas</a></li>
            </ul>
        </div>
    </nav>

    <div class="container">
        {% block content %}{% endblock %}
    </div>
</body>
</html>
```

### times/templates/times/home.html

```html
{% extends 'base.html' %}

{% block title %}Início - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <h1 class="card-title">🏆 Tabela de Classificação</h1>
    
    <table>
        <thead>
            <tr>
                <th>Pos</th>
                <th>Time</th>
                <th class="text-center">PTS</th>
                <th class="text-center">J</th>
                <th class="text-center">V</th>
                <th class="text-center">E</th>
                <th class="text-center">D</th>
                <th class="text-center">GP</th>
                <th class="text-center">GC</th>
                <th class="text-center">SG</th>
            </tr>
        </thead>
        <tbody>
            {% for time in times %}
            <tr>
                <td><strong>{{ forloop.counter }}º</strong></td>
                <td>
                    <a href="{% url 'times:detalhe' time.id %}" style="text-decoration: none; color: #333;">
                        <strong>{{ time.nome }}</strong>
                    </a>
                </td>
                <td class="text-center"><strong>{{ time.pontos }}</strong></td>
                <td class="text-center">{{ time.jogos }}</td>
                <td class="text-center">{{ time.vitorias }}</td>
                <td class="text-center">{{ time.empates }}</td>
                <td class="text-center">{{ time.derrotas }}</td>
                <td class="text-center">{{ time.gols_marcados }}</td>
                <td class="text-center">{{ time.gols_sofridos }}</td>
                <td class="text-center">
                    {% if time.saldo_gols > 0 %}
                        <span style="color: green;">+{{ time.saldo_gols }}</span>
                    {% elif time.saldo_gols < 0 %}
                        <span style="color: red;">{{ time.saldo_gols }}</span>
                    {% else %}
                        0
                    {% endif %}
                </td>
            </tr>
            {% empty %}
            <tr>
                <td colspan="10" class="text-center">Nenhum time cadastrado ainda.</td>
            </tr>
            {% endfor %}
        </tbody>
    </table>
</div>

<div class="card">
    <h2 class="card-title">⚡ Próximas Partidas</h2>
    {% if proximas_partidas %}
        {% for partida in proximas_partidas %}
        <div class="flex-between" style="padding: 1rem; border-bottom: 1px solid #eee;">
            <div>
                <strong>{{ partida.time_casa }}</strong> vs <strong>{{ partida.time_visitante }}</strong>
            </div>
            <div>
                <span class="badge badge-warning">Rodada {{ partida.rodada }}</span>
            </div>
        </div>
        {% endfor %}
    {% else %}
        <p>Nenhuma partida agendada.</p>
    {% endif %}
</div>

<div class="card">
    <h2 class="card-title">📊 Últimas Partidas</h2>
    {% if ultimas_partidas %}
        {% for partida in ultimas_partidas %}
        <div class="flex-between" style="padding: 1rem; border-bottom: 1px solid #eee;">
            <div>
                <strong>{{ partida.time_casa }}</strong>
                <span style="margin: 0 1rem; font-size: 1.25rem; font-weight: bold;">
                    {{ partida.gols_casa }} x {{ partida.gols_visitante }}
                </span>
                <strong>{{ partida.time_visitante }}</strong>
            </div>
            <div>
                <span class="badge badge-success">Finalizada</span>
            </div>
        </div>
        {% endfor %}
    {% else %}
        <p>Nenhuma partida finalizada ainda.</p>
    {% endif %}
</div>
{% endblock %}
```

## 🎓 Próxima Parte:

**Parte 3 - Templates Restantes e Finalização**

Continue no arquivo `PROJETO_PARTE3.md`
