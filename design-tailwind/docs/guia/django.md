# Integracao com Django

Os templates foram projetados para funcionar perfeitamente com Django. Veja como integrar.

## Estrutura de Templates

No Django, organize seus templates assim:

```
meu_projeto/
├── campeonato/
│   ├── templates/
│   │   └── campeonato/
│   │       ├── base.html
│   │       ├── home.html
│   │       ├── times/
│   │       │   ├── lista.html
│   │       │   └── detalhe.html
│   │       └── partidas/
│   │           └── lista.html
│   ├── views.py
│   └── models.py
└── static/
    └── css/
```

## Template Base

O `base.html` serve como template pai para todas as paginas:

```django
{% load static %}
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{% block title %}Campeonato{% endblock %}</title>

    <script src="https://cdn.tailwindcss.com"></script>
    <script>
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    primary: { 500: '#8b5cf6', 600: '#7c3aed' },
                    secondary: { 500: '#64748b', 600: '#475569' },
                }
            }
        }
    }
    </script>
</head>
<body class="bg-gray-100 min-h-screen">
    {% block content %}{% endblock %}
</body>
</html>
```

## Convertendo HTML Estatico

### Antes (estatico):

```html
<td>Flamengo</td>
<td>15</td>
<td>5</td>
```

### Depois (Django):

```django
<td>{{ time.nome }}</td>
<td>{{ time.pontos }}</td>
<td>{{ time.vitorias }}</td>
```

## Loops com `for`

Para listar times ou partidas:

```django
<table class="w-full">
    <thead>
        <tr class="bg-primary-500 text-white">
            <th class="p-3">Pos</th>
            <th class="p-3">Time</th>
            <th class="p-3">Pts</th>
        </tr>
    </thead>
    <tbody>
        {% for time in times %}
        <tr class="border-b hover:bg-gray-50">
            <td class="p-3">{{ forloop.counter }}</td>
            <td class="p-3">{{ time.nome }}</td>
            <td class="p-3 font-bold">{{ time.pontos }}</td>
        </tr>
        {% empty %}
        <tr>
            <td colspan="3" class="p-3 text-center text-gray-500">
                Nenhum time cadastrado
            </td>
        </tr>
        {% endfor %}
    </tbody>
</table>
```

## Condicionais com `if`

Destaque visual baseado em condicoes:

```django
<span class="px-3 py-1 rounded-full text-sm font-bold
    {% if time.posicao == 1 %}
        bg-yellow-100 text-yellow-800
    {% elif time.posicao <= 4 %}
        bg-green-100 text-green-800
    {% elif time.posicao >= 17 %}
        bg-red-100 text-red-800
    {% else %}
        bg-gray-100 text-gray-800
    {% endif %}
">
    {{ time.posicao }}o
</span>
```

## Links com `url`

Use a tag `url` para links dinamicos:

```django
<a href="{% url 'time_detalhe' time.id %}"
   class="text-primary-600 hover:text-primary-700">
    {{ time.nome }}
</a>
```

## Arquivos Estaticos

Para imagens e outros arquivos:

```django
{% load static %}

<img src="{% static 'img/escudos/' %}{{ time.escudo }}"
     alt="{{ time.nome }}"
     class="w-12 h-12 rounded-full">
```

## Formularios

Estilize formularios Django com Tailwind:

```django
<form method="post" class="space-y-4">
    {% csrf_token %}

    <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
            {{ form.nome.label }}
        </label>
        {{ form.nome }}
    </div>

    <button type="submit"
            class="bg-primary-500 hover:bg-primary-600
                   text-white px-6 py-2 rounded-lg
                   transition-colors">
        Salvar
    </button>
</form>
```

::: tip Widget Tweaks
Para mais controle sobre os campos do formulario, considere usar a biblioteca `django-widget-tweaks`.
:::

## Proximo passo

Aprenda sobre [responsividade](/guia/responsividade) nos templates.
