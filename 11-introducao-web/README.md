# Módulo 11: Introdução à Web

## O Problema do Paulo

O sistema de campeonato do Paulo ficou incrível! Ele consegue:
- Cadastrar times
- Registrar partidas
- Calcular pontuação automaticamente
- Salvar tudo em arquivo JSON
- Tratar erros do usuário

Mas algo incomoda Paulo...

```
Paulo: Mãe, olha que legal! Meu sistema do campeonato!

Mãe: Muito bom, filho! Posso ver no meu celular?

Paulo: Não... você teria que instalar Python, abrir o terminal...

Mãe: Ah... deixa pra lá então.
```

E não foi só a mãe:

```
Paulo: Galera, criei um sistema pro nosso campeonato!

Amigo 1: Beleza, manda o link aí!

Paulo: Não tem link... você precisa baixar Python, depois...

Amigo 1: Só queria ver a tabela, cara...

Amigo 2: Faz igual aquele site de placar que a gente usa.

Paulo: Site? Hmm...
```

Paulo percebeu: **seu programa só funciona no computador dele**. E o mundo real usa a **WEB** - sites que qualquer pessoa acessa de qualquer lugar.

A pergunta que não sai da cabeça: **como transformar meu programa Python em um site?**

---

## O Que é a Web?

Quando você acessa um site, acontece uma conversa invisível:

```
SEU NAVEGADOR                                    SERVIDOR
(Chrome, Firefox)                          (Computador na internet)
      |                                           |
      |  --- "Ei, quero ver google.com" --->      |
      |                                           |
      |  <-- "Aqui está a página!" ------------   |
      |                                           |
```

Essa conversa tem nomes técnicos:

| Termo | Significado |
|-------|-------------|
| **Cliente** | Quem pede (seu navegador) |
| **Servidor** | Quem responde (computador remoto) |
| **Requisição** | O pedido do cliente |
| **Resposta** | O que o servidor manda de volta |

Pensa assim: você (**cliente**) vai num restaurante, faz um **pedido** (requisição) pro garçom, e ele traz a **comida** (resposta) da cozinha (**servidor**).

---

## HTTP: A Língua da Web

Para cliente e servidor se entenderem, eles falam **HTTP** (HyperText Transfer Protocol).

### Verbos HTTP

O cliente pode fazer diferentes tipos de pedidos:

```
GET    → "Me dá isso"        (ver uma página, buscar dados)
POST   → "Guarda isso"       (enviar formulário, criar algo novo)
PUT    → "Atualiza isso"     (modificar algo existente)
DELETE → "Remove isso"       (apagar algo)
```

Exemplo do campeonato:
```
GET /times           → Ver lista de times
GET /times/flamengo  → Ver dados do Flamengo
POST /times          → Cadastrar novo time
PUT /times/flamengo  → Atualizar dados do Flamengo
DELETE /times/bahia  → Remover time
```

### Códigos de Resposta

O servidor responde com um número indicando o que aconteceu:

```
200 → OK, deu certo!
201 → Criado com sucesso
400 → Você mandou algo errado
404 → Não encontrei o que pediu
500 → Deu erro aqui no servidor
```

Sabe quando você acessa uma página que não existe e aparece "404 Not Found"? Agora você sabe o que significa!

---

## URL: O Endereço de Cada Coisa

Cada página/recurso na web tem um endereço único chamado **URL**:

```
https://campeonato.com:443/times/flamengo?ano=2024#estatisticas
   │         │          │        │            │         │
   │         │          │        │            │         └── Âncora (seção)
   │         │          │        │            └── Parâmetros (filtros)
   │         │          │        └── Caminho (o que você quer)
   │         │          └── Porta (443 é padrão HTTPS)
   │         └── Domínio (nome do site)
   └── Protocolo (https = seguro)
```

Para o campeonato do Paulo, as URLs poderiam ser:
```
/                    → Página inicial
/times               → Lista de times
/times/flamengo      → Página do Flamengo
/partidas            → Lista de partidas
/partidas/1          → Partida específica
/classificacao       → Tabela de classificação
```

---

## Frontend vs Backend

Um site tem duas partes:

### Frontend (Lado do Cliente)

O que o usuário vê e interage no navegador:

```
HTML  → Estrutura (o esqueleto)
CSS   → Estilo (a roupa)
JavaScript → Interação (os movimentos)
```

Exemplo visual:
```
HTML sozinho:     │  + CSS:           │  + JavaScript:
                  │                    │
Flamengo          │  ┌────────────┐    │  ┌────────────┐
15 pontos         │  │ FLAMENGO   │    │  │ FLAMENGO   │ ← clique e
                  │  │ 15 pontos  │    │  │ 15 pontos  │   veja mais
                  │  └────────────┘    │  └────────────┘
```

### Backend (Lado do Servidor)

A lógica que roda no servidor:
- Processa os dados
- Acessa o banco de dados
- Aplica regras de negócio

**É aqui que o Python do Paulo entra!**

O código que calcula pontos, valida partidas, salva dados... tudo isso pode virar um **backend** que responde às requisições da web.

---

## Frameworks Web: Não Reinvente a Roda

Criar tudo do zero (lidar com HTTP, URLs, segurança...) seria muito trabalhoso. Por isso existem **frameworks** - ferramentas prontas que facilitam criar sites.

Em Python, os principais são:

### Flask (Microframework)

Simples e minimalista. Bom para aprender e projetos pequenos.

```python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def home():
    return '<h1>Bem-vindo ao Campeonato!</h1>'

@app.route('/times')
def times():
    return '<h1>Lista de Times</h1>'

if __name__ == '__main__':
    app.run(debug=True)
```

### Django (Framework Completo)

Robusto e completo. Vem com tudo pronto: admin, autenticação, banco de dados...

**Vamos usar Django no nosso projeto final!**

Django é perfeito para o sistema do Paulo porque já tem:
- Sistema de usuários pronto
- Painel administrativo automático
- ORM (forma fácil de lidar com banco de dados)
- Sistema de templates (HTML dinâmico)
- Segurança embutida

---

## Primeiro Servidor Web

Vamos ver como seria expor o campeonato na web com Flask (mais simples para entender o conceito):

```python
from flask import Flask, jsonify

app = Flask(__name__)

# Dados do campeonato (depois virão do banco)
times = [
    {"nome": "Flamengo", "pontos": 15, "vitorias": 5, "empates": 0, "derrotas": 1},
    {"nome": "Palmeiras", "pontos": 13, "vitorias": 4, "empates": 1, "derrotas": 1},
    {"nome": "São Paulo", "pontos": 10, "vitorias": 3, "empates": 1, "derrotas": 2},
]

@app.route('/')
def home():
    """Página inicial."""
    return """
    <html>
        <head><title>Campeonato do Paulo</title></head>
        <body>
            <h1>Sistema de Campeonato</h1>
            <ul>
                <li><a href="/times">Ver Times</a></li>
                <li><a href="/classificacao">Ver Classificação</a></li>
            </ul>
        </body>
    </html>
    """

@app.route('/times')
def lista_times():
    """Retorna lista de times como JSON."""
    return jsonify(times)

@app.route('/classificacao')
def classificacao():
    """Mostra tabela de classificação."""
    ordenados = sorted(times, key=lambda t: t['pontos'], reverse=True)

    html = """
    <html>
        <head><title>Classificação</title></head>
        <body>
            <h1>Tabela de Classificação</h1>
            <table border="1">
                <tr>
                    <th>Pos</th>
                    <th>Time</th>
                    <th>P</th>
                    <th>V</th>
                    <th>E</th>
                    <th>D</th>
                </tr>
    """

    for i, time in enumerate(ordenados, 1):
        html += f"""
                <tr>
                    <td>{i}</td>
                    <td>{time['nome']}</td>
                    <td>{time['pontos']}</td>
                    <td>{time['vitorias']}</td>
                    <td>{time['empates']}</td>
                    <td>{time['derrotas']}</td>
                </tr>
        """

    html += """
            </table>
            <br>
            <a href="/">Voltar</a>
        </body>
    </html>
    """

    return html

if __name__ == '__main__':
    print("Servidor rodando em http://localhost:5000")
    app.run(debug=True)
```

Para testar:
```bash
pip install flask
python servidor.py
```

Depois acesse `http://localhost:5000` no navegador!

---

## O Que é uma API?

Quando o servidor retorna **dados puros** (JSON) em vez de HTML, chamamos isso de **API** (Application Programming Interface).

```python
@app.route('/api/times')
def api_times():
    """API: retorna dados em JSON."""
    return jsonify(times)

@app.route('/api/times/<nome>')
def api_time(nome):
    """API: retorna um time específico."""
    time = next((t for t in times if t['nome'].lower() == nome.lower()), None)

    if time:
        return jsonify(time)
    else:
        return jsonify({"erro": "Time não encontrado"}), 404
```

A resposta da API `/api/times` seria:
```json
[
    {"nome": "Flamengo", "pontos": 15, "vitorias": 5, "empates": 0, "derrotas": 1},
    {"nome": "Palmeiras", "pontos": 13, "vitorias": 4, "empates": 1, "derrotas": 1},
    {"nome": "São Paulo", "pontos": 10, "vitorias": 3, "empates": 1, "derrotas": 2}
]
```

Isso permite que:
- Um app de celular consuma os dados
- Outro site use a informação
- Qualquer programa acesse via HTTP

---

## De Terminal para Web: A Transformação

Olha como o código do Paulo vai mudar:

### Antes (Terminal)
```python
def menu():
    while True:
        print("\n=== CAMPEONATO ===")
        print("1. Ver times")
        print("2. Ver classificação")
        opcao = input("Escolha: ")

        if opcao == "1":
            mostrar_times()
        elif opcao == "2":
            mostrar_classificacao()
```

### Depois (Web)
```python
@app.route('/')
def menu():
    return """
    <h1>CAMPEONATO</h1>
    <a href="/times">Ver times</a>
    <a href="/classificacao">Ver classificação</a>
    """

@app.route('/times')
def ver_times():
    return render_template('times.html', times=times)

@app.route('/classificacao')
def ver_classificacao():
    return render_template('classificacao.html', times=times)
```

A lógica é a mesma, mas em vez de `print()` e `input()`, usamos **rotas** e **templates**!

---

## Em Outras Linguagens

Cada linguagem tem seus frameworks web:

### JavaScript (Node.js + Express)
```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('<h1>Campeonato</h1>');
});

app.get('/times', (req, res) => {
    res.json(times);
});

app.listen(3000, () => {
    console.log('Servidor em http://localhost:3000');
});
```

### Java (Spring Boot)
```java
@RestController
public class CampeonatoController {

    @GetMapping("/")
    public String home() {
        return "<h1>Campeonato</h1>";
    }

    @GetMapping("/times")
    public List<Time> getTimes() {
        return timeService.findAll();
    }
}
```

### Go (net/http)
```go
package main

import (
    "encoding/json"
    "net/http"
)

func main() {
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        w.Write([]byte("<h1>Campeonato</h1>"))
    })

    http.HandleFunc("/times", func(w http.ResponseWriter, r *http.Request) {
        json.NewEncoder(w).Encode(times)
    })

    http.ListenAndServe(":8080", nil)
}
```

### Ruby (Sinatra)
```ruby
require 'sinatra'
require 'json'

get '/' do
  '<h1>Campeonato</h1>'
end

get '/times' do
  content_type :json
  times.to_json
end
```

O conceito é o mesmo em todas: **rotas que respondem a requisições HTTP**.

---

## Arquitetura de um Sistema Web

O campeonato do Paulo na web terá essa estrutura:

```
┌─────────────────────────────────────────────────────────────────┐
│                         INTERNET                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SERVIDOR (Django)                             │
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   URLs       │───▶│   Views      │───▶│  Templates   │      │
│  │  (rotas)     │    │  (lógica)    │    │   (HTML)     │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                   │                                    │
│         │                   ▼                                    │
│         │            ┌──────────────┐                           │
│         │            │   Models     │                           │
│         │            │  (dados)     │                           │
│         │            └──────────────┘                           │
│         │                   │                                    │
│         │                   ▼                                    │
│         │            ┌──────────────┐                           │
│         └───────────▶│ Banco Dados  │                           │
│                      │  (SQLite)    │                           │
│                      └──────────────┘                           │
└─────────────────────────────────────────────────────────────────┘

                              │
                              ▼

┌─────────────────────────────────────────────────────────────────┐
│                    NAVEGADOR DO USUÁRIO                          │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                      HTML + CSS                          │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │  TABELA DE CLASSIFICAÇÃO                        │    │   │
│  │  │  1. Flamengo ........ 15 pts                    │    │   │
│  │  │  2. Palmeiras ....... 13 pts                    │    │   │
│  │  │  3. São Paulo ....... 10 pts                    │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## Para Estudar Mais

### Vídeos Recomendados

1. **Como a Internet Funciona**
   - https://www.youtube.com/watch?v=TNQsmPf24go
   - Explicação visual de como dados viajam pela rede

2. **HTTP em 10 Minutos**
   - https://www.youtube.com/watch?v=iYM2zFP3Zn0
   - Entenda GET, POST e códigos de status

3. **Frontend vs Backend**
   - https://www.youtube.com/watch?v=vkcjNjhp5WU
   - Diferença clara entre as duas partes

4. **Sua Primeira API com Flask**
   - https://www.youtube.com/watch?v=Vr-0GKUmzo0
   - Tutorial prático de Flask

5. **Introdução ao Django**
   - https://www.youtube.com/watch?v=YM1wVSLGnw4
   - Por que Django é tão popular

---

## Conceitos-Chave

| Conceito | Definição |
|----------|-----------|
| **Web** | Sistema de páginas conectadas via internet |
| **HTTP** | Protocolo de comunicação da web |
| **URL** | Endereço único de um recurso |
| **Cliente** | Quem faz requisições (navegador) |
| **Servidor** | Quem responde requisições |
| **Frontend** | Parte visual (HTML, CSS, JS) |
| **Backend** | Lógica do servidor (Python) |
| **API** | Interface para troca de dados |
| **Framework** | Ferramenta que facilita criar sites |
| **Django** | Framework Python completo para web |
| **Rota** | URL que aponta para uma função |

---

## Desafio: Primeiro Servidor

Crie um servidor Flask simples que:

1. Tenha uma página inicial com links
2. Uma rota `/times` que retorna JSON com 3 times
3. Uma rota `/classificacao` que mostra tabela HTML
4. Uma rota `/time/<nome>` que retorna dados de um time específico

```python
# servidor_campeonato.py

from flask import Flask, jsonify

app = Flask(__name__)

times = [
    {"nome": "Seu Time 1", "pontos": 0, "jogos": 0},
    {"nome": "Seu Time 2", "pontos": 0, "jogos": 0},
    {"nome": "Seu Time 3", "pontos": 0, "jogos": 0},
]

# Implemente as rotas aqui!

@app.route('/')
def home():
    # Sua implementação
    pass

# ... outras rotas

if __name__ == '__main__':
    app.run(debug=True)
```

---

## O Que Vem Pela Frente

Paulo agora entende como a web funciona:
- Cliente pede, servidor responde
- HTTP é a língua da comunicação
- URLs são endereços
- Django vai transformar seu código Python em um site

Mas ele ainda tem dúvidas:

```
Paulo: Tá, entendi a lógica... mas aquela tabela HTML ficou feia.
       Como faço ela ficar bonita igual os sites de verdade?
       E esses negócios de <h1>, <table>... preciso aprender direito!
```

No próximo módulo, Paulo vai mergulhar no **HTML e CSS** - as linguagens que constroem tudo que você vê num site!

---

## Recapitulando

O Paulo evoluiu de um programa local para entender a web:

```
Módulo 10: Programa Python local (terminal)
    │
    │  "E se outras pessoas pudessem usar?"
    ▼
Módulo 11: Entendendo a web (HTTP, cliente-servidor)
    │
    │  "Como faço o site ficar bonito?"
    ▼
Módulo 12: HTML e CSS (estrutura e estilo)
```

A transformação do sistema do Paulo:
```
ANTES                           DEPOIS
-----                           ------
python campeonato.py      →     http://campeonato.com
print("Tabela...")        →     <table>...</table>
input("Escolha: ")        →     <button>Clique</button>
dados.json (local)        →     Banco de dados (servidor)
Só Paulo usa              →     Qualquer pessoa acessa!
```
