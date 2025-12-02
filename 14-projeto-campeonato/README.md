# Módulo 14: Projeto Final - Sistema Completo de Campeonato

## A Hora da Verdade

Paulo chegou longe. Do menino que viu um campeonato sendo gerenciado em papel, ele agora domina:

- Lógica de programação
- Estruturas de dados (listas, dicionários, classes)
- Manipulação de arquivos
- Conceitos web (HTTP, cliente-servidor)
- HTML e CSS
- Django (models, views, templates)

Agora é hora de juntar tudo e criar o **sistema completo** que ele sonhou desde o início.

```
Paulo: Tá na hora. Vou criar o sistema de verdade!
       Não só times, mas PARTIDAS, RODADAS, tudo!

Mãe: E o que vai ter nesse sistema?

Paulo: Deixa eu fazer uma lista...
```

---

## O Que Vamos Criar

Um sistema web completo de campeonato de futebol com:

| Funcionalidade | Descrição |
|----------------|-----------|
| **Cadastro de Times** | Nome, cidade, estádio, fundação |
| **Registro de Partidas** | Times, placar, data, rodada |
| **Cálculo Automático** | Pontos atualizados automaticamente |
| **Classificação** | Tabela ordenada por pontos |
| **Estatísticas** | V, E, D, GP, GC, SG, aproveitamento |
| **Filtros** | Ver partidas por rodada |
| **Admin** | Painel de gestão completo |
| **Interface** | Site bonito e responsivo |

---

## Estrutura do Projeto

```
campeonato-web/
│
├── campeonato/              # Configurações do projeto
│   ├── __init__.py
│   ├── settings.py          # Configurações gerais
│   ├── urls.py              # Rotas principais
│   └── wsgi.py
│
├── times/                   # App de times
│   ├── migrations/
│   ├── templates/times/     # Templates do app
│   ├── __init__.py
│   ├── admin.py             # Config do admin
│   ├── apps.py
│   ├── models.py            # Model Time
│   ├── urls.py              # Rotas de times
│   └── views.py             # Views de times
│
├── partidas/                # App de partidas
│   ├── migrations/
│   ├── templates/partidas/  # Templates do app
│   ├── __init__.py
│   ├── admin.py             # Config do admin
│   ├── apps.py
│   ├── models.py            # Model Partida
│   ├── urls.py              # Rotas de partidas
│   └── views.py             # Views de partidas
│
├── templates/               # Templates globais
│   └── base.html            # Template base
│
├── static/                  # Arquivos estáticos
│   └── css/
│
├── media/                   # Uploads (escudos)
│
├── venv/                    # Ambiente virtual
├── manage.py
├── requirements.txt
└── popular_dados.py         # Script para popular dados
```

---

## Passo 1: Criar o Projeto

Abra o terminal (Prompt de Comando no Windows):

```bash
# Criar e entrar na pasta do projeto
cd C:\Users\SeuUsuario\Documents
mkdir campeonato-web
cd campeonato-web

# Criar ambiente virtual
python -m venv venv

# Ativar ambiente virtual (Windows)
venv\Scripts\activate

# Instalar Django e Pillow (para imagens)
pip install django pillow

# Criar projeto Django
django-admin startproject campeonato .

# Criar os dois apps
python manage.py startapp times
python manage.py startapp partidas
```

---

## Passo 2: Configurar o Projeto

### campeonato/settings.py

Edite as configurações:

```python
# Adicione os apps em INSTALLED_APPS
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'times',       # Nosso app de times
    'partidas',    # Nosso app de partidas
]

# Configure idioma e fuso horário
LANGUAGE_CODE = 'pt-br'
TIME_ZONE = 'America/Sao_Paulo'

# Configure arquivos estáticos e media
import os

STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']

MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Configure o diretório de templates global
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],  # Adicione esta linha
        # ... resto da configuração
    },
]
```

### campeonato/urls.py

Configure as rotas principais:

```python
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('times.urls')),
    path('partidas/', include('partidas.urls')),
]

# Servir arquivos de mídia em desenvolvimento
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

---

## Passo 3: Model Time

### times/models.py

```python
from django.db import models


class Time(models.Model):
    """Representa um time de futebol no campeonato."""

    # Informações básicas
    nome = models.CharField(max_length=100, unique=True)
    cidade = models.CharField(max_length=100)
    estadio = models.CharField(max_length=100, blank=True)
    fundacao = models.IntegerField(null=True, blank=True, verbose_name='Ano de fundação')
    escudo = models.ImageField(upload_to='escudos/', blank=True, null=True)

    # Estatísticas (atualizadas automaticamente)
    pontos = models.IntegerField(default=0)
    jogos = models.IntegerField(default=0)
    vitorias = models.IntegerField(default=0)
    empates = models.IntegerField(default=0)
    derrotas = models.IntegerField(default=0)
    gols_pro = models.IntegerField(default=0, verbose_name='Gols marcados')
    gols_contra = models.IntegerField(default=0, verbose_name='Gols sofridos')

    class Meta:
        ordering = ['-pontos', '-gols_pro', 'gols_contra']
        verbose_name = 'Time'
        verbose_name_plural = 'Times'

    def __str__(self):
        return self.nome

    @property
    def saldo_gols(self):
        """Calcula o saldo de gols."""
        return self.gols_pro - self.gols_contra

    @property
    def aproveitamento(self):
        """Calcula o aproveitamento em porcentagem."""
        if self.jogos == 0:
            return 0.0
        pontos_possiveis = self.jogos * 3
        return round((self.pontos / pontos_possiveis) * 100, 1)

    def recalcular_estatisticas(self):
        """Recalcula todas as estatísticas baseado nas partidas."""
        from partidas.models import Partida

        # Resetar estatísticas
        self.jogos = 0
        self.vitorias = 0
        self.empates = 0
        self.derrotas = 0
        self.gols_pro = 0
        self.gols_contra = 0
        self.pontos = 0

        # Partidas jogando em casa
        for partida in Partida.objects.filter(time_casa=self, finalizada=True):
            self.jogos += 1
            self.gols_pro += partida.gols_casa
            self.gols_contra += partida.gols_visitante

            if partida.gols_casa > partida.gols_visitante:
                self.vitorias += 1
                self.pontos += 3
            elif partida.gols_casa == partida.gols_visitante:
                self.empates += 1
                self.pontos += 1
            else:
                self.derrotas += 1

        # Partidas jogando fora
        for partida in Partida.objects.filter(time_visitante=self, finalizada=True):
            self.jogos += 1
            self.gols_pro += partida.gols_visitante
            self.gols_contra += partida.gols_casa

            if partida.gols_visitante > partida.gols_casa:
                self.vitorias += 1
                self.pontos += 3
            elif partida.gols_visitante == partida.gols_casa:
                self.empates += 1
                self.pontos += 1
            else:
                self.derrotas += 1

        self.save()
```

---

## Passo 4: Model Partida

### partidas/models.py

```python
from django.db import models
from times.models import Time


class Partida(models.Model):
    """Representa uma partida do campeonato."""

    # Times
    time_casa = models.ForeignKey(
        Time,
        on_delete=models.CASCADE,
        related_name='partidas_casa',
        verbose_name='Time mandante'
    )
    time_visitante = models.ForeignKey(
        Time,
        on_delete=models.CASCADE,
        related_name='partidas_visitante',
        verbose_name='Time visitante'
    )

    # Placar
    gols_casa = models.IntegerField(default=0, verbose_name='Gols mandante')
    gols_visitante = models.IntegerField(default=0, verbose_name='Gols visitante')

    # Informações
    rodada = models.IntegerField()
    data = models.DateTimeField()
    local = models.CharField(max_length=100, blank=True)
    finalizada = models.BooleanField(default=False)

    class Meta:
        ordering = ['rodada', 'data']
        verbose_name = 'Partida'
        verbose_name_plural = 'Partidas'

    def __str__(self):
        if self.finalizada:
            return f"{self.time_casa} {self.gols_casa} x {self.gols_visitante} {self.time_visitante}"
        return f"{self.time_casa} x {self.time_visitante}"

    @property
    def vencedor(self):
        """Retorna o time vencedor ou None se empate/não finalizada."""
        if not self.finalizada:
            return None
        if self.gols_casa > self.gols_visitante:
            return self.time_casa
        elif self.gols_visitante > self.gols_casa:
            return self.time_visitante
        return None  # Empate

    @property
    def placar(self):
        """Retorna o placar formatado."""
        if self.finalizada:
            return f"{self.gols_casa} x {self.gols_visitante}"
        return "x"

    def finalizar(self, gols_casa=None, gols_visitante=None):
        """Finaliza a partida e atualiza estatísticas dos times."""
        if gols_casa is not None:
            self.gols_casa = gols_casa
        if gols_visitante is not None:
            self.gols_visitante = gols_visitante

        self.finalizada = True
        self.save()

        # Recalcular estatísticas de ambos os times
        self.time_casa.recalcular_estatisticas()
        self.time_visitante.recalcular_estatisticas()

    def save(self, *args, **kwargs):
        # Define local como estádio do mandante se não informado
        if not self.local and self.time_casa.estadio:
            self.local = self.time_casa.estadio
        super().save(*args, **kwargs)
```

---

## Passo 5: Configurar Admin

### times/admin.py

```python
from django.contrib import admin
from .models import Time


@admin.register(Time)
class TimeAdmin(admin.ModelAdmin):
    list_display = [
        'nome', 'cidade', 'pontos', 'jogos',
        'vitorias', 'empates', 'derrotas', 'saldo_gols'
    ]
    list_filter = ['cidade']
    search_fields = ['nome', 'cidade']
    ordering = ['-pontos', '-gols_pro']

    # Campos de estatística são somente leitura
    readonly_fields = [
        'pontos', 'jogos', 'vitorias', 'empates',
        'derrotas', 'gols_pro', 'gols_contra'
    ]

    fieldsets = (
        ('Informações do Time', {
            'fields': ('nome', 'cidade', 'estadio', 'fundacao', 'escudo')
        }),
        ('Estatísticas (calculadas automaticamente)', {
            'fields': (
                'pontos', 'jogos',
                ('vitorias', 'empates', 'derrotas'),
                ('gols_pro', 'gols_contra')
            ),
            'classes': ('collapse',)
        }),
    )
```

### partidas/admin.py

```python
from django.contrib import admin
from .models import Partida


@admin.register(Partida)
class PartidaAdmin(admin.ModelAdmin):
    list_display = [
        'rodada', 'time_casa', 'placar_display',
        'time_visitante', 'data', 'finalizada'
    ]
    list_filter = ['finalizada', 'rodada']
    search_fields = ['time_casa__nome', 'time_visitante__nome']
    date_hierarchy = 'data'
    ordering = ['rodada', 'data']

    fieldsets = (
        ('Times', {
            'fields': ('time_casa', 'time_visitante')
        }),
        ('Resultado', {
            'fields': (('gols_casa', 'gols_visitante'), 'finalizada')
        }),
        ('Informações', {
            'fields': ('rodada', 'data', 'local')
        }),
    )

    def placar_display(self, obj):
        """Exibe o placar formatado."""
        if obj.finalizada:
            return f"{obj.gols_casa} x {obj.gols_visitante}"
        return "-"
    placar_display.short_description = 'Placar'

    # Ação para finalizar partidas
    actions = ['finalizar_partidas']

    def finalizar_partidas(self, request, queryset):
        count = 0
        for partida in queryset.filter(finalizada=False):
            partida.finalizar()
            count += 1
        self.message_user(request, f"{count} partida(s) finalizada(s)!")
    finalizar_partidas.short_description = "Finalizar partidas selecionadas"
```

---

## Passo 6: Views

### times/views.py

```python
from django.shortcuts import render, get_object_or_404
from .models import Time
from partidas.models import Partida


def home(request):
    """Página inicial com classificação e partidas recentes."""
    times = Time.objects.all()
    ultimas = Partida.objects.filter(finalizada=True).order_by('-data')[:5]
    proximas = Partida.objects.filter(finalizada=False).order_by('data')[:5]

    return render(request, 'times/home.html', {
        'times': times,
        'ultimas_partidas': ultimas,
        'proximas_partidas': proximas,
    })


def classificacao(request):
    """Tabela completa de classificação."""
    times = Time.objects.all()
    return render(request, 'times/classificacao.html', {'times': times})


def detalhe_time(request, time_id):
    """Página de detalhes de um time."""
    time = get_object_or_404(Time, id=time_id)

    # Buscar partidas do time
    partidas_casa = list(Partida.objects.filter(time_casa=time, finalizada=True))
    partidas_fora = list(Partida.objects.filter(time_visitante=time, finalizada=True))
    todas_partidas = sorted(
        partidas_casa + partidas_fora,
        key=lambda p: p.data,
        reverse=True
    )[:10]

    return render(request, 'times/detalhe.html', {
        'time': time,
        'partidas': todas_partidas,
    })
```

### partidas/views.py

```python
from django.shortcuts import render, get_object_or_404
from .models import Partida


def lista_partidas(request):
    """Lista de partidas com filtro por rodada."""
    rodada = request.GET.get('rodada')

    if rodada:
        partidas = Partida.objects.filter(rodada=rodada)
    else:
        partidas = Partida.objects.all()

    # Todas as rodadas disponíveis
    rodadas = Partida.objects.values_list('rodada', flat=True).distinct().order_by('rodada')

    return render(request, 'partidas/lista.html', {
        'partidas': partidas,
        'rodadas': rodadas,
        'rodada_atual': rodada,
    })


def detalhe_partida(request, partida_id):
    """Página de detalhes de uma partida."""
    partida = get_object_or_404(Partida, id=partida_id)
    return render(request, 'partidas/detalhe.html', {'partida': partida})
```

---

## Passo 7: URLs dos Apps

### times/urls.py

```python
from django.urls import path
from . import views

app_name = 'times'

urlpatterns = [
    path('', views.home, name='home'),
    path('classificacao/', views.classificacao, name='classificacao'),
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

---

## Passo 8: Template Base

Crie a pasta `templates` na raiz do projeto e o arquivo `base.html`:

### templates/base.html

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}Campeonato{% endblock %}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            min-height: 100vh;
            color: #333;
        }

        /* Navegação */
        .navbar {
            background: #fff;
            padding: 15px 30px;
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
            color: #1a1a2e;
            text-decoration: none;
        }

        .nav-links {
            display: flex;
            gap: 30px;
            list-style: none;
        }

        .nav-links a {
            color: #333;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s;
        }

        .nav-links a:hover {
            color: #e94560;
        }

        /* Container */
        .container {
            max-width: 1200px;
            margin: 30px auto;
            padding: 0 20px;
        }

        /* Cards */
        .card {
            background: #fff;
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 25px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
        }

        .card-title {
            font-size: 1.5rem;
            margin-bottom: 20px;
            color: #1a1a2e;
            border-bottom: 3px solid #e94560;
            padding-bottom: 10px;
        }

        /* Tabela */
        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            padding: 12px 15px;
            text-align: center;
            border-bottom: 1px solid #eee;
        }

        th {
            background: #1a1a2e;
            color: #fff;
            font-weight: 600;
        }

        th:first-child, td:first-child {
            text-align: center;
            width: 50px;
        }

        th:nth-child(2), td:nth-child(2) {
            text-align: left;
        }

        tbody tr:hover {
            background: #f8f9fa;
        }

        /* Posições especiais */
        .pos-1 { background: #d4edda !important; }
        .pos-1 td:first-child {
            background: #28a745;
            color: #fff;
            font-weight: bold;
        }

        .zona-rebaixamento { background: #f8d7da !important; }
        .zona-rebaixamento td:first-child {
            background: #dc3545;
            color: #fff;
        }

        /* Botões */
        .btn {
            display: inline-block;
            padding: 10px 20px;
            background: #e94560;
            color: #fff;
            text-decoration: none;
            border-radius: 5px;
            font-weight: 500;
            transition: background 0.3s;
            border: none;
            cursor: pointer;
        }

        .btn:hover {
            background: #d63050;
        }

        .btn-secondary {
            background: #6c757d;
        }

        .btn-secondary:hover {
            background: #5a6268;
        }

        /* Badges */
        .badge {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 500;
        }

        .badge-success { background: #d4edda; color: #155724; }
        .badge-warning { background: #fff3cd; color: #856404; }
        .badge-danger { background: #f8d7da; color: #721c24; }

        /* Utilitários */
        .text-center { text-align: center; }
        .text-success { color: #28a745; }
        .text-danger { color: #dc3545; }
        .mt-3 { margin-top: 30px; }
        .mb-2 { margin-bottom: 20px; }

        /* Links */
        a { color: #e94560; }
        a:hover { color: #d63050; }

        /* Stats Grid */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 15px;
            margin: 20px 0;
        }

        .stat-box {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            text-align: center;
        }

        .stat-number {
            font-size: 2rem;
            font-weight: bold;
            color: #1a1a2e;
        }

        .stat-label {
            font-size: 0.85rem;
            color: #6c757d;
            margin-top: 5px;
        }

        /* Partida Card */
        .partida-card {
            background: #f8f9fa;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 15px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .partida-times {
            font-size: 1.1rem;
        }

        .partida-placar {
            font-size: 1.5rem;
            font-weight: bold;
            color: #e94560;
            margin: 0 20px;
        }

        /* Responsivo */
        @media (max-width: 768px) {
            .nav-links { display: none; }
            table { font-size: 0.85rem; }
            th, td { padding: 8px 5px; }
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="navbar-content">
            <a href="{% url 'times:home' %}" class="logo">Campeonato</a>
            <ul class="nav-links">
                <li><a href="{% url 'times:home' %}">Inicio</a></li>
                <li><a href="{% url 'times:classificacao' %}">Classificacao</a></li>
                <li><a href="{% url 'partidas:lista' %}">Partidas</a></li>
                <li><a href="{% url 'admin:index' %}">Admin</a></li>
            </ul>
        </div>
    </nav>

    <div class="container">
        {% block content %}{% endblock %}
    </div>
</body>
</html>
```

---

## Passo 9: Templates dos Apps

### times/templates/times/home.html

```html
{% extends 'base.html' %}

{% block title %}Inicio - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <h1 class="card-title">Tabela de Classificacao</h1>

    <table>
        <thead>
            <tr>
                <th>Pos</th>
                <th>Time</th>
                <th>P</th>
                <th>J</th>
                <th>V</th>
                <th>E</th>
                <th>D</th>
                <th>GP</th>
                <th>GC</th>
                <th>SG</th>
                <th>%</th>
            </tr>
        </thead>
        <tbody>
            {% for time in times %}
            <tr class="{% if forloop.first %}pos-1{% endif %}">
                <td>{{ forloop.counter }}</td>
                <td>
                    <a href="{% url 'times:detalhe' time.id %}" style="text-decoration: none; color: #333;">
                        <strong>{{ time.nome }}</strong>
                    </a>
                </td>
                <td><strong>{{ time.pontos }}</strong></td>
                <td>{{ time.jogos }}</td>
                <td>{{ time.vitorias }}</td>
                <td>{{ time.empates }}</td>
                <td>{{ time.derrotas }}</td>
                <td>{{ time.gols_pro }}</td>
                <td>{{ time.gols_contra }}</td>
                <td class="{% if time.saldo_gols > 0 %}text-success{% elif time.saldo_gols < 0 %}text-danger{% endif %}">
                    {% if time.saldo_gols > 0 %}+{% endif %}{{ time.saldo_gols }}
                </td>
                <td>{{ time.aproveitamento }}%</td>
            </tr>
            {% empty %}
            <tr>
                <td colspan="11" class="text-center">Nenhum time cadastrado.</td>
            </tr>
            {% endfor %}
        </tbody>
    </table>
</div>

{% if proximas_partidas %}
<div class="card">
    <h2 class="card-title">Proximas Partidas</h2>
    {% for partida in proximas_partidas %}
    <div class="partida-card">
        <div class="partida-times">
            <strong>{{ partida.time_casa }}</strong>
            <span style="color: #6c757d; margin: 0 10px;">vs</span>
            <strong>{{ partida.time_visitante }}</strong>
        </div>
        <div>
            <span class="badge badge-warning">Rodada {{ partida.rodada }}</span>
        </div>
    </div>
    {% endfor %}
</div>
{% endif %}

{% if ultimas_partidas %}
<div class="card">
    <h2 class="card-title">Ultimos Resultados</h2>
    {% for partida in ultimas_partidas %}
    <div class="partida-card">
        <div class="partida-times">
            <strong>{{ partida.time_casa }}</strong>
            <span class="partida-placar">{{ partida.gols_casa }} x {{ partida.gols_visitante }}</span>
            <strong>{{ partida.time_visitante }}</strong>
        </div>
        <div>
            <span class="badge badge-success">Finalizada</span>
        </div>
    </div>
    {% endfor %}
</div>
{% endif %}
{% endblock %}
```

### times/templates/times/detalhe.html

```html
{% extends 'base.html' %}

{% block title %}{{ time.nome }} - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
        <h1 class="card-title" style="border: none; margin: 0; padding: 0;">{{ time.nome }}</h1>
        <a href="{% url 'times:home' %}" class="btn btn-secondary">Voltar</a>
    </div>

    {% if time.cidade %}
    <p style="color: #6c757d; margin-top: 10px;">
        {{ time.cidade }}{% if time.estadio %} - {{ time.estadio }}{% endif %}
        {% if time.fundacao %} (Fundado em {{ time.fundacao }}){% endif %}
    </p>
    {% endif %}

    <div class="stats-grid">
        <div class="stat-box" style="background: #e94560; color: #fff;">
            <div class="stat-number" style="color: #fff;">{{ time.pontos }}</div>
            <div class="stat-label" style="color: #fff;">Pontos</div>
        </div>
        <div class="stat-box">
            <div class="stat-number" style="color: #28a745;">{{ time.vitorias }}</div>
            <div class="stat-label">Vitorias</div>
        </div>
        <div class="stat-box">
            <div class="stat-number" style="color: #ffc107;">{{ time.empates }}</div>
            <div class="stat-label">Empates</div>
        </div>
        <div class="stat-box">
            <div class="stat-number" style="color: #dc3545;">{{ time.derrotas }}</div>
            <div class="stat-label">Derrotas</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">{{ time.gols_pro }}</div>
            <div class="stat-label">Gols Pro</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">{{ time.gols_contra }}</div>
            <div class="stat-label">Gols Contra</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">{{ time.saldo_gols }}</div>
            <div class="stat-label">Saldo</div>
        </div>
        <div class="stat-box">
            <div class="stat-number">{{ time.aproveitamento }}%</div>
            <div class="stat-label">Aproveitamento</div>
        </div>
    </div>
</div>

{% if partidas %}
<div class="card">
    <h2 class="card-title">Ultimas Partidas</h2>
    {% for partida in partidas %}
    <div class="partida-card">
        <div class="partida-times">
            <strong {% if partida.time_casa == time %}style="color: #e94560;"{% endif %}>
                {{ partida.time_casa }}
            </strong>
            <span class="partida-placar">{{ partida.gols_casa }} x {{ partida.gols_visitante }}</span>
            <strong {% if partida.time_visitante == time %}style="color: #e94560;"{% endif %}>
                {{ partida.time_visitante }}
            </strong>
        </div>
        <div>
            {% if partida.vencedor == time %}
                <span class="badge badge-success">Vitoria</span>
            {% elif partida.vencedor %}
                <span class="badge badge-danger">Derrota</span>
            {% else %}
                <span class="badge badge-warning">Empate</span>
            {% endif %}
        </div>
    </div>
    {% endfor %}
</div>
{% endif %}
{% endblock %}
```

### partidas/templates/partidas/lista.html

```html
{% extends 'base.html' %}

{% block title %}Partidas - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h1 class="card-title" style="border: none; margin: 0; padding: 0;">Partidas</h1>

        <div>
            <label for="filtro-rodada" style="margin-right: 10px;">Filtrar:</label>
            <select id="filtro-rodada" onchange="window.location.href='?rodada=' + this.value"
                    style="padding: 8px 15px; border-radius: 5px; border: 1px solid #ddd;">
                <option value="">Todas as rodadas</option>
                {% for r in rodadas %}
                <option value="{{ r }}" {% if rodada_atual == r|stringformat:"s" %}selected{% endif %}>
                    Rodada {{ r }}
                </option>
                {% endfor %}
            </select>
        </div>
    </div>

    {% if partidas %}
        {% regroup partidas by rodada as rodadas_agrupadas %}
        {% for grupo in rodadas_agrupadas %}
        <h3 style="margin: 30px 0 15px; color: #e94560;">Rodada {{ grupo.grouper }}</h3>

        {% for partida in grupo.list %}
        <div class="partida-card">
            <div class="partida-times">
                <strong>{{ partida.time_casa }}</strong>
                {% if partida.finalizada %}
                    <span class="partida-placar">{{ partida.gols_casa }} x {{ partida.gols_visitante }}</span>
                {% else %}
                    <span style="color: #6c757d; margin: 0 20px;">vs</span>
                {% endif %}
                <strong>{{ partida.time_visitante }}</strong>
            </div>
            <div style="text-align: right;">
                {% if partida.finalizada %}
                    <span class="badge badge-success">Finalizada</span>
                {% else %}
                    <span class="badge badge-warning">Agendada</span>
                {% endif %}
                <div style="font-size: 0.85rem; color: #6c757d; margin-top: 5px;">
                    {{ partida.data|date:"d/m/Y H:i" }}
                </div>
            </div>
        </div>
        {% endfor %}
        {% endfor %}
    {% else %}
        <p class="text-center" style="color: #6c757d; padding: 40px;">
            Nenhuma partida encontrada.
        </p>
    {% endif %}
</div>
{% endblock %}
```

---

## Passo 10: Criar Migrações e Rodar

```bash
# Criar migrações
python manage.py makemigrations

# Aplicar migrações
python manage.py migrate

# Criar superusuário
python manage.py createsuperuser

# Rodar o servidor
python manage.py runserver
```

Acesse:
- **Site**: http://localhost:8000
- **Admin**: http://localhost:8000/admin

---

## Passo 11: Script para Popular Dados

Crie o arquivo `popular_dados.py` na raiz do projeto:

```python
"""Script para popular o banco de dados com dados de exemplo."""

import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campeonato.settings')
django.setup()

from datetime import datetime, timedelta
from times.models import Time
from partidas.models import Partida


def criar_times():
    """Cria times de exemplo."""
    times_data = [
        {'nome': 'Flamengo', 'cidade': 'Rio de Janeiro', 'estadio': 'Maracana', 'fundacao': 1895},
        {'nome': 'Palmeiras', 'cidade': 'Sao Paulo', 'estadio': 'Allianz Parque', 'fundacao': 1914},
        {'nome': 'Sao Paulo', 'cidade': 'Sao Paulo', 'estadio': 'Morumbi', 'fundacao': 1930},
        {'nome': 'Corinthians', 'cidade': 'Sao Paulo', 'estadio': 'Neo Quimica Arena', 'fundacao': 1910},
        {'nome': 'Atletico-MG', 'cidade': 'Belo Horizonte', 'estadio': 'Mineirao', 'fundacao': 1908},
        {'nome': 'Internacional', 'cidade': 'Porto Alegre', 'estadio': 'Beira-Rio', 'fundacao': 1909},
        {'nome': 'Fluminense', 'cidade': 'Rio de Janeiro', 'estadio': 'Maracana', 'fundacao': 1902},
        {'nome': 'Gremio', 'cidade': 'Porto Alegre', 'estadio': 'Arena do Gremio', 'fundacao': 1903},
    ]

    for data in times_data:
        time, created = Time.objects.get_or_create(nome=data['nome'], defaults=data)
        if created:
            print(f"  Criado: {time.nome}")
        else:
            print(f"  Ja existe: {time.nome}")


def criar_partidas():
    """Cria partidas de exemplo."""
    times = list(Time.objects.all())

    if len(times) < 4:
        print("Cadastre pelo menos 4 times primeiro!")
        return

    # Resultados das rodadas (time_casa, time_visitante, gols_casa, gols_visitante)
    rodada1 = [
        (0, 1, 2, 1),  # Flamengo 2x1 Palmeiras
        (2, 3, 1, 1),  # Sao Paulo 1x1 Corinthians
        (4, 5, 3, 0),  # Atletico-MG 3x0 Internacional
        (6, 7, 2, 2),  # Fluminense 2x2 Gremio
    ]

    rodada2 = [
        (1, 2, 2, 0),  # Palmeiras 2x0 Sao Paulo
        (3, 4, 1, 2),  # Corinthians 1x2 Atletico-MG
        (5, 6, 0, 1),  # Internacional 0x1 Fluminense
        (7, 0, 1, 3),  # Gremio 1x3 Flamengo
    ]

    rodada3 = [
        (0, 2, 0, 0),  # Flamengo x Sao Paulo (nao jogada)
        (1, 3, 0, 0),  # Palmeiras x Corinthians (nao jogada)
        (4, 6, 0, 0),  # Atletico x Fluminense (nao jogada)
        (5, 7, 0, 0),  # Internacional x Gremio (nao jogada)
    ]

    data_base = datetime.now()

    # Criar rodada 1 (finalizada)
    print("\n  Rodada 1:")
    for i, (casa, visit, gc, gv) in enumerate(rodada1):
        partida, created = Partida.objects.get_or_create(
            time_casa=times[casa],
            time_visitante=times[visit],
            rodada=1,
            defaults={
                'gols_casa': gc,
                'gols_visitante': gv,
                'data': data_base - timedelta(days=14) + timedelta(hours=i*3),
                'finalizada': False,
            }
        )
        if created:
            partida.finalizar(gc, gv)
            print(f"    {partida}")

    # Criar rodada 2 (finalizada)
    print("\n  Rodada 2:")
    for i, (casa, visit, gc, gv) in enumerate(rodada2):
        partida, created = Partida.objects.get_or_create(
            time_casa=times[casa],
            time_visitante=times[visit],
            rodada=2,
            defaults={
                'gols_casa': gc,
                'gols_visitante': gv,
                'data': data_base - timedelta(days=7) + timedelta(hours=i*3),
                'finalizada': False,
            }
        )
        if created:
            partida.finalizar(gc, gv)
            print(f"    {partida}")

    # Criar rodada 3 (agendada)
    print("\n  Rodada 3 (agendada):")
    for i, (casa, visit, gc, gv) in enumerate(rodada3):
        partida, created = Partida.objects.get_or_create(
            time_casa=times[casa],
            time_visitante=times[visit],
            rodada=3,
            defaults={
                'gols_casa': 0,
                'gols_visitante': 0,
                'data': data_base + timedelta(days=7) + timedelta(hours=i*3),
                'finalizada': False,
            }
        )
        if created:
            print(f"    {times[casa]} x {times[visit]}")


if __name__ == '__main__':
    print("\nPopulando banco de dados...")
    print("\nCriando times:")
    criar_times()
    print("\nCriando partidas:")
    criar_partidas()
    print("\nPronto! Acesse http://localhost:8000")
```

Execute:
```bash
python popular_dados.py
```

---

## O Sistema Completo!

Paulo finalmente conseguiu! Seu sistema tem:

- **8 times** cadastrados
- **Partidas** organizadas por rodadas
- **Classificacao** atualizada automaticamente
- **Estatisticas** completas de cada time
- **Interface** bonita e profissional
- **Admin** para gerenciar tudo

```
Paulo: Mae! Vem ver! O site do campeonato ta pronto!

Mae: Deixa eu ver... nossa, que bonito!
     E posso acessar do celular?

Paulo: Pode! E de qualquer computador!
       E quando eu registrar um resultado,
       a tabela atualiza sozinha!

Mae: Parabens, filho! Voce realmente aprendeu a programar!
```

---

## Recapitulando a Jornada

De onde Paulo saiu ate onde chegou:

```
Modulo 00: Introducao (por que programar?)
    |
Modulo 01-05: Fundamentos Python
    |   - Variaveis, tipos, operadores
    |   - Condicionais, loops
    |
Modulo 06-07: Estruturas de Dados
    |   - Listas, tuplas, dicionarios
    |
Modulo 08: Funcoes
    |
Modulo 09: Orientacao a Objetos
    |   - Classes, objetos, heranca
    |
Modulo 10: Arquivos e Excecoes
    |   - JSON, persistencia, try-except
    |
Modulo 11: Introducao Web
    |   - HTTP, cliente-servidor
    |
Modulo 12: HTML e CSS
    |   - Estrutura e estilo de paginas
    |
Modulo 13: Django
    |   - Models, Views, Templates
    |
Modulo 14: PROJETO FINAL!
    +-- Sistema completo de campeonato
```

---

## Proximos Desafios

Paulo pode continuar evoluindo o sistema:

### Nivel 1: Artilharia
Adicione um model `Jogador` e registre quem fez os gols.

### Nivel 2: Sistema de Login
Implemente autenticacao para que usuarios possam ter seus proprios campeonatos.

### Nivel 3: API REST
Use Django REST Framework para criar uma API que apps mobile possam consumir.

### Nivel 4: Deploy
Coloque o sistema no ar usando PythonAnywhere ou Heroku!

---

## Parabens!

Voce completou o curso! Agora voce sabe:

- Logica de programacao
- Python e suas estruturas
- Orientacao a objetos
- Desenvolvimento web
- Django framework
- HTML e CSS
- Criar projetos reais!

**A melhor forma de aprender e PRATICANDO!**

Crie seus proprios projetos. Erre. Aprenda. Evolua.

Bem-vindo ao mundo da programacao!
