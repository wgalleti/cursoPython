# Módulo 13: Django - O Framework Web Python

## O Problema do Pedro

Pedro agora sabe criar páginas bonitas com HTML e CSS. Mas tem um problema sério:

```
Pedro: Cadastrei mais um time no campeonato!

Amigo: Legal, deixa eu ver no site...

Pedro: Peraí, preciso editar o HTML, adicionar uma nova
       linha na tabela, atualizar os pontos...

Amigo: Toda vez que muda algo você edita o HTML na mão?

Pedro: É...

Amigo: E se tiver 50 times? 200 partidas?
       Você vai editar manualmente tudo isso?

Pedro: ... não tinha pensado nisso.
```

O problema é claro: **páginas HTML estáticas não funcionam para dados que mudam**. Pedro precisa de algo que:

1. Guarde os dados num banco de dados
2. Gere o HTML automaticamente a partir dos dados
3. Permita cadastrar/editar pelo próprio site
4. Não precise editar código para adicionar um time

A solução? Um **framework web** - e em Python, o rei é o **Django**.

---

## O Que é Django?

Django é um framework web em Python que facilita criar sites complexos rapidamente. Empresas como Instagram, Spotify, Pinterest e Dropbox usam Django.

Por que Django?

| Característica | Benefício |
|----------------|-----------|
| **Batteries included** | Vem com tudo pronto (admin, auth, ORM) |
| **Seguro por padrão** | Protege contra ataques comuns |
| **Escalável** | Aguenta milhões de usuários |
| **ORM poderoso** | Banco de dados sem escrever SQL |
| **Admin automático** | Painel de gestão de graça |
| **Documentação excelente** | Fácil de aprender |

O lema do Django: **"O framework web para perfeccionistas com prazos"**.

---

## Instalando Django no Windows

### Passo 1: Verificar Python

Abra o Prompt de Comando (cmd):

```bash
python --version
```

Deve aparecer Python 3.8 ou superior.

### Passo 2: Criar Pasta do Projeto

```bash
cd C:\Users\SeuUsuario\Documents
mkdir campeonato-web
cd campeonato-web
```

### Passo 3: Criar Ambiente Virtual

Ambiente virtual isola as bibliotecas do projeto:

```bash
python -m venv venv
```

### Passo 4: Ativar o Ambiente Virtual

```bash
venv\Scripts\activate
```

Você verá `(venv)` no início da linha - isso significa que está ativo!

```
(venv) C:\Users\SeuUsuario\Documents\campeonato-web>
```

**Importante:** Sempre ative o ambiente virtual antes de trabalhar no projeto.

### Passo 5: Instalar Django

```bash
pip install django
```

### Passo 6: Verificar Instalação

```bash
python -m django --version
```

Deve mostrar algo como `5.0.1`.

---

## Criando o Projeto Django

### Criar a Estrutura

```bash
django-admin startproject campeonato .
```

O ponto (.) no final é importante - cria os arquivos na pasta atual.

### Estrutura Criada

```
campeonato-web/
├── campeonato/           # Pasta de configurações
│   ├── __init__.py       # Indica que é um pacote Python
│   ├── settings.py       # Configurações do projeto
│   ├── urls.py           # Rotas principais
│   ├── asgi.py           # Para servidores assíncronos
│   └── wsgi.py           # Para servidores tradicionais
├── venv/                 # Ambiente virtual
└── manage.py             # Ferramenta de linha de comando
```

### Testar o Servidor

```bash
python manage.py runserver
```

Abra o navegador em `http://localhost:8000`:

```
    ____  _
   / __ \(_)___ _____  ____ _____
  / / / / / __ `/ __ \/ __ `/ __ \
 / /_/ / / /_/ / / / / /_/ / /_/ /
/_____/_/\__,_/_/ /_/\__, /\____/
                    /____/

The install worked successfully! Congratulations!
```

Funciona! Django está rodando!

Para parar o servidor: `Ctrl + C`

---

## Apps Django: Organizando o Código

Django organiza funcionalidades em **apps** - módulos independentes que podem ser reutilizados.

### Criar App de Times

```bash
python manage.py startapp times
```

### Estrutura do App

```
times/
├── migrations/          # Histórico de mudanças no banco
│   └── __init__.py
├── __init__.py
├── admin.py            # Configuração do painel admin
├── apps.py             # Configuração do app
├── models.py           # Modelos (tabelas do banco)
├── tests.py            # Testes automatizados
└── views.py            # Lógica das páginas
```

### Registrar o App

Edite `campeonato/settings.py`:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'times',  # Adicione seu app aqui!
]
```

Também configure o idioma e fuso horário:

```python
LANGUAGE_CODE = 'pt-br'
TIME_ZONE = 'America/Sao_Pedro'
```

---

## Models: Definindo os Dados

**Models** são classes Python que viram tabelas no banco de dados. É aqui que a mágica acontece!

### O Time em Django

Edite `times/models.py`:

```python
from django.db import models


class Time(models.Model):
    """Representa um time de futebol."""

    nome = models.CharField(max_length=100)
    cidade = models.CharField(max_length=100, blank=True)
    fundacao = models.IntegerField(null=True, blank=True)

    # Estatísticas do campeonato
    pontos = models.IntegerField(default=0)
    jogos = models.IntegerField(default=0)
    vitorias = models.IntegerField(default=0)
    empates = models.IntegerField(default=0)
    derrotas = models.IntegerField(default=0)
    gols_pro = models.IntegerField(default=0)
    gols_contra = models.IntegerField(default=0)

    class Meta:
        ordering = ['-pontos', '-gols_pro']  # Ordena por pontos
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
            return 0
        max_pontos = self.jogos * 3
        return round((self.pontos / max_pontos) * 100, 1)
```

### Tipos de Campos

| Campo | Uso |
|-------|-----|
| `CharField` | Texto curto (nome, cidade) |
| `TextField` | Texto longo (descrição) |
| `IntegerField` | Números inteiros |
| `DecimalField` | Números decimais |
| `BooleanField` | True/False |
| `DateField` | Data |
| `DateTimeField` | Data e hora |
| `ForeignKey` | Relacionamento (chave estrangeira) |

### Opções de Campos

```python
# Exemplos de opções
nome = models.CharField(max_length=100)           # Obrigatório
cidade = models.CharField(max_length=100, blank=True)  # Pode ser vazio
fundacao = models.IntegerField(null=True, blank=True)  # Pode ser nulo
pontos = models.IntegerField(default=0)           # Valor padrão
```

---

## Migrations: Criando o Banco de Dados

Django usa **migrations** para controlar mudanças no banco de dados.

### Criar Migrations

```bash
python manage.py makemigrations
```

Saída:
```
Migrations for 'times':
  times/migrations/0001_initial.py
    - Create model Time
```

### Aplicar Migrations

```bash
python manage.py migrate
```

Saída:
```
Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions, times
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  ...
  Applying times.0001_initial... OK
```

O banco de dados foi criado! (arquivo `db.sqlite3`)

### Regra de Ouro

Sempre que mudar um model:
1. `python manage.py makemigrations`
2. `python manage.py migrate`

---

## Admin: Painel de Gestão Grátis

Uma das melhores features do Django é o **admin automático**.

### Criar Superusuário

```bash
python manage.py createsuperuser
```

```
Username: admin
Email: admin@exemplo.com
Password: ********
Password (again): ********
Superuser created successfully.
```

### Registrar Model no Admin

Edite `times/admin.py`:

```python
from django.contrib import admin
from .models import Time


@admin.register(Time)
class TimeAdmin(admin.ModelAdmin):
    list_display = ['nome', 'pontos', 'jogos', 'vitorias', 'empates', 'derrotas', 'saldo_gols']
    list_filter = ['pontos']
    search_fields = ['nome', 'cidade']
    ordering = ['-pontos']
```

### Acessar o Admin

1. Rode o servidor: `python manage.py runserver`
2. Acesse: `http://localhost:8000/admin`
3. Faça login com o superusuário

Você terá um painel completo para:
- Adicionar times
- Editar informações
- Deletar registros
- Pesquisar e filtrar

**Sem escrever uma linha de HTML!**

---

## Views: A Lógica das Páginas

**Views** são funções que recebem uma requisição e retornam uma resposta.

### Criando Views

Edite `times/views.py`:

```python
from django.shortcuts import render, get_object_or_404
from .models import Time


def home(request):
    """Página inicial."""
    return render(request, 'times/home.html')


def lista_times(request):
    """Lista todos os times."""
    times = Time.objects.all()  # Busca todos os times do banco
    return render(request, 'times/lista.html', {'times': times})


def classificacao(request):
    """Mostra tabela de classificação."""
    times = Time.objects.all().order_by('-pontos', '-gols_pro')
    return render(request, 'times/classificacao.html', {'times': times})


def detalhe_time(request, time_id):
    """Mostra detalhes de um time."""
    time = get_object_or_404(Time, id=time_id)
    return render(request, 'times/detalhe.html', {'time': time})
```

### O Que Acontece

1. `request` - contém dados da requisição HTTP
2. `Time.objects.all()` - busca todos os times do banco
3. `render()` - combina template HTML com dados
4. `{'times': times}` - passa variáveis para o template

---

## URLs: As Rotas

**URLs** conectam endereços web às views.

### URLs do App

Crie `times/urls.py`:

```python
from django.urls import path
from . import views

app_name = 'times'

urlpatterns = [
    path('', views.home, name='home'),
    path('times/', views.lista_times, name='lista'),
    path('times/<int:time_id>/', views.detalhe_time, name='detalhe'),
    path('classificacao/', views.classificacao, name='classificacao'),
]
```

### URLs do Projeto

Edite `campeonato/urls.py`:

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('times.urls')),  # Inclui as URLs do app times
]
```

### Como Funciona

| URL | View | Nome |
|-----|------|------|
| `/` | `home` | `times:home` |
| `/times/` | `lista_times` | `times:lista` |
| `/times/1/` | `detalhe_time` | `times:detalhe` |
| `/classificacao/` | `classificacao` | `times:classificacao` |

---

## Templates: HTML Dinâmico

**Templates** são arquivos HTML com superpoderes Django.

### Criar Estrutura de Templates

```
times/
├── templates/
│   └── times/
│       ├── base.html          # Template base
│       ├── home.html          # Página inicial
│       ├── lista.html         # Lista de times
│       ├── classificacao.html # Tabela de classificação
│       └── detalhe.html       # Detalhes do time
```

### Template Base

`times/templates/times/base.html`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}Campeonato{% endblock %}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, sans-serif;
            background-color: #f5f5f5;
            line-height: 1.6;
        }
        .header {
            background-color: #2c3e50;
            color: white;
            padding: 20px;
            text-align: center;
        }
        .nav {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 15px;
        }
        .nav a {
            color: white;
            text-decoration: none;
            padding: 8px 16px;
            border-radius: 5px;
        }
        .nav a:hover { background-color: #34495e; }
        .container {
            max-width: 900px;
            margin: 30px auto;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .footer {
            background-color: #2c3e50;
            color: white;
            text-align: center;
            padding: 15px;
            margin-top: 30px;
        }
    </style>
</head>
<body>
    <header class="header">
        <h1>Campeonato de Futebol</h1>
        <nav class="nav">
            <a href="{% url 'times:home' %}">Início</a>
            <a href="{% url 'times:lista' %}">Times</a>
            <a href="{% url 'times:classificacao' %}">Classificação</a>
            <a href="{% url 'admin:index' %}">Admin</a>
        </nav>
    </header>

    <main class="container">
        {% block content %}{% endblock %}
    </main>

    <footer class="footer">
        <p>Sistema de Campeonato - by Pedro</p>
    </footer>
</body>
</html>
```

### Página Inicial

`times/templates/times/home.html`:

```html
{% extends 'times/base.html' %}

{% block title %}Início - Campeonato{% endblock %}

{% block content %}
<h2>Bem-vindo ao Sistema de Campeonato!</h2>
<p>Gerencie times, partidas e classificação do seu campeonato de futebol.</p>

<div style="margin-top: 20px;">
    <a href="{% url 'times:lista' %}" style="padding: 10px 20px; background: #3498db; color: white; text-decoration: none; border-radius: 5px;">Ver Times</a>
    <a href="{% url 'times:classificacao' %}" style="padding: 10px 20px; background: #27ae60; color: white; text-decoration: none; border-radius: 5px; margin-left: 10px;">Ver Classificação</a>
</div>
{% endblock %}
```

### Lista de Times

`times/templates/times/lista.html`:

```html
{% extends 'times/base.html' %}

{% block title %}Times - Campeonato{% endblock %}

{% block content %}
<h2>Times Cadastrados</h2>

{% if times %}
<ul style="list-style: none; margin-top: 20px;">
    {% for time in times %}
    <li style="padding: 15px; border-bottom: 1px solid #ddd;">
        <a href="{% url 'times:detalhe' time.id %}" style="font-size: 18px; color: #2c3e50; text-decoration: none;">
            {{ time.nome }}
        </a>
        <span style="color: #7f8c8d; margin-left: 10px;">
            {{ time.pontos }} pontos
        </span>
    </li>
    {% endfor %}
</ul>
{% else %}
<p style="margin-top: 20px; color: #7f8c8d;">
    Nenhum time cadastrado ainda.
    <a href="{% url 'admin:times_time_add' %}">Cadastrar no Admin</a>
</p>
{% endif %}
{% endblock %}
```

### Tabela de Classificação

`times/templates/times/classificacao.html`:

```html
{% extends 'times/base.html' %}

{% block title %}Classificação - Campeonato{% endblock %}

{% block content %}
<h2>Tabela de Classificação</h2>

<table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
    <thead style="background-color: #2c3e50; color: white;">
        <tr>
            <th style="padding: 12px;">Pos</th>
            <th style="padding: 12px; text-align: left;">Time</th>
            <th style="padding: 12px;">P</th>
            <th style="padding: 12px;">J</th>
            <th style="padding: 12px;">V</th>
            <th style="padding: 12px;">E</th>
            <th style="padding: 12px;">D</th>
            <th style="padding: 12px;">GP</th>
            <th style="padding: 12px;">GC</th>
            <th style="padding: 12px;">SG</th>
        </tr>
    </thead>
    <tbody>
        {% for time in times %}
        <tr style="{% if forloop.first %}background-color: #d4edda;{% endif %}border-bottom: 1px solid #ddd;">
            <td style="padding: 12px; text-align: center; {% if forloop.first %}background-color: #28a745; color: white; font-weight: bold;{% endif %}">
                {{ forloop.counter }}
            </td>
            <td style="padding: 12px;">
                <a href="{% url 'times:detalhe' time.id %}" style="color: #2c3e50; text-decoration: none;">
                    {{ time.nome }}
                </a>
            </td>
            <td style="padding: 12px; text-align: center; font-weight: bold;">{{ time.pontos }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.jogos }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.vitorias }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.empates }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.derrotas }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.gols_pro }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.gols_contra }}</td>
            <td style="padding: 12px; text-align: center;">{{ time.saldo_gols }}</td>
        </tr>
        {% empty %}
        <tr>
            <td colspan="10" style="padding: 20px; text-align: center; color: #7f8c8d;">
                Nenhum time cadastrado.
            </td>
        </tr>
        {% endfor %}
    </tbody>
</table>
{% endblock %}
```

### Detalhe do Time

`times/templates/times/detalhe.html`:

```html
{% extends 'times/base.html' %}

{% block title %}{{ time.nome }} - Campeonato{% endblock %}

{% block content %}
<h2>{{ time.nome }}</h2>

{% if time.cidade %}
<p style="color: #7f8c8d;">{{ time.cidade }}{% if time.fundacao %} - Fundado em {{ time.fundacao }}{% endif %}</p>
{% endif %}

<div style="display: flex; gap: 20px; margin-top: 30px; flex-wrap: wrap;">
    <div style="background: #3498db; color: white; padding: 20px; border-radius: 10px; text-align: center; min-width: 100px;">
        <div style="font-size: 32px; font-weight: bold;">{{ time.pontos }}</div>
        <div>Pontos</div>
    </div>
    <div style="background: #27ae60; color: white; padding: 20px; border-radius: 10px; text-align: center; min-width: 100px;">
        <div style="font-size: 32px; font-weight: bold;">{{ time.vitorias }}</div>
        <div>Vitórias</div>
    </div>
    <div style="background: #f39c12; color: white; padding: 20px; border-radius: 10px; text-align: center; min-width: 100px;">
        <div style="font-size: 32px; font-weight: bold;">{{ time.empates }}</div>
        <div>Empates</div>
    </div>
    <div style="background: #e74c3c; color: white; padding: 20px; border-radius: 10px; text-align: center; min-width: 100px;">
        <div style="font-size: 32px; font-weight: bold;">{{ time.derrotas }}</div>
        <div>Derrotas</div>
    </div>
</div>

<h3 style="margin-top: 30px;">Estatísticas</h3>
<table style="margin-top: 15px; border-collapse: collapse;">
    <tr>
        <td style="padding: 10px; border-bottom: 1px solid #ddd;">Jogos</td>
        <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">{{ time.jogos }}</td>
    </tr>
    <tr>
        <td style="padding: 10px; border-bottom: 1px solid #ddd;">Gols Pró</td>
        <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">{{ time.gols_pro }}</td>
    </tr>
    <tr>
        <td style="padding: 10px; border-bottom: 1px solid #ddd;">Gols Contra</td>
        <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">{{ time.gols_contra }}</td>
    </tr>
    <tr>
        <td style="padding: 10px; border-bottom: 1px solid #ddd;">Saldo de Gols</td>
        <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">{{ time.saldo_gols }}</td>
    </tr>
    <tr>
        <td style="padding: 10px;">Aproveitamento</td>
        <td style="padding: 10px; font-weight: bold;">{{ time.aproveitamento }}%</td>
    </tr>
</table>

<div style="margin-top: 30px;">
    <a href="{% url 'times:classificacao' %}" style="color: #3498db;">← Voltar para classificação</a>
</div>
{% endblock %}
```

---

## Sintaxe de Templates

### Variáveis

```html
{{ time.nome }}           <!-- Exibe o nome do time -->
{{ time.pontos }}         <!-- Exibe os pontos -->
{{ time.saldo_gols }}     <!-- Chama @property -->
```

### Tags de Controle

```html
{% if time.pontos > 10 %}
    <span>Líder!</span>
{% elif time.pontos > 5 %}
    <span>Bem posicionado</span>
{% else %}
    <span>Precisa melhorar</span>
{% endif %}

{% for time in times %}
    <li>{{ time.nome }}</li>
{% empty %}
    <li>Nenhum time</li>
{% endfor %}
```

### Variáveis do Loop

```html
{% for time in times %}
    {{ forloop.counter }}     <!-- 1, 2, 3... -->
    {{ forloop.counter0 }}    <!-- 0, 1, 2... -->
    {{ forloop.first }}       <!-- True se primeiro -->
    {{ forloop.last }}        <!-- True se último -->
{% endfor %}
```

### URLs

```html
<a href="{% url 'times:lista' %}">Ver Times</a>
<a href="{% url 'times:detalhe' time.id %}">Ver {{ time.nome }}</a>
```

### Herança de Templates

```html
<!-- No template filho -->
{% extends 'times/base.html' %}

{% block title %}Meu Título{% endblock %}

{% block content %}
    Conteúdo da página aqui
{% endblock %}
```

---

## Fluxo Completo Django

```
                    URL (/classificacao/)
                           │
                           ▼
                    urls.py (roteia)
                           │
                           ▼
                    views.py (processa)
                           │
                           ▼
                    models.py (busca dados)
                           │
                           ▼
                    templates/ (gera HTML)
                           │
                           ▼
                    Navegador (exibe)
```

Quando o usuário acessa `/classificacao/`:

1. **urls.py** encontra a rota e chama `views.classificacao`
2. **views.py** busca os times com `Time.objects.all()`
3. **models.py** consulta o banco de dados
4. **templates/** gera o HTML com os dados
5. **Navegador** recebe e exibe a página

---

## Comandos Django Essenciais

```bash
# Criar projeto
django-admin startproject nome_projeto .

# Criar app
python manage.py startapp nome_app

# Criar migrações
python manage.py makemigrations

# Aplicar migrações
python manage.py migrate

# Criar superusuário
python manage.py createsuperuser

# Rodar servidor
python manage.py runserver

# Shell interativo
python manage.py shell

# Ver ajuda
python manage.py help
```

---

## Em Outras Linguagens

Cada linguagem tem seus frameworks web equivalentes:

### Ruby on Rails
```ruby
# Model
class Time < ApplicationRecord
  belongs_to :campeonato
end

# Controller
class TimesController < ApplicationController
  def index
    @times = Time.all
  end
end
```

### JavaScript (Express + Sequelize)
```javascript
// Model
const Time = sequelize.define('Time', {
  nome: DataTypes.STRING,
  pontos: DataTypes.INTEGER
});

// Route
app.get('/times', async (req, res) => {
  const times = await Time.findAll();
  res.render('times/lista', { times });
});
```

### Java (Spring Boot)
```java
// Model
@Entity
public class Time {
    @Id @GeneratedValue
    private Long id;
    private String nome;
    private Integer pontos;
}

// Controller
@Controller
public class TimeController {
    @GetMapping("/times")
    public String lista(Model model) {
        model.addAttribute("times", timeRepo.findAll());
        return "times/lista";
    }
}
```

### Go (Gin + GORM)
```go
// Model
type Time struct {
    gorm.Model
    Nome   string
    Pontos int
}

// Handler
func ListaTimes(c *gin.Context) {
    var times []Time
    db.Find(&times)
    c.HTML(200, "times/lista.html", gin.H{"times": times})
}
```

O padrão **MVC/MTV** é comum em todos!

---

## Para Estudar Mais

### Vídeos Recomendados

1. **Django em 1 Hora**
   - https://www.youtube.com/watch?v=YB7k_Jq63sc
   - Visão geral do framework

2. **Tutorial Django Completo**
   - https://www.youtube.com/watch?v=vsT7ggbZPMM
   - Projeto do zero ao deploy

3. **Django Girls Tutorial**
   - https://www.youtube.com/watch?v=UmljXZIypDc
   - Abordagem para iniciantes

4. **Django REST Framework**
   - https://www.youtube.com/watch?v=cJveiktaOSQ
   - Criando APIs com Django

5. **Deploy Django**
   - https://www.youtube.com/watch?v=Vkwl9sFkOQs
   - Colocando no ar

### Documentação Oficial

- Django: https://docs.djangoproject.com/
- Django Girls: https://tutorial.djangogirls.org/pt/

---

## Conceitos-Chave

| Conceito | Definição |
|----------|-----------|
| **Framework** | Ferramenta que facilita desenvolvimento |
| **Model** | Classe que representa dados (tabela) |
| **View** | Função que processa requisições |
| **Template** | Arquivo HTML com sintaxe Django |
| **URL** | Rota que conecta endereço à view |
| **Migration** | Controle de versão do banco |
| **ORM** | Manipula banco sem SQL |
| **Admin** | Painel de gestão automático |
| **App** | Módulo/componente do projeto |

---

## Desafio: Sistema Básico Funcionando

Configure um projeto Django completo:

1. Crie o projeto `campeonato`
2. Crie o app `times`
3. Defina o model `Time`
4. Configure o admin
5. Crie as views e URLs
6. Faça os templates
7. Cadastre 4 times pelo admin
8. Visualize a classificação no navegador

---

## O Que Vem Pela Frente

Pedro agora tem um sistema web funcionando:

```
Pedro: Mãe, vem ver! Agora é um site DE VERDADE!

Mãe: Deixa eu acessar... nossa, tem até login!

Pedro: E olha, cadastro os times pelo painel admin.
       A classificação atualiza automaticamente!

Mãe: Mas e as partidas? Quero ver os jogos.

Pedro: Hmm... ainda não tem. Preciso adicionar!
```

No próximo módulo, Pedro vai completar o **Projeto Final** - adicionando partidas, registro de resultados e tudo que falta para o sistema ficar completo!

---

## Recapitulando

A jornada do Pedro na web:

```
Módulo 11: Entendeu a web (HTTP, cliente-servidor)
    │
    ▼
Módulo 12: Aprendeu HTML/CSS (estrutura e estilo)
    │
    ▼
Módulo 13: Conheceu Django (framework Python)
    │
    │  - Models (banco de dados)
    │  - Views (lógica)
    │  - Templates (HTML dinâmico)
    │  - URLs (rotas)
    │  - Admin (painel)
    │
    ▼
Módulo 14: Projeto Completo (sistema final!)
```

A transformação:
```
ANTES (Python puro):          DEPOIS (Django):
--------------------          ----------------
Terminal                  →   Navegador
print()                   →   Templates HTML
input()                   →   Formulários
arquivo.json              →   Banco de dados
Só 1 usuário              →   Múltiplos usuários
```
