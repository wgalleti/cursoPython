# 🗺️ Módulo 07: Organizando Dados Complexos com Dicionários

## 📖 O Problema do Paulo

Paulo tinha organizado os times em listas. Mas olhou para o código e viu isso:

```python
times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]
pontos = [18, 15, 12, 8]
gols_marcados = [22, 18, 15, 10]
gols_sofridos = [10, 12, 14, 18]
vitorias = [6, 5, 4, 2]

# Se eu quiser todos os dados do Trovão FC?
indice = times.index("Trovão FC")
print(f"Pontos: {pontos[indice]}")
print(f"Gols: {gols_marcados[indice]}")
print(f"Vitórias: {vitorias[indice]}")
# ... isso é confuso! 😫

# E se eu adicionar um novo dado?
# Preciso criar OUTRA lista e lembrar de manter todas sincronizadas!
```

> "Caramba, são 5 listas diferentes e preciso lembrar que o índice é o mesmo em todas. E se eu quiser buscar pelo NOME do time? E se eu quiser guardar TUDO junto?"

Paulo precisava de uma estrutura que guardasse **dados com etiquetas** - chave e valor juntos. Foi quando descobriu os **DICIONÁRIOS**!

---

## 📖 O que é um Dicionário?

Um **dicionário** é como uma ficha cadastral: você tem um **nome** (chave) e um **valor** associado.

```
┌────────────────────────────────────┐
│ time_estrela_negra:                │
├────────────────────────────────────┤
│ "nome"    : "Estrela Negra"        │
│ "pontos"  : 18                     │
│ "gols"    : 22                     │
│ "vitorias": 6                      │
└────────────────────────────────────┘
```

### Em Python:

```python
# Com listas separadas (ruim! 😫)
nome = "Estrela Negra"
pontos = 18
gols = 22
vitorias = 6

# Com dicionário (bom! 😊)
time = {
    "nome": "Estrela Negra",
    "pontos": 18,
    "gols": 22,
    "vitorias": 6
}

# Acessando dados
print(time["nome"])     # Estrela Negra
print(time["pontos"])   # 18
```

**TUDO JUNTO, organizado por etiquetas!**

---

## 🎯 Criando Dicionários

```python
# Dicionário vazio
time = {}

# Dicionário com dados
time = {
    "nome": "Estrela Negra",
    "cidade": "São Paulo",
    "pontos": 18,
    "gols_marcados": 22,
    "gols_sofridos": 10
}

# Chaves podem ser strings ou números
resultados = {
    1: "Vitória",
    2: "Empate",
    3: "Derrota"
}

# Dicionário com lista dentro!
time = {
    "nome": "Estrela Negra",
    "jogadores": ["Pedro", "João", "Maria"],
    "ultimos_resultados": ["V", "V", "E", "D", "V"]
}
```

---

## 🔍 Acessando Dados

### Pelo nome da chave:

```python
time = {
    "nome": "Estrela Negra",
    "pontos": 18,
    "gols": 22
}

# Acessar pelo nome
print(time["nome"])    # Estrela Negra
print(time["pontos"])  # 18

# ⚠️ Chave que não existe dá ERRO!
# print(time["vitorias"])  # ❌ KeyError!

# Use get() para evitar erro
print(time.get("vitorias", 0))  # 0 (valor padrão)
```

### Verificando se existe:

```python
time = {"nome": "Estrela Negra", "pontos": 18}

# Verificar se a chave existe
if "pontos" in time:
    print(f"Tem {time['pontos']} pontos!")

if "gols" not in time:
    print("Gols não cadastrados ainda")
```

---

## ✏️ Modificando Dicionários

### Adicionando e alterando:

```python
time = {"nome": "Estrela Negra"}

# Adicionar nova chave
time["pontos"] = 18
time["gols"] = 22

# Modificar valor existente
time["pontos"] = 21  # Ganhou mais 3!

print(time)
# {'nome': 'Estrela Negra', 'pontos': 21, 'gols': 22}
```

### Removendo:

```python
time = {"nome": "Estrela Negra", "pontos": 18, "gols": 22}

# Remove e retorna o valor
pontos = time.pop("pontos")
print(f"Removido: {pontos}")  # 18

# Remove pelo del
del time["gols"]

print(time)  # {'nome': 'Estrela Negra'}
```

---

## 🔄 Percorrendo Dicionários

### Pelas chaves:

```python
time = {"nome": "Estrela Negra", "pontos": 18, "gols": 22}

for chave in time:
    print(chave)
# nome
# pontos
# gols
```

### Pelos valores:

```python
for valor in time.values():
    print(valor)
# Estrela Negra
# 18
# 22
```

### Por chave E valor (mais útil!):

```python
for chave, valor in time.items():
    print(f"{chave}: {valor}")
# nome: Estrela Negra
# pontos: 18
# gols: 22
```

---

## 💻 Paulo Cria a Ficha do Time

```python
# ======================================
# FICHA COMPLETA DO TIME
# ======================================

print("=" * 50)
print("⚽ CADASTRO DE TIME")
print("=" * 50)

# Criando o dicionário
time = {
    "nome": input("Nome do time: "),
    "cidade": input("Cidade: "),
    "fundacao": int(input("Ano de fundação: ")),
    "jogos": int(input("Jogos disputados: ")),
    "vitorias": int(input("Vitórias: ")),
    "empates": int(input("Empates: ")),
    "derrotas": int(input("Derrotas: ")),
    "gols_pro": int(input("Gols marcados: ")),
    "gols_contra": int(input("Gols sofridos: "))
}

# Calculando estatísticas
time["pontos"] = time["vitorias"] * 3 + time["empates"]
time["saldo"] = time["gols_pro"] - time["gols_contra"]

if time["jogos"] > 0:
    time["aproveitamento"] = (time["pontos"] / (time["jogos"] * 3)) * 100
else:
    time["aproveitamento"] = 0

# Exibindo a ficha
print("\n" + "=" * 50)
print(f"⚽ {time['nome'].upper()}")
print("=" * 50)
print(f"📍 Cidade: {time['cidade']}")
print(f"📅 Fundação: {time['fundacao']}")
print("-" * 50)
print(f"📊 Jogos: {time['jogos']}")
print(f"✅ Vitórias: {time['vitorias']}")
print(f"🤝 Empates: {time['empates']}")
print(f"❌ Derrotas: {time['derrotas']}")
print("-" * 50)
print(f"⚽ Gols: {time['gols_pro']} pró | {time['gols_contra']} contra")
print(f"📈 Saldo: {time['saldo']:+d}")
print(f"🏆 Pontos: {time['pontos']}")
print(f"📊 Aproveitamento: {time['aproveitamento']:.1f}%")
print("=" * 50)
```

---

## 📋 Lista de Dicionários - O Poder Real!

Paulo percebeu que podia ter uma **lista onde cada elemento é um dicionário**:

```python
# TODOS os times do campeonato!
times = [
    {
        "nome": "Estrela Negra",
        "pontos": 18,
        "gols_pro": 22,
        "gols_contra": 10
    },
    {
        "nome": "Trovão FC",
        "pontos": 15,
        "gols_pro": 18,
        "gols_contra": 12
    },
    {
        "nome": "Leões",
        "pontos": 12,
        "gols_pro": 15,
        "gols_contra": 14
    }
]

# Acessando o primeiro time
print(times[0]["nome"])  # Estrela Negra

# Percorrendo todos os times
for time in times:
    print(f"{time['nome']}: {time['pontos']} pts")
```

---

## 💻 Paulo Cria o Sistema Completo

```python
# ======================================
# SISTEMA DE CAMPEONATO COM DICIONÁRIOS
# ======================================

print("=" * 50)
print("⚽ SISTEMA DE CAMPEONATO")
print("=" * 50)

# Lista de times (cada um é um dicionário)
times = []

# Cadastrar 4 times
for i in range(4):
    print(f"\n📋 Time {i + 1}")
    time = {
        "nome": input("Nome: "),
        "pontos": 0,
        "vitorias": 0,
        "empates": 0,
        "derrotas": 0,
        "gols_pro": 0,
        "gols_contra": 0
    }
    times.append(time)

# Registrar algumas partidas
print("\n" + "=" * 50)
print("📋 REGISTRAR PARTIDAS")
print("=" * 50)

for i in range(2):  # 2 partidas
    print(f"\n⚽ Partida {i + 1}")

    # Mostrar times disponíveis
    for j, time in enumerate(times):
        print(f"  {j + 1}. {time['nome']}")

    idx1 = int(input("Time da casa (número): ")) - 1
    idx2 = int(input("Time visitante (número): ")) - 1
    gols1 = int(input(f"Gols {times[idx1]['nome']}: "))
    gols2 = int(input(f"Gols {times[idx2]['nome']}: "))

    # Atualizar gols
    times[idx1]["gols_pro"] += gols1
    times[idx1]["gols_contra"] += gols2
    times[idx2]["gols_pro"] += gols2
    times[idx2]["gols_contra"] += gols1

    # Atualizar pontos
    if gols1 > gols2:
        times[idx1]["pontos"] += 3
        times[idx1]["vitorias"] += 1
        times[idx2]["derrotas"] += 1
        print(f"🏆 {times[idx1]['nome']} venceu!")
    elif gols2 > gols1:
        times[idx2]["pontos"] += 3
        times[idx2]["vitorias"] += 1
        times[idx1]["derrotas"] += 1
        print(f"🏆 {times[idx2]['nome']} venceu!")
    else:
        times[idx1]["pontos"] += 1
        times[idx2]["pontos"] += 1
        times[idx1]["empates"] += 1
        times[idx2]["empates"] += 1
        print("🤝 Empate!")

# Ordenar por pontos (decrescente)
times.sort(key=lambda x: (x["pontos"], x["gols_pro"] - x["gols_contra"]), reverse=True)

# Mostrar classificação
print("\n" + "=" * 50)
print("🏆 CLASSIFICAÇÃO")
print("=" * 50)
print(f"\n{'Pos':<5}{'Time':<15}{'P':<5}{'V':<5}{'E':<5}{'D':<5}{'GP':<5}{'GC':<5}{'SG':<5}")
print("-" * 55)

for i, time in enumerate(times):
    saldo = time["gols_pro"] - time["gols_contra"]
    print(f"{i+1}º    {time['nome']:<15}{time['pontos']:<5}{time['vitorias']:<5}{time['empates']:<5}{time['derrotas']:<5}{time['gols_pro']:<5}{time['gols_contra']:<5}{saldo:+d}")

print(f"\n🥇 Líder: {times[0]['nome']}")
```

---

## 🎭 Conjuntos (Sets) - Coleções Sem Repetição

Paulo descobriu outra estrutura útil: **conjuntos** não permitem duplicatas!

```python
# Criando um conjunto
artilheiros = {"Pedro", "João", "Maria"}

# Tentar adicionar duplicata
artilheiros.add("Pedro")
print(artilheiros)  # {'Pedro', 'João', 'Maria'} - Pedro não duplicou!

# Útil para remover duplicatas de uma lista
goleadores = ["Pedro", "Pedro", "João", "Pedro", "Maria"]
goleadores_unicos = set(goleadores)
print(goleadores_unicos)  # {'Pedro', 'João', 'Maria'}
```

### Paulo usa para verificar cartões:

```python
# Times que já levaram cartão vermelho
times_com_vermelho = {"Estrela Negra", "Leões"}

# Verificar se um time levou
time_consulta = "Trovão FC"
if time_consulta in times_com_vermelho:
    print(f"{time_consulta} já levou cartão vermelho!")
else:
    print(f"{time_consulta} não levou cartão vermelho ainda")

# Adicionar novo time à lista
times_com_vermelho.add("Águias")
```

### Operações com conjuntos:

```python
# Times na fase de grupos
grupo_a = {"Estrela Negra", "Trovão FC", "Leões", "Águias"}
grupo_b = {"Falcões", "Tubarões", "Panteras", "Lobos"}

# Times que jogaram ontem
jogaram_ontem = {"Estrela Negra", "Trovão FC", "Falcões", "Panteras"}

# Quais do grupo A jogaram ontem?
grupo_a_ontem = grupo_a & jogaram_ontem  # Interseção
print(f"Grupo A que jogou: {grupo_a_ontem}")

# Todos os times que jogaram (união de todos)
todos_times = grupo_a | grupo_b
print(f"Total de times: {len(todos_times)}")
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
time = {"nome": "Flamengo", "pontos": 18}
print(time["nome"])  # Flamengo
```

**JavaScript:**
```javascript
let time = {nome: "Flamengo", pontos: 18};
console.log(time.nome);  // Flamengo
```

**Java:**
```java
Map<String, Object> time = new HashMap<>();
time.put("nome", "Flamengo");
time.put("pontos", 18);
System.out.println(time.get("nome"));  // Flamengo
```

**Go:**
```go
time := map[string]interface{}{
    "nome": "Flamengo",
    "pontos": 18,
}
fmt.Println(time["nome"])  // Flamengo
```

> Python tem a sintaxe mais limpa para dicionários! 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `dict` | Dicionário (chave-valor) |
| `chave` | Identificador do dado |
| `valor` | O dado em si |
| `get()` | Busca segura (com valor padrão) |
| `items()` | Retorna chave e valor |
| `keys()` | Retorna só as chaves |
| `values()` | Retorna só os valores |
| `set` | Conjunto (sem duplicatas) |

### ⚠️ Erros Comuns:

```python
# 1. Chave não existe
time = {"nome": "Flamengo"}
print(time["pontos"])  # ❌ KeyError!
print(time.get("pontos", 0))  # ✅ Retorna 0

# 2. Usar lista como chave (listas são mutáveis!)
dados = {[1, 2]: "valor"}  # ❌ TypeError!
dados = {(1, 2): "valor"}  # ✅ Tupla pode

# 3. Acessar conjunto por índice
numeros = {1, 2, 3}
print(numeros[0])  # ❌ TypeError! Conjunto não tem índice

# 4. Achar que dicionário mantém ordem
# Em Python 3.7+ mantém ordem de inserção
# Mas não confie nisso para lógica do programa!
```

---

## 🏆 Desafio do Módulo

Paulo quer que você crie um **sistema completo de gerenciamento** que:

1. Cadastre N times (cada um como dicionário)
2. Registre partidas entre os times
3. Atualize automaticamente pontos, gols e estatísticas
4. Mostre a classificação ordenada
5. Mostre estatísticas do campeonato:
   - Artilheiro (time com mais gols)
   - Melhor defesa (time com menos gols sofridos)
   - Maior saldo de gols

**Bônus:** Use conjuntos para controlar quais times já jogaram em cada rodada!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Dicionários em Python - Curso em Vídeo](https://www.youtube.com/watch?v=2lJYe-o0qXA) - Gustavo Guanabara
- 📺 [Conjuntos em Python](https://www.youtube.com/watch?v=4LQ4oT7hrz8) - Curso em Vídeo
- 📺 [Dict Comprehension](https://www.youtube.com/watch?v=IZEAPEJyp64) - Programação Dinâmica
- 📺 [Estruturas de Dados Python](https://www.youtube.com/watch?v=yJQ1Jk8xjmQ) - Hashtag Programação

**Documentação:**
- 📖 [Dicionários Python](https://docs.python.org/pt-br/3/tutorial/datastructures.html#dictionaries)

---

## ✅ Checklist do Módulo

- [ ] Sei criar dicionários
- [ ] Sei acessar e modificar valores
- [ ] Sei percorrer dicionários
- [ ] Sei usar lista de dicionários
- [ ] Entendo conjuntos (sets)
- [ ] Sei quando usar cada estrutura
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Paulo estava feliz! O sistema funcionava. Mas olhou para o código e viu:

```python
# Calcular pontos
pontos = vitorias * 3 + empates

# ... 50 linhas depois...

# Calcular pontos de novo
pontos = vitorias * 3 + empates

# ... mais 30 linhas depois...

# Calcular pontos de novo!
pontos = vitorias * 3 + empates
```

> "Estou repetindo o MESMO código em vários lugares! Se a regra mudar (tipo, vitória valer 4 pontos), vou ter que mudar em 10 lugares diferentes. Preciso de um jeito de escrever esse código UMA VEZ e usar em vários lugares..."

No próximo módulo, Paulo vai descobrir as **FUNÇÕES**!

**[Módulo 08 - Funções →](../08-funcoes/README.md)**

---

*"Dicionários são como fichas cadastrais: tudo organizado por nome!"* 🗂️
