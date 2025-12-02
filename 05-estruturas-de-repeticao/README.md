# 🔁 Módulo 05: Repetindo Tarefas Automaticamente

## 📖 O Problema do Pedro

Pedro tinha conseguido registrar uma partida. Mas o campeonato tem 8 times e várias rodadas!

```python
# Partida 1
gols_casa1 = 2
gols_visitante1 = 1
if gols_casa1 > gols_visitante1:
    pontos1 = 3

# Partida 2
gols_casa2 = 0
gols_visitante2 = 0
if gols_casa2 == gols_visitante2:
    pontos2 = 1

# Partida 3...
# Partida 4...
# ... 28 partidas??? 😫
```

> "Não vou copiar esse código 28 vezes! Tem que ter um jeito de fazer o computador REPETIR isso sozinho..."

Pedro descobriu as **estruturas de repetição**: for e while!

---

## 🔄 FOR - Repetir um Número Específico de Vezes

O `for` é perfeito quando você sabe **quantas vezes** quer repetir:

```python
# Repetir 5 vezes
for i in range(5):
    print(f"Repetição {i}")
```

**Saída:**
```
Repetição 0
Repetição 1
Repetição 2
Repetição 3
Repetição 4
```

> ⚠️ **Python conta do ZERO!** `range(5)` vai de 0 a 4.

### Pedro registra 3 partidas:

```python
print("⚽ REGISTRO DE PARTIDAS")
print("=" * 40)

total_gols = 0

for partida in range(1, 4):  # 1, 2, 3
    print(f"\n📋 Partida {partida}")
    gols_casa = int(input("Gols da casa: "))
    gols_visitante = int(input("Gols do visitante: "))

    total_gols += gols_casa + gols_visitante

    if gols_casa > gols_visitante:
        print("🏠 Casa venceu!")
    elif gols_visitante > gols_casa:
        print("✈️ Visitante venceu!")
    else:
        print("🤝 Empate!")

print(f"\n📊 Total de gols no dia: {total_gols}")
```

---

## 📏 Variações do range()

```python
# range(fim) - de 0 até fim-1
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# range(início, fim) - de início até fim-1
for i in range(1, 6):
    print(i)  # 1, 2, 3, 4, 5

# range(início, fim, passo) - pulando números
for i in range(0, 10, 2):
    print(i)  # 0, 2, 4, 6, 8

# Contagem regressiva
for i in range(5, 0, -1):
    print(i)  # 5, 4, 3, 2, 1
```

### Pedro mostra rodadas:

```python
print("🏆 RODADAS DO CAMPEONATO")

for rodada in range(1, 8):  # 7 rodadas
    print(f"⚽ Rodada {rodada}")
```

---

## ♾️ WHILE - Repetir Enquanto uma Condição For Verdadeira

O `while` é perfeito quando **não sabe** quantas vezes vai repetir:

```python
partidas_registradas = 0

while partidas_registradas < 3:
    print(f"Registrando partida {partidas_registradas + 1}...")
    partidas_registradas += 1  # IMPORTANTE! Senão fica infinito!

print("Registro completo!")
```

### Pedro cria menu interativo:

```python
opcao = ""

while opcao != "0":
    print("\n" + "=" * 40)
    print("⚽ SISTEMA DO CAMPEONATO")
    print("=" * 40)
    print("1 - Registrar partida")
    print("2 - Ver tabela")
    print("3 - Ver artilheiros")
    print("0 - Sair")

    opcao = input("\nEscolha: ")

    if opcao == "1":
        print("📝 Registrando partida...")
    elif opcao == "2":
        print("📊 Mostrando tabela...")
    elif opcao == "3":
        print("⚽ Mostrando artilheiros...")
    elif opcao == "0":
        print("👋 Até logo!")
    else:
        print("❌ Opção inválida!")
```

---

## 🛑 Controle de Loops

### BREAK - Para o loop imediatamente

```python
# Procurando um time específico
times = ["Flamengo", "Palmeiras", "São Pedro", "Santos", "Corinthians"]

for time in times:
    print(f"Verificando {time}...")
    if time == "São Pedro":
        print("✅ Encontrei o São Pedro!")
        break  # Para aqui, não precisa ver o resto

print("Busca finalizada!")
```

### CONTINUE - Pula para próxima iteração

```python
# Mostrar apenas times com mais de 10 pontos
pontos_times = [15, 8, 20, 5, 12, 3]

print("Times bem classificados (> 10 pontos):")
for pontos in pontos_times:
    if pontos <= 10:
        continue  # Pula times com 10 ou menos
    print(f"  Time com {pontos} pontos")
```

---

## 💻 Pedro Cria o Simulador de Rodada

```python
# ======================================
# SIMULADOR DE RODADA
# ======================================
import random

print("=" * 50)
print("⚽ SIMULADOR DE RODADA")
print("=" * 50)

times = ["Estrela Negra", "Trovão FC", "Leões", "Águias"]
partidas_por_rodada = len(times) // 2  # 2 partidas

total_gols = 0
vitorias = 0
empates = 0

for partida in range(partidas_por_rodada):
    time_casa = times[partida * 2]
    time_visitante = times[partida * 2 + 1]

    # Simula gols aleatórios
    gols_casa = random.randint(0, 4)
    gols_visitante = random.randint(0, 4)

    print(f"\n📋 Partida {partida + 1}")
    print(f"   {time_casa} {gols_casa} x {gols_visitante} {time_visitante}")

    total_gols += gols_casa + gols_visitante

    if gols_casa > gols_visitante:
        print(f"   🏆 {time_casa} venceu!")
        vitorias += 1
    elif gols_visitante > gols_casa:
        print(f"   🏆 {time_visitante} venceu!")
        vitorias += 1
    else:
        print("   🤝 Empate!")
        empates += 1

print("\n" + "=" * 50)
print("📊 RESUMO DA RODADA")
print("=" * 50)
print(f"Total de gols: {total_gols}")
print(f"Jogos decididos: {vitorias}")
print(f"Empates: {empates}")
print(f"Média de gols por jogo: {total_gols / partidas_por_rodada:.1f}")
```

---

## 🔃 Loops Aninhados

Pedro percebeu que às vezes precisa de loop dentro de loop:

```python
# Simular todas as rodadas
rodadas = 3
partidas_por_rodada = 2

print("🏆 SIMULAÇÃO DO CAMPEONATO")

for rodada in range(1, rodadas + 1):
    print(f"\n{'='*40}")
    print(f"📅 RODADA {rodada}")
    print("=" * 40)

    for partida in range(1, partidas_por_rodada + 1):
        print(f"  ⚽ Partida {partida} da rodada {rodada}")

print("\n🏁 Campeonato finalizado!")
```

**Saída:**
```
========================================
📅 RODADA 1
========================================
  ⚽ Partida 1 da rodada 1
  ⚽ Partida 2 da rodada 1

========================================
📅 RODADA 2
========================================
  ⚽ Partida 1 da rodada 2
  ⚽ Partida 2 da rodada 2

...
```

---

## 📊 Pedro Cria Tabela de Pontuação

```python
# ======================================
# CALCULADORA DE PONTUAÇÃO
# ======================================

print("=" * 50)
print("⚽ CALCULADORA DE PONTOS")
print("=" * 50)

time = input("Nome do time: ")
total_jogos = int(input("Quantos jogos disputou? "))

vitorias = 0
empates = 0
derrotas = 0

for jogo in range(1, total_jogos + 1):
    print(f"\n📋 Jogo {jogo}/{total_jogos}")
    resultado = input("Resultado (V/E/D): ").upper()

    while resultado not in ["V", "E", "D"]:
        print("❌ Digite V (vitória), E (empate) ou D (derrota)")
        resultado = input("Resultado (V/E/D): ").upper()

    if resultado == "V":
        vitorias += 1
        print("✅ Vitória registrada!")
    elif resultado == "E":
        empates += 1
        print("🤝 Empate registrado!")
    else:
        derrotas += 1
        print("❌ Derrota registrada!")

# Cálculo final
pontos = vitorias * 3 + empates * 1
max_pontos = total_jogos * 3
aproveitamento = (pontos / max_pontos) * 100 if max_pontos > 0 else 0

print("\n" + "=" * 50)
print(f"📊 ESTATÍSTICAS - {time}")
print("=" * 50)
print(f"Jogos: {total_jogos}")
print(f"Vitórias: {vitorias}")
print(f"Empates: {empates}")
print(f"Derrotas: {derrotas}")
print(f"Pontos: {pontos}")
print(f"Aproveitamento: {aproveitamento:.1f}%")
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
for i in range(5):
    print(i)
```

**JavaScript:**
```javascript
for (let i = 0; i < 5; i++) {
    console.log(i);
}
```

**Java:**
```java
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
```

**Go:**
```go
for i := 0; i < 5; i++ {
    fmt.Println(i)
}
```

> Python é mais limpo! Não precisa de chaves nem declarar tipo. 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `for` | Repete número específico de vezes |
| `while` | Repete enquanto condição for verdadeira |
| `range()` | Gera sequência de números |
| `break` | Para o loop imediatamente |
| `continue` | Pula para próxima iteração |

### 🎯 Quando usar cada um:

| Use FOR quando... | Use WHILE quando... |
|-------------------|---------------------|
| Sabe quantas vezes vai repetir | Não sabe quantas vezes |
| Percorrer uma sequência | Condição de parada variável |
| Contagem (1 até N) | Menu interativo |
| Processar lista | Validar entrada do usuário |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer de incrementar no while
contador = 0
while contador < 5:
    print(contador)
    # FALTOU: contador += 1
    # Resultado: LOOP INFINITO! ❌

# 2. Range não inclui o último
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4 (NÃO inclui 5!)

# 3. Esquecer indentação
for i in range(5):
print(i)  # ❌ ERRO! Falta indentação

# 4. Modificar variável do for
for i in range(10):
    i = 0  # ❌ Não funciona! Python controla o i
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie um **sistema completo de registro de rodada** que:

1. Pergunte quantas partidas tem na rodada
2. Para CADA partida:
   - Peça os dois times
   - Peça os gols de cada um
   - Determine o vencedor e os pontos
3. No final, mostre:
   - Total de gols na rodada
   - Quantas vitórias e quantos empates
   - Qual foi a maior goleada

**Bônus:** Use um menu que permita registrar múltiplas rodadas!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Estruturas de Repetição - Curso em Vídeo](https://www.youtube.com/watch?v=cL4YDtFnCt4) - Gustavo Guanabara
- 📺 [For e While em Python](https://www.youtube.com/watch?v=cL4YDtFnCt4) - Hashtag Programação
- 📺 [Break e Continue](https://www.youtube.com/watch?v=KDqqfn7iXMk) - Programação Dinâmica

**Documentação:**
- 📖 [Controle de Fluxo Python](https://docs.python.org/pt-br/3/tutorial/controlflow.html)

---

## ✅ Checklist do Módulo

- [ ] Sei usar for com range()
- [ ] Sei usar while com condição
- [ ] Entendo a diferença entre for e while
- [ ] Sei usar break e continue
- [ ] Consigo evitar loops infinitos
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro agora conseguia processar várias partidas! Mas percebeu um problema:

```python
time1 = "Flamengo"
time2 = "Palmeiras"
time3 = "São Pedro"
time4 = "Santos"
time5 = "Corinthians"
time6 = "Grêmio"
time7 = "Internacional"
time8 = "Atlético-MG"

# E se eu quiser ver TODOS os times de uma vez?
# E se quiser ordenar por pontos?
# Criar 8 variáveis é muito trabalho!
```

> "Preciso de um jeito de guardar VÁRIOS valores em UMA ÚNICA variável..."

No próximo módulo, Pedro vai descobrir as **LISTAS**!

**[Módulo 06 - Organizando com Listas →](../06-listas-e-tuplas/README.md)**

---

*"Loops são mágicos: você escreve uma vez, executa mil!"* ✨
