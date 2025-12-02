# ⚽ Projeto Campeonato - Parte 3: Finalização

## 📄 Passo 9: Templates Detalhados

### times/templates/times/detalhe.html

```html
{% extends 'base.html' %}

{% block title %}{{ time.nome }} - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <div class="flex-between">
        <h1 class="card-title">{{ time.nome }}</h1>
        <a href="{% url 'times:home' %}" class="btn btn-secondary">Voltar</a>
    </div>
    
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 2rem;">
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px; text-align: center;">
            <div style="font-size: 2.5rem; font-weight: bold; color: #667eea;">{{ time.pontos }}</div>
            <div style="color: #6c757d;">Pontos</div>
        </div>
        
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px; text-align: center;">
            <div style="font-size: 2.5rem; font-weight: bold; color: #28a745;">{{ time.vitorias }}</div>
            <div style="color: #6c757d;">Vitórias</div>
        </div>
        
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px; text-align: center;">
            <div style="font-size: 2.5rem; font-weight: bold; color: #ffc107;">{{ time.empates }}</div>
            <div style="color: #6c757d;">Empates</div>
        </div>
        
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px; text-align: center;">
            <div style="font-size: 2.5rem; font-weight: bold; color: #dc3545;">{{ time.derrotas }}</div>
            <div style="color: #6c757d;">Derrotas</div>
        </div>
    </div>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem;">
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px;">
            <h3 style="margin-bottom: 1rem;">📊 Estatísticas</h3>
            <p><strong>Jogos:</strong> {{ time.jogos }}</p>
            <p><strong>Gols Marcados:</strong> {{ time.gols_marcados }}</p>
            <p><strong>Gols Sofridos:</strong> {{ time.gols_sofridos }}</p>
            <p><strong>Saldo de Gols:</strong> {{ time.saldo_gols }}</p>
            <p><strong>Aproveitamento:</strong> {{ time.aproveitamento }}%</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 8px;">
            <h3 style="margin-bottom: 1rem;">🏟️ Informações</h3>
            <p><strong>Cidade:</strong> {{ time.cidade }}</p>
            <p><strong>Estádio:</strong> {{ time.estadio }}</p>
            <p><strong>Fundação:</strong> {{ time.fundacao }}</p>
        </div>
    </div>
</div>

<div class="card">
    <h2 class="card-title">📋 Últimas Partidas</h2>
    {% if ultimas_partidas %}
        <table>
            <thead>
                <tr>
                    <th>Data</th>
                    <th>Casa</th>
                    <th class="text-center">Placar</th>
                    <th>Visitante</th>
                    <th>Resultado</th>
                </tr>
            </thead>
            <tbody>
                {% for partida in ultimas_partidas %}
                <tr>
                    <td>{{ partida.data|date:"d/m/Y" }}</td>
                    <td>{{ partida.time_casa }}</td>
                    <td class="text-center">
                        <strong>{{ partida.gols_casa }} x {{ partida.gols_visitante }}</strong>
                    </td>
                    <td>{{ partida.time_visitante }}</td>
                    <td>
                        {% if partida.vencedor == time %}
                            <span class="badge badge-success">Vitória</span>
                        {% elif partida.vencedor %}
                            <span class="badge badge-danger">Derrota</span>
                        {% else %}
                            <span class="badge badge-warning">Empate</span>
                        {% endif %}
                    </td>
                </tr>
                {% endfor %}
            </tbody>
        </table>
    {% else %}
        <p>Nenhuma partida registrada ainda.</p>
    {% endif %}
</div>
{% endblock %}
```

### partidas/templates/partidas/lista.html

```html
{% extends 'base.html' %}

{% block title %}Partidas - Campeonato{% endblock %}

{% block content %}
<div class="card">
    <div class="flex-between">
        <h1 class="card-title">⚽ Todas as Partidas</h1>
        
        <div>
            <label for="filtro-rodada" style="margin-right: 0.5rem;">Filtrar por rodada:</label>
            <select id="filtro-rodada" onchange="window.location.href='?rodada=' + this.value" 
                    style="padding: 0.5rem; border-radius: 5px; border: 1px solid #ddd;">
                <option value="">Todas</option>
                {% for rodada in rodadas %}
                    <option value="{{ rodada }}" {% if rodada_selecionada == rodada|stringformat:"s" %}selected{% endif %}>
                        Rodada {{ rodada }}
                    </option>
                {% endfor %}
            </select>
        </div>
    </div>

    {% if partidas %}
        {% regroup partidas by rodada as rodadas_grupo %}
        {% for rodada_grupo in rodadas_grupo %}
            <div style="margin-top: 2rem;">
                <h2 style="color: #667eea; border-bottom: 2px solid #667eea; padding-bottom: 0.5rem;">
                    Rodada {{ rodada_grupo.grouper }}
                </h2>
                
                {% for partida in rodada_grupo.list %}
                    <div style="background: #f8f9fa; padding: 1.5rem; margin-top: 1rem; border-radius: 8px;">
                        <div class="flex-between">
                            <div style="flex: 1;">
                                <div style="font-size: 1.25rem; font-weight: 500;">
                                    {{ partida.time_casa }}
                                    {% if partida.finalizada %}
                                        <span style="margin: 0 1rem; font-size: 1.5rem; font-weight: bold; color: #667eea;">
                                            {{ partida.gols_casa }} x {{ partida.gols_visitante }}
                                        </span>
                                    {% else %}
                                        <span style="margin: 0 1rem; color: #6c757d;">vs</span>
                                    {% endif %}
                                    {{ partida.time_visitante }}
                                </div>
                                <div style="margin-top: 0.5rem; color: #6c757d; font-size: 0.9rem;">
                                    📍 {{ partida.local }} | 📅 {{ partida.data|date:"d/m/Y H:i" }}
                                </div>
                            </div>
                            
                            <div>
                                {% if partida.finalizada %}
                                    <span class="badge badge-success">Finalizada</span>
                                {% else %}
                                    <span class="badge badge-warning">Agendada</span>
                                {% endif %}
                            </div>
                        </div>
                    </div>
                {% endfor %}
            </div>
        {% endfor %}
    {% else %}
        <p style="text-align: center; color: #6c757d; margin-top: 2rem;">
            Nenhuma partida encontrada.
        </p>
    {% endif %}
</div>
{% endblock %}
```

## 🚀 Passo 10: Dados de Teste

Crie um arquivo `popular_dados.py` na raiz do projeto:

```python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'campeonato.settings')
django.setup()

from times.models import Time
from partidas.models import Partida
from datetime import datetime, timedelta

def popular_times():
    times_data = [
        {"nome": "Flamengo", "cidade": "Rio de Janeiro", "estadio": "Maracanã", "fundacao": 1895},
        {"nome": "Palmeiras", "cidade": "São Pedro", "estadio": "Allianz Parque", "fundacao": 1914},
        {"nome": "São Pedro", "cidade": "São Pedro", "estadio": "Morumbi", "fundacao": 1930},
        {"nome": "Corinthians", "cidade": "São Pedro", "estadio": "Neo Química Arena", "fundacao": 1910},
        {"nome": "Atlético Mineiro", "cidade": "Belo Horizonte", "estadio": "Mineirão", "fundacao": 1908},
        {"nome": "Internacional", "cidade": "Porto Alegre", "estadio": "Beira-Rio", "fundacao": 1909},
        {"nome": "Fluminense", "cidade": "Rio de Janeiro", "estadio": "Maracanã", "fundacao": 1902},
        {"nome": "Grêmio", "cidade": "Porto Alegre", "estadio": "Arena do Grêmio", "fundacao": 1903},
    ]
    
    for time_data in times_data:
        Time.objects.get_or_create(**time_data)
    
    print("✅ Times cadastrados!")

def popular_partidas():
    times = list(Time.objects.all())
    
    if len(times) < 2:
        print("❌ Cadastre pelo menos 2 times primeiro!")
        return
    
    partidas_data = [
        # Rodada 1
        (times[0], times[1], 3, 2, 1),
        (times[2], times[3], 1, 1, 1),
        (times[4], times[5], 2, 0, 1),
        (times[6], times[7], 0, 2, 1),
        
        # Rodada 2
        (times[1], times[2], 2, 1, 2),
        (times[3], times[4], 1, 3, 2),
        (times[5], times[6], 2, 2, 2),
        (times[7], times[0], 1, 2, 2),
        
        # Rodada 3 (próximas)
        (times[0], times[2], 0, 0, 3),
        (times[1], times[3], 0, 0, 3),
        (times[4], times[6], 0, 0, 3),
        (times[5], times[7], 0, 0, 3),
    ]
    
    data_base = datetime.now()
    
    for i, (casa, visitante, gols_casa, gols_visitante, rodada) in enumerate(partidas_data):
        data_partida = data_base - timedelta(days=(len(partidas_data) - i) * 3)
        
        partida, created = Partida.objects.get_or_create(
            time_casa=casa,
            time_visitante=visitante,
            rodada=rodada,
            defaults={
                'gols_casa': gols_casa,
                'gols_visitante': gols_visitante,
                'data': data_partida,
                'local': casa.estadio,
                'finalizada': rodada < 3,  # Rodadas 1 e 2 finalizadas
            }
        )
        
        if created and partida.finalizada:
            partida.finalizar()
    
    print("✅ Partidas cadastradas e estatísticas atualizadas!")

if __name__ == '__main__':
    print("🚀 Populando banco de dados...")
    popular_times()
    popular_partidas()
    print("✅ Banco de dados populado com sucesso!")
```

Execute:
```bash
python popular_dados.py
```

## 🎨 Passo 11: Melhorias Finais

### Adicionar requirements.txt:

```
Django>=5.0
Pillow>=10.0
```

### Criar .gitignore:

```
# Python
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
venv/
env/

# Django
*.log
db.sqlite3
media/
staticfiles/

# IDEs
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

## 🏃 Passo 12: Executar Projeto

```bash
# Ativar ambiente virtual
venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Fazer migrações
python manage.py makemigrations
python manage.py migrate

# Criar superusuário
python manage.py createsuperuser

# Popular dados de teste
python popular_dados.py

# Rodar servidor
python manage.py runserver
```

Acessar:
- **Site**: http://localhost:8000
- **Admin**: http://localhost:8000/admin

## 🎯 Funcionalidades Implementadas

✅ Cadastro de times
✅ Registro de partidas
✅ Cálculo automático de pontos
✅ Tabela de classificação dinâmica
✅ Estatísticas detalhadas por time
✅ Filtro de partidas por rodada
✅ Painel administrativo completo
✅ Interface responsiva e bonita

## 🚀 Próximos Passos (Desafios!)

### Desafio 1: Artilharia ⭐⭐
Adicione um model `Jogador` e registre gols por jogador.

### Desafio 2: Sistema de Login ⭐⭐⭐
Implemente login/cadastro de usuários e permissões.

### Desafio 3: API REST ⭐⭐⭐⭐
Use Django REST Framework para criar uma API.

### Desafio 4: Deploy ⭐⭐⭐⭐⭐
Faça deploy na Heroku ou PythonAnywhere!

## 🎓 Parabéns! 🎉

Você completou o curso e criou um sistema web completo! Agora você sabe:

- ✅ Programação básica em Python
- ✅ Estruturas de dados
- ✅ Orientação a objetos
- ✅ Desenvolvimento web com Django
- ✅ HTML e CSS
- ✅ Banco de dados
- ✅ Criar projetos reais!

## 📚 Continue Aprendendo

- **Django Documentation**: docs.djangoproject.com
- **Django Girls Tutorial**: tutorial.djangogirls.org
- **Real Python**: realpython.com
- **YouTube**: Procure por "Django tutorial"

---

**Você está pronto para criar seus próprios projetos!** 🚀

**Não esqueça**: A melhor forma de aprender é **FAZENDO**! Continue programando! 💪
