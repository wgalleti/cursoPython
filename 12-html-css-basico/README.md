# Módulo 12: HTML e CSS Básico

## O Problema do Paulo

No módulo anterior, Paulo criou seu primeiro servidor web. A tabela de classificação funcionava, mas...

```
Paulo: Olha mãe, o site do campeonato!

Mãe: Hmm... parece uma planilha do Excel de 1995.

Paulo: Mas funciona!

Mãe: Filho, eu acesso sites bonitos todo dia.
     Isso aqui parece um documento do Word sem formatação.

Paulo: ... ela tem razão.
```

Paulo abriu o site no navegador e comparou:

```
O QUE ELE FEZ:                    O QUE ELE QUERIA:
----------------                  -------------------
Flamengo - 15 pts                 ┌─────────────────────┐
Palmeiras - 13 pts                │  ⚽ CLASSIFICAÇÃO   │
São Paulo - 10 pts                ├─────────────────────┤
                                  │ 1. Flamengo  15pts  │
Texto puro, sem graça.            │ 2. Palmeiras 13pts  │
                                  │ 3. São Paulo 10pts  │
                                  └─────────────────────┘
                                  Bonito, profissional!
```

Paulo precisa aprender as linguagens que constroem a parte visual da web: **HTML e CSS**.

---

## HTML: A Estrutura da Página

**HTML** (HyperText Markup Language) é o esqueleto de toda página web. Define **o que** aparece na tela.

### A Estrutura Básica

Todo arquivo HTML segue esse modelo:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Título da Página</title>
</head>
<body>
    Conteúdo visível aqui
</body>
</html>
```

O que cada parte faz:

| Elemento | Função |
|----------|--------|
| `<!DOCTYPE html>` | Diz ao navegador: "isso é HTML5" |
| `<html>` | Elemento raiz que engloba tudo |
| `<head>` | Informações sobre a página (não aparece) |
| `<title>` | Título na aba do navegador |
| `<body>` | Todo conteúdo visível |

### Tags: Os Blocos de Construção

HTML usa **tags** para marcar o conteúdo. A maioria tem abertura e fechamento:

```html
<tag>conteúdo</tag>
```

Algumas são autocontidas (sem fechamento):
```html
<img src="foto.jpg">
<br>
<input type="text">
```

### Tags Essenciais

**Textos:**
```html
<h1>Título Principal</h1>      <!-- h1 = maior, h6 = menor -->
<h2>Subtítulo</h2>
<h3>Título menor</h3>

<p>Isso é um parágrafo de texto.</p>

<strong>Texto em negrito</strong>
<em>Texto em itálico</em>
```

**Links e Imagens:**
```html
<a href="https://site.com">Clique aqui</a>
<a href="/times">Ver Times</a>    <!-- link interno -->

<img src="escudo.png" alt="Escudo do time">
```

**Listas:**
```html
<!-- Lista não ordenada (bolinhas) -->
<ul>
    <li>Flamengo</li>
    <li>Palmeiras</li>
    <li>São Paulo</li>
</ul>

<!-- Lista ordenada (números) -->
<ol>
    <li>Primeiro lugar</li>
    <li>Segundo lugar</li>
    <li>Terceiro lugar</li>
</ol>
```

**Divisões e Containers:**
```html
<div class="container">
    <div class="card">
        <h2>Flamengo</h2>
        <p>15 pontos</p>
    </div>
</div>

<span>Texto inline</span>  <!-- não quebra linha -->
```

---

## Tabelas em HTML

Para a classificação do campeonato, Paulo precisa de tabelas:

```html
<table>
    <thead>
        <tr>
            <th>Pos</th>
            <th>Time</th>
            <th>P</th>
            <th>V</th>
            <th>E</th>
            <th>D</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>1</td>
            <td>Flamengo</td>
            <td>15</td>
            <td>5</td>
            <td>0</td>
            <td>1</td>
        </tr>
        <tr>
            <td>2</td>
            <td>Palmeiras</td>
            <td>13</td>
            <td>4</td>
            <td>1</td>
            <td>1</td>
        </tr>
    </tbody>
</table>
```

Estrutura da tabela:
- `<table>` - a tabela inteira
- `<thead>` - cabeçalho
- `<tbody>` - corpo com dados
- `<tr>` - uma linha (table row)
- `<th>` - célula de cabeçalho (table header)
- `<td>` - célula de dados (table data)

---

## Formulários

Para cadastrar times e partidas, Paulo precisa de formulários:

```html
<form action="/cadastrar" method="POST">
    <div>
        <label for="nome">Nome do Time:</label>
        <input type="text" id="nome" name="nome" placeholder="Ex: Flamengo">
    </div>

    <div>
        <label for="cidade">Cidade:</label>
        <input type="text" id="cidade" name="cidade">
    </div>

    <div>
        <label for="estadio">Estádio:</label>
        <input type="text" id="estadio" name="estadio">
    </div>

    <button type="submit">Cadastrar</button>
</form>
```

Tipos de input úteis:
```html
<input type="text">      <!-- texto simples -->
<input type="number">    <!-- apenas números -->
<input type="email">     <!-- valida email -->
<input type="password">  <!-- esconde caracteres -->
<input type="date">      <!-- seletor de data -->

<select name="time">     <!-- dropdown -->
    <option value="fla">Flamengo</option>
    <option value="pal">Palmeiras</option>
</select>

<textarea name="obs">    <!-- texto longo -->
</textarea>
```

---

## CSS: O Estilo da Página

**CSS** (Cascading Style Sheets) é a "roupa" da página. Define **como** as coisas aparecem.

### Anatomia do CSS

```css
seletor {
    propriedade: valor;
    outra-propriedade: outro-valor;
}
```

Exemplo:
```css
h1 {
    color: blue;
    font-size: 32px;
    text-align: center;
}
```

### Três Formas de Usar CSS

**1. Inline (evite!):**
```html
<p style="color: red; font-size: 20px;">Texto vermelho</p>
```

**2. Interno (no `<head>`):**
```html
<head>
    <style>
        p {
            color: red;
        }
    </style>
</head>
```

**3. Externo (arquivo separado - melhor!):**
```html
<head>
    <link rel="stylesheet" href="estilo.css">
</head>
```

```css
/* estilo.css */
p {
    color: red;
}
```

### Seletores CSS

**Por tag:**
```css
p { color: blue; }        /* todos os parágrafos */
h1 { font-size: 40px; }   /* todos os h1 */
```

**Por classe (.):**
```html
<p class="destaque">Texto importante</p>
```
```css
.destaque {
    color: red;
    font-weight: bold;
}
```

**Por ID (#):**
```html
<div id="menu">...</div>
```
```css
#menu {
    background-color: navy;
}
```

**Combinados:**
```css
/* todos os p dentro de div */
div p {
    margin: 10px;
}

/* elementos com ambas as classes */
.card.destaque {
    border: 2px solid gold;
}
```

---

## Propriedades CSS Essenciais

### Cores

```css
/* Por nome */
color: red;
color: blue;

/* Hexadecimal (mais preciso) */
color: #FF0000;     /* vermelho */
color: #00FF00;     /* verde */
color: #0000FF;     /* azul */
color: #333333;     /* cinza escuro */

/* RGB */
color: rgb(255, 0, 0);

/* RGBA (com transparência) */
background-color: rgba(0, 0, 0, 0.5);  /* preto 50% transparente */
```

### Textos

```css
font-family: Arial, sans-serif;
font-size: 16px;
font-weight: bold;        /* ou: 100, 400, 700 */
font-style: italic;

text-align: center;       /* left, right, justify */
text-decoration: underline;
text-transform: uppercase;

line-height: 1.5;         /* espaço entre linhas */
letter-spacing: 2px;      /* espaço entre letras */
```

### Caixa (Box Model)

Todo elemento HTML é uma caixa com:

```
┌─────────────────────────────────────┐
│             MARGIN                   │  ← Espaço externo
│  ┌───────────────────────────────┐  │
│  │          BORDER               │  │  ← Borda
│  │  ┌─────────────────────────┐  │  │
│  │  │        PADDING          │  │  │  ← Espaço interno
│  │  │  ┌───────────────────┐  │  │  │
│  │  │  │     CONTEÚDO      │  │  │  │
│  │  │  └───────────────────┘  │  │  │
│  │  └─────────────────────────┘  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

```css
.card {
    /* Tamanho */
    width: 300px;
    height: 200px;

    /* Espaço interno */
    padding: 20px;
    padding-top: 10px;      /* individual */

    /* Borda */
    border: 1px solid black;
    border-radius: 10px;    /* cantos arredondados */

    /* Espaço externo */
    margin: 20px;
    margin: 20px auto;      /* centraliza horizontalmente */

    /* Fundo */
    background-color: white;
}
```

### Sombras

```css
/* Sombra de caixa */
box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.3);
/*          x   y   blur  cor                */

/* Sombra de texto */
text-shadow: 2px 2px 4px gray;
```

---

## Flexbox: Layout Moderno

Flexbox é a forma moderna de organizar elementos na página:

```css
.container {
    display: flex;
}
```

### Direção

```css
.container {
    display: flex;
    flex-direction: row;        /* horizontal (padrão) */
    flex-direction: column;     /* vertical */
}
```

### Alinhamento Horizontal (justify-content)

```css
.container {
    display: flex;
    justify-content: flex-start;    /* início */
    justify-content: center;        /* centro */
    justify-content: flex-end;      /* fim */
    justify-content: space-between; /* espaço entre */
    justify-content: space-around;  /* espaço ao redor */
}
```

Visual:
```
flex-start:      |[A][B][C]         |
center:          |    [A][B][C]     |
flex-end:        |         [A][B][C]|
space-between:   |[A]    [B]    [C] |
space-around:    | [A]   [B]   [C]  |
```

### Alinhamento Vertical (align-items)

```css
.container {
    display: flex;
    align-items: flex-start;  /* topo */
    align-items: center;      /* centro */
    align-items: flex-end;    /* base */
    align-items: stretch;     /* estica */
}
```

### Gap (espaço entre itens)

```css
.container {
    display: flex;
    gap: 20px;      /* espaço entre todos os itens */
}
```

---

## Exemplo Prático: Página do Campeonato

Vamos criar a página de classificação do campeonato do Paulo:

**classificacao.html:**
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Campeonato - Classificação</title>
    <link rel="stylesheet" href="estilo.css">
</head>
<body>
    <header class="header">
        <h1>Campeonato de Futebol</h1>
        <nav class="menu">
            <a href="/">Início</a>
            <a href="/times">Times</a>
            <a href="/partidas">Partidas</a>
            <a href="/classificacao" class="ativo">Classificação</a>
        </nav>
    </header>

    <main class="container">
        <h2>Tabela de Classificação</h2>

        <table class="tabela-classificacao">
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
                </tr>
            </thead>
            <tbody>
                <tr class="lider">
                    <td>1</td>
                    <td>Flamengo</td>
                    <td class="pontos">15</td>
                    <td>6</td>
                    <td>5</td>
                    <td>0</td>
                    <td>1</td>
                    <td>12</td>
                    <td>4</td>
                    <td>+8</td>
                </tr>
                <tr>
                    <td>2</td>
                    <td>Palmeiras</td>
                    <td class="pontos">13</td>
                    <td>6</td>
                    <td>4</td>
                    <td>1</td>
                    <td>1</td>
                    <td>10</td>
                    <td>5</td>
                    <td>+5</td>
                </tr>
                <tr>
                    <td>3</td>
                    <td>São Paulo</td>
                    <td class="pontos">10</td>
                    <td>6</td>
                    <td>3</td>
                    <td>1</td>
                    <td>2</td>
                    <td>8</td>
                    <td>7</td>
                    <td>+1</td>
                </tr>
                <tr class="zona-rebaixamento">
                    <td>4</td>
                    <td>Vasco</td>
                    <td class="pontos">4</td>
                    <td>6</td>
                    <td>1</td>
                    <td>1</td>
                    <td>4</td>
                    <td>5</td>
                    <td>12</td>
                    <td>-7</td>
                </tr>
            </tbody>
        </table>
    </main>

    <footer class="footer">
        <p>Sistema de Campeonato - by Paulo</p>
    </footer>
</body>
</html>
```

**estilo.css:**
```css
/* Reset básico */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f5f5f5;
    color: #333;
    line-height: 1.6;
}

/* Header */
.header {
    background-color: #2c3e50;
    color: white;
    padding: 20px;
    text-align: center;
}

.header h1 {
    margin-bottom: 15px;
}

/* Menu */
.menu {
    display: flex;
    justify-content: center;
    gap: 20px;
}

.menu a {
    color: white;
    text-decoration: none;
    padding: 8px 16px;
    border-radius: 5px;
    transition: background-color 0.3s;
}

.menu a:hover {
    background-color: #34495e;
}

.menu a.ativo {
    background-color: #3498db;
}

/* Container principal */
.container {
    max-width: 900px;
    margin: 30px auto;
    padding: 20px;
    background-color: white;
    border-radius: 10px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.container h2 {
    margin-bottom: 20px;
    color: #2c3e50;
    border-bottom: 2px solid #3498db;
    padding-bottom: 10px;
}

/* Tabela de Classificação */
.tabela-classificacao {
    width: 100%;
    border-collapse: collapse;
}

.tabela-classificacao th,
.tabela-classificacao td {
    padding: 12px 8px;
    text-align: center;
    border-bottom: 1px solid #ddd;
}

.tabela-classificacao thead {
    background-color: #2c3e50;
    color: white;
}

.tabela-classificacao tbody tr:hover {
    background-color: #f0f0f0;
}

.tabela-classificacao .pontos {
    font-weight: bold;
    color: #2c3e50;
}

/* Líder (primeira posição) */
.tabela-classificacao .lider {
    background-color: #d4edda;
}

.tabela-classificacao .lider td:first-child {
    background-color: #28a745;
    color: white;
    font-weight: bold;
}

/* Zona de rebaixamento */
.tabela-classificacao .zona-rebaixamento {
    background-color: #f8d7da;
}

.tabela-classificacao .zona-rebaixamento td:first-child {
    background-color: #dc3545;
    color: white;
}

/* Segunda coluna (nome do time) alinhada à esquerda */
.tabela-classificacao td:nth-child(2) {
    text-align: left;
    font-weight: 500;
}

/* Footer */
.footer {
    background-color: #2c3e50;
    color: white;
    text-align: center;
    padding: 15px;
    margin-top: 30px;
}
```

---

## Cards de Times

Outra forma de mostrar informações - usando cards:

```html
<div class="cards-container">
    <div class="card-time">
        <div class="card-header">
            <h3>Flamengo</h3>
            <span class="posicao">1º</span>
        </div>
        <div class="card-body">
            <div class="stat">
                <span class="numero">15</span>
                <span class="label">Pontos</span>
            </div>
            <div class="stat">
                <span class="numero">5</span>
                <span class="label">Vitórias</span>
            </div>
            <div class="stat">
                <span class="numero">+8</span>
                <span class="label">Saldo</span>
            </div>
        </div>
    </div>
</div>
```

```css
.cards-container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}

.card-time {
    width: 280px;
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s;
}

.card-time:hover {
    transform: translateY(-5px);
}

.card-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card-header h3 {
    margin: 0;
}

.posicao {
    background: rgba(255, 255, 255, 0.2);
    padding: 5px 12px;
    border-radius: 20px;
    font-weight: bold;
}

.card-body {
    padding: 20px;
    display: flex;
    justify-content: space-around;
}

.stat {
    text-align: center;
}

.stat .numero {
    display: block;
    font-size: 24px;
    font-weight: bold;
    color: #2c3e50;
}

.stat .label {
    font-size: 12px;
    color: #7f8c8d;
    text-transform: uppercase;
}
```

---

## Responsividade Básica

Para o site funcionar bem em celulares:

```css
/* Quando a tela for menor que 768px */
@media (max-width: 768px) {
    .menu {
        flex-direction: column;
        gap: 10px;
    }

    .tabela-classificacao {
        font-size: 14px;
    }

    .tabela-classificacao th,
    .tabela-classificacao td {
        padding: 8px 4px;
    }

    /* Esconde algumas colunas em telas pequenas */
    .tabela-classificacao th:nth-child(n+7),
    .tabela-classificacao td:nth-child(n+7) {
        display: none;
    }

    .cards-container {
        flex-direction: column;
        align-items: center;
    }
}
```

---

## Em Outras Linguagens

HTML e CSS são universais - usados com qualquer linguagem backend. Mas cada framework tem formas de integrar:

### Python (Django) - Templates
```html
<!-- Django usa {{ }} para variáveis -->
{% for time in times %}
<tr>
    <td>{{ forloop.counter }}</td>
    <td>{{ time.nome }}</td>
    <td>{{ time.pontos }}</td>
</tr>
{% endfor %}
```

### JavaScript (React) - JSX
```jsx
// React mistura HTML com JavaScript
function Tabela({ times }) {
    return (
        <table>
            {times.map((time, i) => (
                <tr key={time.id}>
                    <td>{i + 1}</td>
                    <td>{time.nome}</td>
                    <td>{time.pontos}</td>
                </tr>
            ))}
        </table>
    );
}
```

### Java (Thymeleaf)
```html
<!-- Thymeleaf usa th: para atributos dinâmicos -->
<tr th:each="time, i : ${times}">
    <td th:text="${i.count}"></td>
    <td th:text="${time.nome}"></td>
    <td th:text="${time.pontos}"></td>
</tr>
```

### Go (html/template)
```html
<!-- Go usa {{ }} com . para dados -->
{{ range $i, $time := .Times }}
<tr>
    <td>{{ add $i 1 }}</td>
    <td>{{ $time.Nome }}</td>
    <td>{{ $time.Pontos }}</td>
</tr>
{{ end }}
```

O HTML/CSS base é o mesmo - só muda como os dados são inseridos dinamicamente!

---

## Para Estudar Mais

### Vídeos Recomendados

1. **HTML em 1 Hora**
   - https://www.youtube.com/watch?v=3oSIqIqzN3M
   - Aprenda todas as tags essenciais

2. **CSS Completo para Iniciantes**
   - https://www.youtube.com/watch?v=r11FflkQqJs
   - Do básico ao Flexbox

3. **Flexbox em 20 Minutos**
   - https://www.youtube.com/watch?v=P9TrFDNwor4
   - O layout moderno explicado

4. **CSS Grid vs Flexbox**
   - https://www.youtube.com/watch?v=x-4z_u8LcGc
   - Quando usar cada um

5. **DevTools do Chrome**
   - https://www.youtube.com/watch?v=wcFnnxfA70g
   - Como inspecionar e debugar CSS

### Ferramentas Úteis

- **Coolors.co** - Paletas de cores
- **Google Fonts** - Fontes gratuitas
- **Font Awesome** - Ícones
- **CSS-Tricks** - Guias e referências
- **Flexbox Froggy** - Jogo para aprender Flexbox

---

## Conceitos-Chave

| Conceito | Definição |
|----------|-----------|
| **HTML** | Linguagem de marcação que estrutura páginas |
| **CSS** | Linguagem de estilo que define aparência |
| **Tag** | Elemento HTML (`<p>`, `<div>`, etc.) |
| **Classe** | Agrupamento para estilização (`.classe`) |
| **ID** | Identificador único (`#id`) |
| **Seletor** | Como CSS escolhe elementos |
| **Box Model** | margin, border, padding, content |
| **Flexbox** | Sistema de layout flexível |
| **Responsivo** | Adapta-se a diferentes tamanhos de tela |

---

## Desafio: Página Completa do Campeonato

Crie uma página HTML/CSS com:

1. **Header** com título e menu de navegação
2. **Tabela de classificação** estilizada
3. **Cards de times** com estatísticas
4. **Formulário** para cadastrar novo time
5. **Footer** com créditos
6. **Responsivo** - funcione em celular

Use as cores do seu time favorito!

---

## O Que Vem Pela Frente

Paulo agora consegue criar páginas bonitas:

```
Paulo: Cara, agora o site tá profissional!
       A tabela ficou linda, os cards estão show...

Amigo: Mas ainda é só uma página estática, né?
       Como você atualiza os dados?

Paulo: Eu mudo o HTML na mão...

Amigo: E se quiser que qualquer um cadastre um time?

Paulo: Hmm... aí eu preciso de um servidor de verdade.
       Aquele negócio de Django que vi antes!
```

No próximo módulo, Paulo vai conhecer o **Django** - o framework que vai conectar seu Python com HTML, criando um site de verdade onde os dados são dinâmicos!

---

## Recapitulando

Paulo aprendeu a vestir suas páginas:

```
Módulo 11: Entendeu a web (HTTP, servidor)
    │
    │  "Como faço o site ficar bonito?"
    ▼
Módulo 12: HTML e CSS (estrutura e estilo)
    │
    │  "Como faço os dados serem dinâmicos?"
    ▼
Módulo 13: Django (framework web Python)
```

A evolução visual:
```
ANTES (HTML puro):            DEPOIS (HTML + CSS):
------------------            --------------------
Flamengo 15pts                ┌──────────────────┐
Palmeiras 13pts               │   FLAMENGO       │
São Paulo 10pts               │   ★ 15 pontos    │
                              │   5V 0E 1D       │
                              └──────────────────┘
```
