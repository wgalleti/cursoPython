# 📚 Módulo 06: Organizando os Times com Listas

## 📖 O Problema do Pedro

Pedro tinha conseguido processar várias partidas com os loops. Mas olhou para o código e viu isso:

```python
time1 = "Flamengo"
time2 = "Palmeiras"
time3 = "São Pedro"
time4 = "Santos"
time5 = "Corinthians"
time6 = "Grêmio"
time7 = "Internacional"
time8 = "Atlético-MG"

pontos1 = 15
pontos2 = 12
pontos3 = 11
# ... 😫
```

> "Mano, são 8 times! Se eu precisar de 20 times, vou criar 20 variáveis? E como eu faço pra ordenar isso por pontos? Pra mostrar quem tá em primeiro?"

Pedro precisava de uma forma de guardar **VÁRIOS valores em UMA ÚNICA variável**. Foi quando descobriu as **LISTAS**!

---

## 📋 O que é uma Lista?

Uma **lista** é como uma tabela de uma coluna onde você guarda vários valores:

```
┌────────────────────────┐
│ times:                 │ ← Nome da lista
├────────────────────────┤
│ 0: "Flamengo"          │
│ 1: "Palmeiras"         │
│ 2: "São Pedro"         │
│ 3: "Santos"            │
│ 4: "Corinthians"       │
└────────────────────────┘
```

### Em Python:

```python
# Antes (ruim! 😫)
time1 = "Flamengo"
time2 = "Palmeiras"
time3 = "São Pedro"

# Depois (bom! 😊)
times = ["Flamengo", "Palmeiras", "São Pedro"]
```

**Uma única variável guardando TODOS os times!**

---

## 🎯 Criando Listas

```python
# Lista vazia (Pedro ainda vai cadastrar os times)
times = []

# Lista de times
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

# Lista de pontuações
pontos = [15, 12, 10, 8]

# Lista mista (pode ter tipos diferentes!)
partida = ["Flamengo", 3, "Palmeiras", 1, True]

# Lista de listas (tabela!)
tabela = [
    ["Flamengo", 15],
    ["Palmeiras", 12],
    ["Santos", 10]
]
```

---

## 🔢 Acessando Elementos (Índices)

**⚠️ Python conta do ZERO!** O primeiro elemento é índice 0.

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]
#         índice 0         índice 1    índice 2  índice 3

print(times[0])   # Estrela Negra (primeiro)
print(times[1])   # Trovão FC (segundo)
print(times[3])   # Águias (último)

# Índices negativos - contam de trás pra frente!
print(times[-1])  # Águias (último)
print(times[-2])  # Leões (penúltimo)
```

### Pedro mostra o líder e o lanterna:

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]
# (já ordenado por pontos)

print(f"🥇 Líder: {times[0]}")
print(f"😢 Lanterna: {times[-1]}")
```

---

## ✂️ Fatiamento (Slicing)

Pedro pode pegar "pedaços" da lista:

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias", "Falcões", "Tubarões"]

# Pegar os 3 primeiros (G3)
g3 = times[0:3]
print(f"G3: {g3}")  # ['Estrela Negra', 'Trovão FC', 'Leões']

# Pegar do 4º em diante
resto = times[3:]
print(f"Resto: {resto}")  # ['Águias', 'Falcões', 'Tubarões']

# Pegar os 2 últimos (zona de rebaixamento)
z2 = times[-2:]
print(f"Z2: {z2}")  # ['Falcões', 'Tubarões']

# Invertendo a lista
invertido = times[::-1]
print(f"Invertido: {invertido}")
```

### Sintaxe do fatiamento:

```python
lista[início:fim:passo]
# início = onde começa (inclui)
# fim = onde termina (NÃO inclui)
# passo = de quanto em quanto pula
```

---

## ➕ Adicionando Elementos

### append() - Adiciona no final

```python
times = ["Estrela Negra", "Trovão FC"]

# Novo time entra no campeonato
times.append("Leões")
print(times)  # ['Estrela Negra', 'Trovão FC', 'Leões']

times.append("Águias")
print(times)  # ['Estrela Negra', 'Trovão FC', 'Leões', 'Águias']
```

### insert() - Adiciona em posição específica

```python
times = ["Estrela Negra", "Trovão FC", "Leões"]

# Inserir na posição 1
times.insert(1, "Novo Time")
print(times)  # ['Estrela Negra', 'Novo Time', 'Trovão FC', 'Leões']
```

### Pedro cadastra times:

```python
times = []

print("⚽ CADASTRO DE TIMES")
print("=" * 40)

for i in range(4):
    nome = input(f"Nome do time {i + 1}: ")
    times.append(nome)

print(f"\n✅ Times cadastrados: {times}")
print(f"Total: {len(times)} times")
```

---

## ➖ Removendo Elementos

### remove() - Remove pelo valor

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

# Time desistiu do campeonato
times.remove("Trovão FC")
print(times)  # ['Estrela Negra', 'Leões', 'Águias']
```

### pop() - Remove pelo índice (e retorna o valor)

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

# Remove o último
ultimo = times.pop()
print(f"Removido: {ultimo}")  # Águias
print(times)  # ['Estrela Negra', 'Trovão FC', 'Leões']

# Remove o primeiro
primeiro = times.pop(0)
print(f"Removido: {primeiro}")  # Estrela Negra
```

---

## 🔍 Métodos Úteis

```python
times = ["Leões", "Estrela Negra", "Trovão FC", "Águias", "Leões"]

# len() - Quantos elementos tem
print(f"Total de times: {len(times)}")  # 5

# count() - Quantas vezes aparece
print(f"Leões aparece: {times.count('Leões')} vezes")  # 2

# index() - Em qual posição está
print(f"Trovão FC está na posição: {times.index('Trovão FC')}")  # 2

# in - Verifica se existe
if "Estrela Negra" in times:
    print("Estrela Negra está no campeonato!")

# sort() - Ordena a lista
times.sort()
print(f"Ordem alfabética: {times}")

# reverse() - Inverte a lista
times.reverse()
print(f"Invertido: {times}")
```

---

## 🔄 Percorrendo Listas com FOR

### Jeito 1: Percorrer elementos

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

print("⚽ TIMES DO CAMPEONATO:")
for time in times:
    print(f"  - {time}")
```

### Jeito 2: Com índice (enumerate)

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

print("🏆 CLASSIFICAÇÃO:")
for posicao, time in enumerate(times, start=1):
    print(f"  {posicao}º - {time}")
```

**Saída:**
```
🏆 CLASSIFICAÇÃO:
  1º - Estrela Negra
  2º - Trovão FC
  3º - Leões
  4º - Águias
```

---

## 💻 Pedro Cria o Sistema de Classificação

```python
# ======================================
# SISTEMA DE CLASSIFICAÇÃO
# ======================================

print("=" * 50)
print("⚽ CLASSIFICAÇÃO DO CAMPEONATO")
print("=" * 50)

# Dados dos times (nome, pontos, gols)
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]
pontos = [18, 15, 12, 8]
gols = [22, 18, 15, 10]

print("\n🏆 TABELA:")
print("-" * 50)
print(f"{'Pos':<5}{'Time':<20}{'Pts':<8}{'Gols':<8}")
print("-" * 50)

for i in range(len(times)):
    posicao = i + 1

    # Emoji baseado na posição
    if posicao == 1:
        emoji = "🥇"
    elif posicao == 2:
        emoji = "🥈"
    elif posicao == 3:
        emoji = "🥉"
    else:
        emoji = "  "

    print(f"{emoji} {posicao}   {times[i]:<20}{pontos[i]:<8}{gols[i]:<8}")

print("-" * 50)

# Estatísticas
print(f"\n📊 ESTATÍSTICAS:")
print(f"   Total de times: {len(times)}")
print(f"   Líder: {times[0]} com {pontos[0]} pontos")
print(f"   Lanterna: {times[-1]} com {pontos[-1]} pontos")
print(f"   Total de gols: {sum(gols)}")
print(f"   Média de pontos: {sum(pontos) / len(pontos):.1f}")
```

---

## 🔒 Tuplas - Listas que Não Mudam

Pedro descobriu que algumas coisas **não devem mudar**. Para isso existe a **TUPLA**:

```python
# Tupla = lista imutável (usa parênteses)
regras = (3, 1, 0)  # Pontos: vitória, empate, derrota

print(f"Vitória: {regras[0]} pontos")
print(f"Empate: {regras[1]} ponto")
print(f"Derrota: {regras[2]} pontos")

# Tentar modificar dá erro!
# regras[0] = 4  # ❌ ERRO! Tuplas são imutáveis
```

### Quando usar cada uma?

| Use **LISTA** quando... | Use **TUPLA** quando... |
|-------------------------|-------------------------|
| Dados podem mudar | Dados são fixos |
| Lista de times | Regras de pontuação |
| Placar de partidas | Coordenadas |
| Ranking (muda sempre) | Constantes do sistema |

### Exemplo prático:

```python
# Tupla para regras (nunca mudam)
PONTOS_VITORIA = 3
PONTOS_EMPATE = 1
PONTOS_DERROTA = 0

# Ou como tupla
REGRAS = (3, 1, 0)

# Lista para times (podem mudar)
times = ["Estrela Negra", "Trovão FC"]

# Time novo entra
times.append("Leões")  # ✅ OK, lista pode mudar
```

---

## 📊 Pedro Cria o Simulador Completo

```python
# ======================================
# SIMULADOR DE CAMPEONATO
# ======================================
import random

print("=" * 50)
print("⚽ SIMULADOR DE CAMPEONATO")
print("=" * 50)

# Times do campeonato
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]

# Inicializa pontos e gols (todos começam com 0)
pontos = [0, 0, 0, 0]
gols_marcados = [0, 0, 0, 0]
gols_sofridos = [0, 0, 0, 0]

# Simular 3 rodadas
for rodada in range(1, 4):
    print(f"\n📅 RODADA {rodada}")
    print("-" * 40)

    # Partida 1: Time 0 vs Time 1
    g1 = random.randint(0, 4)
    g2 = random.randint(0, 4)
    print(f"   {times[0]} {g1} x {g2} {times[1]}")

    gols_marcados[0] += g1
    gols_marcados[1] += g2
    gols_sofridos[0] += g2
    gols_sofridos[1] += g1

    if g1 > g2:
        pontos[0] += 3
    elif g2 > g1:
        pontos[1] += 3
    else:
        pontos[0] += 1
        pontos[1] += 1

    # Partida 2: Time 2 vs Time 3
    g3 = random.randint(0, 4)
    g4 = random.randint(0, 4)
    print(f"   {times[2]} {g3} x {g4} {times[3]}")

    gols_marcados[2] += g3
    gols_marcados[3] += g4
    gols_sofridos[2] += g4
    gols_sofridos[3] += g3

    if g3 > g4:
        pontos[2] += 3
    elif g4 > g3:
        pontos[3] += 3
    else:
        pontos[2] += 1
        pontos[3] += 1

# Mostrar classificação final
print("\n" + "=" * 50)
print("🏆 CLASSIFICAÇÃO FINAL")
print("=" * 50)

# Criar lista de dados para ordenar
dados = []
for i in range(len(times)):
    saldo = gols_marcados[i] - gols_sofridos[i]
    dados.append([pontos[i], saldo, gols_marcados[i], times[i]])

# Ordenar por pontos (decrescente)
dados.sort(reverse=True)

print(f"\n{'Pos':<5}{'Time':<15}{'P':<5}{'SG':<5}{'GM':<5}")
print("-" * 35)

for i, dado in enumerate(dados):
    pts, saldo, gm, nome = dado
    print(f"{i+1}º    {nome:<15}{pts:<5}{saldo:+d}   {gm:<5}")

print(f"\n🏆 CAMPEÃO: {dados[0][3]}!")
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
times = ["Flamengo", "Palmeiras", "Santos"]
times.append("Corinthians")
print(times[0])  # Flamengo
```

**JavaScript:**
```javascript
let times = ["Flamengo", "Palmeiras", "Santos"];
times.push("Corinthians");
console.log(times[0]);  // Flamengo
```

**Java:**
```java
ArrayList<String> times = new ArrayList<>();
times.add("Flamengo");
times.add("Palmeiras");
System.out.println(times.get(0));  // Flamengo
```

**Go:**
```go
times := []string{"Flamengo", "Palmeiras", "Santos"}
times = append(times, "Corinthians")
fmt.Println(times[0])  // Flamengo
```

> Python é mais simples! Não precisa declarar tipo nem importar nada. 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `list` | Lista mutável de valores |
| `tuple` | Lista imutável de valores |
| `índice` | Posição na lista (começa em 0!) |
| `append()` | Adiciona no final |
| `remove()` | Remove pelo valor |
| `pop()` | Remove pelo índice |
| `sort()` | Ordena a lista |
| `len()` | Tamanho da lista |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer que índice começa em 0
times = ["A", "B", "C"]
print(times[1])  # "B", não "A"!

# 2. Índice fora do alcance
times = ["A", "B", "C"]
print(times[5])  # ❌ IndexError!

# 3. Tentar modificar tupla
regras = (3, 1, 0)
regras[0] = 4  # ❌ TypeError!

# 4. Confundir append com extend
lista = [1, 2, 3]
lista.append([4, 5])  # [1, 2, 3, [4, 5]] 😕
lista.extend([4, 5])  # [1, 2, 3, 4, 5] ✅

# 5. Modificar lista enquanto percorre
times = ["A", "B", "C"]
for time in times:
    times.remove(time)  # ❌ Comportamento estranho!
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie um **sistema de cadastro e classificação** que:

1. Pergunte quantos times terá o campeonato
2. Cadastre o nome de cada time
3. Cadastre os pontos de cada time
4. Mostre a classificação ordenada por pontos
5. Destaque o campeão e o lanterna

**Bônus:** Adicione saldo de gols como critério de desempate!

**Exemplo de saída:**
```
⚽ CADASTRO DE TIMES
Quantos times? 4
Nome do time 1: Estrela Negra
Pontos: 18
Nome do time 2: Trovão FC
Pontos: 15
...

🏆 CLASSIFICAÇÃO FINAL
1º - Estrela Negra (18 pts)
2º - Trovão FC (15 pts)
3º - Leões (12 pts)
4º - Águias (8 pts)

🥇 Campeão: Estrela Negra!
😢 Lanterna: Águias
```

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Listas em Python - Curso em Vídeo](https://www.youtube.com/watch?v=p9nH-ze3-AM) - Gustavo Guanabara
- 📺 [Tuplas em Python](https://www.youtube.com/watch?v=_UfxAgsQYL8) - Curso em Vídeo
- 📺 [Manipulação de Listas](https://www.youtube.com/watch?v=N8D0d6YWNVw) - Hashtag Programação
- 📺 [List Comprehension](https://www.youtube.com/watch?v=_w7W5tKoIk8) - Programação Dinâmica

**Documentação:**
- 📖 [Listas Python](https://docs.python.org/pt-br/3/tutorial/datastructures.html)

---

## ✅ Checklist do Módulo

- [ ] Sei criar listas
- [ ] Sei acessar elementos por índice
- [ ] Sei adicionar e remover elementos
- [ ] Sei percorrer listas com for
- [ ] Entendo a diferença entre lista e tupla
- [ ] Sei ordenar listas
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro conseguiu organizar os times em listas! Mas percebeu um problema:

```python
times = ["Estrela Negra", "Trovão FC", "Leões"]
pontos = [18, 15, 12]
gols = [22, 18, 15]
vitorias = [6, 5, 4]

# Se eu quiser todos os dados do Trovão FC?
# Preciso lembrar que está na posição 1 em TODAS as listas!
indice = times.index("Trovão FC")
print(f"Pontos: {pontos[indice]}")
print(f"Gols: {gols[indice]}")
# ... isso é complicado! 😫
```

> "Preciso de um jeito de guardar TODOS os dados de um time JUNTO, com etiquetas. Tipo: nome='Trovão FC', pontos=15, gols=18..."

No próximo módulo, Pedro vai descobrir os **DICIONÁRIOS**!

**[Módulo 07 - Dicionários e Conjuntos →](../07-dicionarios-e-conjuntos/README.md)**

---

*"Listas são a espinha dorsal de qualquer sistema que trabalha com múltiplos dados!"* 📋
