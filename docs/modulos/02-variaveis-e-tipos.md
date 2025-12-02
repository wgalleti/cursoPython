# 📦 Módulo 02: Guardando Informações

## 📖 O Problema do Pedro

Pedro começou a pensar nos dados do campeonato:

> "Preciso guardar o nome dos times, os gols de cada partida, os pontos... mas como eu faço isso no Python?"

Ele tentou escrever assim:

```python
print("Estrela Negra")
print("Trovão FC")
print(15)  # pontos
print(12)  # mais pontos
```

Mas percebeu um problema:

> "E se eu precisar usar esses valores depois? Se eu quiser somar os pontos? Como vou saber qual número é de qual time?"

Pedro precisava de uma forma de **guardar** e **identificar** essas informações. Foi quando descobriu as **VARIÁVEIS**!

---

## 🤔 O que é uma Variável?

Uma **variável** é como uma **caixinha com etiqueta** onde você guarda informações.

```
┌───────────────────┐
│ nome_time:        │ ← Etiqueta (nome da variável)
│ "Estrela Negra"   │ ← Conteúdo (valor)
└───────────────────┘

┌───────────────────┐
│ pontos:           │
│ 15                │
└───────────────────┘

┌───────────────────┐
│ gols_marcados:    │
│ 23                │
└───────────────────┘
```

### Em Python:

```python
nome_time = "Estrela Negra"
pontos = 15
gols_marcados = 23
```

**Agora Pedro pode usar esses valores em qualquer lugar!**

```python
nome_time = "Estrela Negra"
pontos = 15

print("Time:", nome_time)
print("Pontos:", pontos)
print("Se ganhar mais um jogo:", pontos + 3)
```

**Saída:**
```
Time: Estrela Negra
Pontos: 15
Se ganhar mais um jogo: 18
```

---

## 🎨 Tipos de Dados

Pedro descobriu que existem diferentes **tipos** de informação. O Python precisa saber que tipo é para trabalhar corretamente.

### Os tipos que Pedro vai usar:

| Tipo | Nome em Python | Exemplo | Uso no Campeonato |
|------|----------------|---------|-------------------|
| Texto | `str` (string) | "Flamengo" | Nomes dos times |
| Número inteiro | `int` | 15 | Gols, pontos |
| Número decimal | `float` | 75.5 | Aproveitamento % |
| Verdadeiro/Falso | `bool` | True | Partida finalizada? |

### 1️⃣ Texto (str - string)

Usado para nomes, mensagens. **Sempre entre aspas!**

```python
# Dados do time
nome_time = "Estrela Negra"
cidade = "São Pedro"
estadio = "Arena Estrela"
cor_principal = "Preto e Amarelo"

print(nome_time, "joga no", estadio)
```

### 2️⃣ Números Inteiros (int)

Números sem vírgula. Perfeito para contar coisas!

```python
# Estatísticas do time
pontos = 15
vitorias = 5
empates = 0
derrotas = 2
gols_marcados = 12
gols_sofridos = 5
```

### 3️⃣ Números Decimais (float)

Números com vírgula (mas no Python usamos **ponto**!):

```python
# Estatísticas avançadas
aproveitamento = 75.5    # porcentagem
media_gols = 1.7         # gols por jogo
altura_goleiro = 1.92    # metros
```

### 4️⃣ Verdadeiro ou Falso (bool)

Só pode ser `True` ou `False`. Perfeito para sim/não!

```python
# Status
partida_finalizada = True
time_classificado = False
tem_jogador_expulso = False
pode_jogar = True
```

---

## 💻 Pedro Cria as Variáveis do Campeonato

Pedro começou a organizar os dados:

```python
# =====================
# SISTEMA DO CAMPEONATO
# =====================

# Dados de um time
nome_time = "Estrela Negra"
cidade = "São Pedro"
fundacao = 1985

# Estatísticas
jogos = 7
vitorias = 5
empates = 1
derrotas = 1
gols_marcados = 15
gols_sofridos = 8

# Cálculos
pontos = (vitorias * 3) + (empates * 1)
saldo_gols = gols_marcados - gols_sofridos

# Mostrando
print("=" * 40)
print(f"⚽ {nome_time}")
print("=" * 40)
print(f"📍 Cidade: {cidade}")
print(f"📅 Fundação: {fundacao}")
print(f"🏆 Pontos: {pontos}")
print(f"✅ Vitórias: {vitorias}")
print(f"🤝 Empates: {empates}")
print(f"❌ Derrotas: {derrotas}")
print(f"⚽ Gols: {gols_marcados} marcados, {gols_sofridos} sofridos")
print(f"📊 Saldo: {saldo_gols}")
```

**Saída:**
```
========================================
⚽ Estrela Negra
========================================
📍 Cidade: São Pedro
📅 Fundação: 1985
🏆 Pontos: 16
✅ Vitórias: 5
🤝 Empates: 1
❌ Derrotas: 1
⚽ Gols: 15 marcados, 8 sofridos
📊 Saldo: 7
```

---

## 📝 Regras para Nomear Variáveis

Pedro aprendeu que existe um jeito certo de criar nomes:

### ✅ PODE:

```python
nome = "Maria"
idade_usuario = 16
jogador1 = "Pedro"
pontos_totais = 100
gols_casa = 3
time_visitante = "Trovão FC"
```

### ❌ NÃO PODE:

```python
# Começar com número
1time = "erro"        # ❌

# Usar espaços
nome time = "erro"    # ❌

# Usar caracteres especiais
gols-marcados = 5     # ❌
e@mail = "a@b.com"    # ❌

# Usar palavras reservadas do Python
if = 5                # ❌
for = "erro"          # ❌
```

### 🎯 Dica de Ouro: Use snake_case

```python
# Ruim - difícil de ler
nomecompletodotime = "Estrela Negra FC"

# Bom - fácil de ler! (snake_case)
nome_completo_do_time = "Estrela Negra FC"
```

---

## 🔄 Convertendo Tipos

Pedro precisou converter dados. Por exemplo, quando o usuário digita algo:

```python
# input() sempre retorna TEXTO (string)
gols_texto = input("Quantos gols o time fez? ")
print(type(gols_texto))  # <class 'str'>

# Precisa converter para número!
gols = int(gols_texto)
print(type(gols))  # <class 'int'>

# Agora pode fazer conta
print("Se fizer mais 2 gols:", gols + 2)
```

### Funções de conversão:

| Função | Converte para | Exemplo |
|--------|---------------|---------|
| `int()` | Inteiro | `int("15")` → `15` |
| `float()` | Decimal | `float("3.14")` → `3.14` |
| `str()` | Texto | `str(100)` → `"100"` |
| `bool()` | Booleano | `bool(1)` → `True` |

### Exemplo prático:

```python
# Cadastrando uma partida
print("=== CADASTRAR PARTIDA ===")

time_casa = input("Time da casa: ")
time_visitante = input("Time visitante: ")
gols_casa = int(input("Gols da casa: "))
gols_visitante = int(input("Gols do visitante: "))

print(f"\n⚽ {time_casa} {gols_casa} x {gols_visitante} {time_visitante}")
```

---

## 🌍 Em Outras Linguagens

Pedro ficou curioso e viu como seria em outras linguagens:

**Python** (não precisa declarar tipo):
```python
nome = "Pedro"
idade = 15
altura = 1.75
estudante = True
```

**JavaScript** (parecido com Python):
```javascript
let nome = "Pedro";
let idade = 15;
let altura = 1.75;
let estudante = true;
```

**Java** (precisa declarar o tipo):
```java
String nome = "Pedro";
int idade = 15;
double altura = 1.75;
boolean estudante = true;
```

**Go** (tipo obrigatório, mas pode inferir):
```go
nome := "Pedro"
idade := 15
altura := 1.75
estudante := true
```

> **Python é mais simples!** Ele descobre o tipo automaticamente. Isso se chama **tipagem dinâmica**.

---

## 🎮 f-strings: O Jeito Profissional

Pedro descobriu um jeito muito mais fácil de montar textos:

### Jeito antigo (funciona, mas é chato):

```python
time = "Flamengo"
pontos = 15
print("O " + time + " tem " + str(pontos) + " pontos")
```

### Jeito moderno (f-string):

```python
time = "Flamengo"
pontos = 15
print(f"O {time} tem {pontos} pontos")
```

**Muito mais limpo!** Basta colocar `f` antes das aspas e usar `{variavel}`.

### Mais exemplos:

```python
nome = "Estrela Negra"
gols_marcados = 15
gols_sofridos = 8
saldo = gols_marcados - gols_sofridos

print(f"⚽ {nome}")
print(f"Gols: {gols_marcados} - {gols_sofridos}")
print(f"Saldo: {saldo}")
print(f"Média: {gols_marcados / 7:.1f} gols/jogo")  # Uma casa decimal
```

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| **Variável** | "Caixinha" que guarda um valor |
| **int** | Número inteiro |
| **float** | Número decimal |
| **str** | Texto (string) |
| **bool** | True ou False |
| **type()** | Descobre o tipo |
| **input()** | Pede dado ao usuário |
| **f-string** | Texto formatado: f"..." |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer aspas no texto
nome = Flamengo        # ❌ ERRO!
nome = "Flamengo"      # ✅

# 2. Usar vírgula em decimais
preco = 19,99          # ❌ ERRO!
preco = 19.99          # ✅

# 3. Somar texto com número
idade = 15
print("Idade: " + idade)      # ❌ ERRO!
print("Idade: " + str(idade)) # ✅
print(f"Idade: {idade}")      # ✅ Melhor!

# 4. Esquecer de converter input
gols = input("Gols: ")
total = gols + 3              # ❌ ERRO! gols é texto!
gols = int(input("Gols: "))
total = gols + 3              # ✅
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie o cadastro de UM TIME com:

1. Nome do time
2. Cidade
3. Ano de fundação
4. Número de jogos
5. Vitórias, empates e derrotas
6. Gols marcados e sofridos

Depois, calcule e mostre:
- Total de pontos (V×3 + E×1)
- Saldo de gols
- Porcentagem de aproveitamento (pontos / (jogos×3) × 100)

**Exemplo de saída:**
```
========================================
⚽ FICHA DO TIME
========================================
Nome: Trovão FC
Cidade: Rio de Janeiro
Fundação: 1998
----------------------------------------
Jogos: 10
Vitórias: 6 | Empates: 2 | Derrotas: 2
Gols: 18 marcados, 10 sofridos
----------------------------------------
📊 ESTATÍSTICAS
Pontos: 20
Saldo de gols: +8
Aproveitamento: 66.7%
========================================
```

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Variáveis em Python - Curso em Vídeo](https://www.youtube.com/watch?v=Vn0wRL2FaO8) - Gustavo Guanabara
- 📺 [Tipos de Dados Python](https://www.youtube.com/watch?v=Oqd2fLMPZfc) - Hashtag Programação
- 📺 [f-strings em Python](https://www.youtube.com/watch?v=F3hMa-Y4bUc) - Eduardo Mendes

**Documentação:**
- 📖 [Tipos Embutidos do Python](https://docs.python.org/pt-br/3/library/stdtypes.html)

---

## ✅ Checklist do Módulo

- [ ] Entendi o que são variáveis
- [ ] Sei criar variáveis com bons nomes
- [ ] Conheço os tipos: int, float, str, bool
- [ ] Sei converter entre tipos
- [ ] Sei usar f-strings
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro conseguiu guardar os dados do time! Mas percebeu outro problema:

```python
pontos = vitorias * 3 + empates * 1
saldo = gols_marcados - gols_sofridos
aproveitamento = pontos / (jogos * 3) * 100
```

> "Estou fazendo várias contas, mas será que estou usando os operadores certos? Como funciona a ordem dessas operações?"

No próximo módulo, Pedro vai dominar os **operadores** para fazer todos os cálculos do campeonato!

**[Módulo 03 - Fazendo Cálculos →](../03-operadores-e-expressoes/README.md)**

---

*"Variáveis são como gavetas: organize bem e fica fácil achar o que precisa!"* 📦
