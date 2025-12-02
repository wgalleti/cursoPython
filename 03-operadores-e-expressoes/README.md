# 🧮 Módulo 03: Fazendo os Cálculos do Campeonato

## 📖 O Problema do Pedro

Pedro já tinha as variáveis do campeonato, mas agora precisava fazer os cálculos:

```python
vitorias = 5
empates = 2
derrotas = 1
gols_marcados = 15
gols_sofridos = 8
jogos = 8
```

> "Preciso calcular os pontos, o saldo de gols, o aproveitamento... mas como faço essas contas no Python?"

Pedro descobriu os **OPERADORES** - os símbolos que fazem as operações matemáticas e lógicas!

---

## ➕ Operadores Aritméticos

São as operações matemáticas básicas:

| Operador | Nome | Exemplo | Resultado |
|----------|------|---------|-----------|
| `+` | Adição | `5 + 3` | `8` |
| `-` | Subtração | `10 - 4` | `6` |
| `*` | Multiplicação | `7 * 2` | `14` |
| `/` | Divisão | `15 / 3` | `5.0` |
| `//` | Divisão Inteira | `17 // 5` | `3` |
| `%` | Resto (Módulo) | `17 % 5` | `2` |
| `**` | Potência | `2 ** 3` | `8` |

### Pedro calcula os pontos:

```python
# Dados do time
vitorias = 5
empates = 2
derrotas = 1

# Cálculo de pontos
# Vitória = 3 pontos, Empate = 1 ponto
pontos = vitorias * 3 + empates * 1

print(f"Vitórias: {vitorias} × 3 = {vitorias * 3}")
print(f"Empates: {empates} × 1 = {empates * 1}")
print(f"Total de pontos: {pontos}")
```

**Saída:**
```
Vitórias: 5 × 3 = 15
Empates: 2 × 1 = 2
Total de pontos: 17
```

### Pedro calcula o saldo de gols:

```python
gols_marcados = 15
gols_sofridos = 8

saldo = gols_marcados - gols_sofridos

print(f"Gols marcados: {gols_marcados}")
print(f"Gols sofridos: {gols_sofridos}")
print(f"Saldo de gols: {saldo}")
```

### Pedro calcula o aproveitamento:

```python
pontos = 17
jogos = 8

# Máximo de pontos possível = jogos × 3
maximo_pontos = jogos * 3

# Aproveitamento = (pontos / máximo) × 100
aproveitamento = (pontos / maximo_pontos) * 100

print(f"Pontos: {pontos} de {maximo_pontos} possíveis")
print(f"Aproveitamento: {aproveitamento:.1f}%")
```

**Saída:**
```
Pontos: 17 de 24 possíveis
Aproveitamento: 70.8%
```

---

## 📐 Ordem das Operações

Python segue a mesma ordem da matemática:

1. **P**arênteses `()`
2. **E**xponenciação `**`
3. **M**ultiplicação `*` e **D**ivisão `/` (esquerda → direita)
4. **A**dição `+` e **S**ubtração `-` (esquerda → direita)

### Exemplo importante:

```python
# SEM parênteses - multiplicação primeiro!
pontos = 5 * 3 + 2 * 1
# Resultado: 15 + 2 = 17 ✅

# COM parênteses - muda a ordem
resultado = (5 + 2) * 3
# Resultado: 7 * 3 = 21

# No aproveitamento, os parênteses são essenciais!
aproveitamento = pontos / jogos * 3 * 100   # ❌ Errado!
aproveitamento = (pontos / (jogos * 3)) * 100  # ✅ Certo!
```

> **Dica do Pedro:** Na dúvida, use parênteses! Deixa o código mais claro.

---

## 🔢 Divisão Inteira e Resto

Pedro descobriu dois operadores muito úteis:

### Divisão Inteira (`//`):

```python
# Quantas rodadas completas em 22 jogos (4 times)?
# Cada rodada = 2 jogos (cada time joga uma vez)
jogos = 22
jogos_por_rodada = 2

rodadas_completas = jogos // jogos_por_rodada
print(f"Rodadas completas: {rodadas_completas}")  # 11
```

### Resto da Divisão (`%`):

```python
# Sobrou algum jogo?
jogos_restantes = jogos % jogos_por_rodada
print(f"Jogos restantes: {jogos_restantes}")  # 0
```

### Uso clássico: Par ou Ímpar?

```python
numero = 17

# Se o resto da divisão por 2 for 0, é par!
if numero % 2 == 0:
    print(f"{numero} é PAR")
else:
    print(f"{numero} é ÍMPAR")
```

---

## 🔀 Operadores de Comparação

Pedro precisava comparar valores para decidir quem ganhou:

| Operador | Significado | Exemplo |
|----------|-------------|---------|
| `==` | Igual a | `5 == 5` → `True` |
| `!=` | Diferente de | `5 != 3` → `True` |
| `>` | Maior que | `10 > 5` → `True` |
| `<` | Menor que | `3 < 7` → `True` |
| `>=` | Maior ou igual | `5 >= 5` → `True` |
| `<=` | Menor ou igual | `4 <= 5` → `True` |

### Pedro determina o vencedor:

```python
gols_casa = 3
gols_visitante = 1

# Comparações retornam True ou False
casa_venceu = gols_casa > gols_visitante
visitante_venceu = gols_visitante > gols_casa
empate = gols_casa == gols_visitante

print(f"Placar: {gols_casa} x {gols_visitante}")
print(f"Casa venceu? {casa_venceu}")      # True
print(f"Visitante venceu? {visitante_venceu}")  # False
print(f"Empate? {empate}")                # False
```

---

## 🔗 Operadores Lógicos

Pedro precisava combinar condições:

| Operador | Significado | Quando é True |
|----------|-------------|---------------|
| `and` | E | Todas verdadeiras |
| `or` | OU | Pelo menos uma verdadeira |
| `not` | NÃO | Inverte o valor |

### Pedro verifica classificação:

```python
pontos = 17
saldo_gols = 7
posicao = 2

# Time classifica se: está no top 4 E tem saldo positivo
no_top4 = posicao <= 4
saldo_positivo = saldo_gols > 0

classificado = no_top4 and saldo_positivo
print(f"Classificado? {classificado}")  # True

# Time vai pra Libertadores se: é campeão OU vice
vai_libertadores = posicao == 1 or posicao == 2
print(f"Vai pra Libertadores? {vai_libertadores}")  # True

# Time NÃO está rebaixado
esta_rebaixado = posicao > 16
nao_rebaixado = not esta_rebaixado
print(f"Não está rebaixado? {nao_rebaixado}")  # True
```

---

## ⚡ Operadores de Atribuição

Atalhos para operações comuns:

```python
pontos = 0

# Jeito longo
pontos = pontos + 3
print(pontos)  # 3

# Jeito curto (atribuição composta)
pontos += 3    # Igual a: pontos = pontos + 3
print(pontos)  # 6

# Todos os atalhos:
pontos += 3    # soma e atribui
pontos -= 1    # subtrai e atribui
pontos *= 2    # multiplica e atribui
pontos /= 2    # divide e atribui
```

### Pedro atualiza pontuação:

```python
# Time começa com 0 pontos
pontos_time = 0

print("=== CAMPEONATO ===")

# Rodada 1: Vitória
pontos_time += 3
print(f"Vitória! Pontos: {pontos_time}")

# Rodada 2: Empate
pontos_time += 1
print(f"Empate! Pontos: {pontos_time}")

# Rodada 3: Vitória
pontos_time += 3
print(f"Vitória! Pontos: {pontos_time}")

# Rodada 4: Derrota
pontos_time += 0  # Não ganha pontos
print(f"Derrota! Pontos: {pontos_time}")

print(f"\nTotal: {pontos_time} pontos")
```

---

## 💻 Pedro Monta o Sistema de Cálculos

```python
# ================================
# SISTEMA DE CÁLCULOS DO CAMPEONATO
# ================================

print("=" * 45)
print("⚽ CALCULADORA DO CAMPEONATO")
print("=" * 45)

# Dados do time
time = "Estrela Negra"
jogos = 10
vitorias = 6
empates = 2
derrotas = 2
gols_pro = 18
gols_contra = 10

# CÁLCULOS
pontos = vitorias * 3 + empates * 1
saldo_gols = gols_pro - gols_contra
max_pontos = jogos * 3
aproveitamento = (pontos / max_pontos) * 100
media_gols = gols_pro / jogos

# COMPARAÇÕES
bom_aproveitamento = aproveitamento >= 60
saldo_positivo = saldo_gols > 0
invicto = derrotas == 0

# EXIBIÇÃO
print(f"\n🏆 {time}")
print("-" * 45)
print(f"📊 Jogos: {jogos}")
print(f"✅ Vitórias: {vitorias}")
print(f"🤝 Empates: {empates}")
print(f"❌ Derrotas: {derrotas}")
print("-" * 45)
print(f"⚽ Gols: {gols_pro} marcados, {gols_contra} sofridos")
print(f"📈 Saldo: {saldo_gols:+d}")  # :+d mostra o sinal
print(f"📊 Média de gols: {media_gols:.2f} por jogo")
print("-" * 45)
print(f"🏅 Pontos: {pontos} de {max_pontos} possíveis")
print(f"📈 Aproveitamento: {aproveitamento:.1f}%")
print("-" * 45)
print(f"✅ Bom aproveitamento (≥60%)? {bom_aproveitamento}")
print(f"✅ Saldo positivo? {saldo_positivo}")
print(f"✅ Invicto? {invicto}")
print("=" * 45)
```

**Saída:**
```
=============================================
⚽ CALCULADORA DO CAMPEONATO
=============================================

🏆 Estrela Negra
---------------------------------------------
📊 Jogos: 10
✅ Vitórias: 6
🤝 Empates: 2
❌ Derrotas: 2
---------------------------------------------
⚽ Gols: 18 marcados, 10 sofridos
📈 Saldo: +8
📊 Média de gols: 1.80 por jogo
---------------------------------------------
🏅 Pontos: 20 de 30 possíveis
📈 Aproveitamento: 66.7%
---------------------------------------------
✅ Bom aproveitamento (≥60%)? True
✅ Saldo positivo? True
✅ Invicto? False
=============================================
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
pontos = vitorias * 3 + empates
aproveitamento = (pontos / (jogos * 3)) * 100
```

**JavaScript:**
```javascript
let pontos = vitorias * 3 + empates;
let aproveitamento = (pontos / (jogos * 3)) * 100;
```

**Java:**
```java
int pontos = vitorias * 3 + empates;
double aproveitamento = ((double) pontos / (jogos * 3)) * 100;
```

> Note que em Java precisamos converter para `double` para ter decimais. Python faz isso automaticamente!

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `+, -, *, /` | Operadores aritméticos básicos |
| `//` | Divisão inteira (ignora decimais) |
| `%` | Resto da divisão (módulo) |
| `**` | Potência |
| `==, !=, <, >` | Comparação |
| `and, or, not` | Lógicos |
| `+=, -=, *=` | Atribuição composta |

### ⚠️ Erros Comuns:

```python
# 1. Confundir = com ==
pontos = 10      # Atribuição (pontos RECEBE 10)
pontos == 10     # Comparação (pontos É IGUAL a 10?)

# 2. Divisão por zero
media = gols / jogos  # ❌ Se jogos = 0, dá ERRO!

# 3. Ordem das operações
aproveitamento = pontos / jogos * 3 * 100   # ❌ Errado
aproveitamento = (pontos / (jogos * 3)) * 100  # ✅ Certo

# 4. Comparação de strings com números
gols = "3"
total = gols + 2  # ❌ ERRO! gols é string
gols = int(gols)
total = gols + 2  # ✅ Agora funciona
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie uma **calculadora completa de estatísticas** que:

1. Receba os dados de um time (nome, jogos, V, E, D, gols pró/contra)
2. Calcule:
   - Total de pontos
   - Saldo de gols
   - Aproveitamento (%)
   - Média de gols por jogo
3. Mostre se o time:
   - Tem aproveitamento ≥ 60%
   - Tem saldo positivo
   - Está invicto

**Bônus:** Use `input()` para pedir os dados ao usuário!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Operadores Aritméticos Python](https://www.youtube.com/watch?v=Vn0wRL2FaO8) - Curso em Vídeo
- 📺 [Operadores de Comparação](https://www.youtube.com/watch?v=k8lx7T9Gxiw) - Hashtag Programação
- 📺 [Operadores Lógicos](https://www.youtube.com/watch?v=Ig4QZNpVZYs) - Hashtag Programação

**Documentação:**
- 📖 [Expressões em Python](https://docs.python.org/pt-br/3/reference/expressions.html)

---

## ✅ Checklist do Módulo

- [ ] Sei usar operadores aritméticos (+, -, *, /, //, %, **)
- [ ] Entendo a ordem das operações
- [ ] Sei usar operadores de comparação
- [ ] Sei combinar condições com and/or/not
- [ ] Sei usar atalhos de atribuição (+=, -=)
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro agora consegue fazer todos os cálculos. Mas surgiu um novo problema:

```python
casa_venceu = gols_casa > gols_visitante  # True ou False

# Mas como eu FAÇO ALGO diferente dependendo do resultado?
# Se casa venceu, dar 3 pontos
# Se empatou, dar 1 ponto
# Se perdeu, dar 0 pontos
```

> "Preciso que o programa tome DECISÕES! Faça uma coisa se for verdade, outra se for falso..."

No próximo módulo, Pedro vai aprender as **estruturas condicionais** (if/else)!

**[Módulo 04 - Tomando Decisões →](../04-estruturas-condicionais/README.md)**

---

*"Operadores são as ferramentas do programador. Domine-os e você pode calcular qualquer coisa!"* 🧮
