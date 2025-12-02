# 🚦 Módulo 04: Tomando Decisões

## 📖 O Problema do Pedro

Pedro já conseguia calcular, mas tinha um problema:

```python
gols_casa = 3
gols_visitante = 1

casa_venceu = gols_casa > gols_visitante  # True

# E agora? Como eu faço o programa DAR 3 pontos para quem venceu?
# Como faço ele fazer ALGO DIFERENTE dependendo do resultado?
```

> "Preciso que o programa tome DECISÕES! Se casa venceu, dar 3 pontos. Se empatou, dar 1. Se perdeu, dar 0..."

Pedro descobriu as **estruturas condicionais**: if, elif, else!

---

## 🔀 IF (Se)

A estrutura `if` executa código **somente SE** a condição for verdadeira:

```python
gols_casa = 3
gols_visitante = 1

if gols_casa > gols_visitante:
    print("🏠 Time da casa VENCEU!")
    print("➕ Casa ganha 3 pontos")
```

**⚠️ ATENÇÃO À INDENTAÇÃO!**

```python
if gols_casa > gols_visitante:
    print("Isso está DENTRO do if")    # ← 4 espaços
    print("Isso também está dentro")   # ← 4 espaços
print("Isso está FORA do if")          # ← sem espaços
```

Python usa **espaços** (indentação) para saber o que está dentro do `if`!

---

## 🔄 IF-ELSE (Se-Senão)

Quando quer fazer algo diferente se a condição for falsa:

```python
gols_casa = 1
gols_visitante = 3

if gols_casa > gols_visitante:
    print("🏠 Casa venceu!")
else:
    print("A casa NÃO venceu")  # Pode ser empate ou derrota
```

---

## 🎯 IF-ELIF-ELSE (Múltiplas Condições)

Pedro precisava de três opções: vitória, empate ou derrota.

**elif** = "else if" = "senão se"

```python
gols_casa = 2
gols_visitante = 2

if gols_casa > gols_visitante:
    print("🏠 Casa VENCEU!")
    pontos_casa = 3
    pontos_visitante = 0
elif gols_casa < gols_visitante:
    print("✈️ Visitante VENCEU!")
    pontos_casa = 0
    pontos_visitante = 3
else:
    print("🤝 EMPATE!")
    pontos_casa = 1
    pontos_visitante = 1

print(f"Pontos: Casa {pontos_casa} | Visitante {pontos_visitante}")
```

**Saída:**
```
🤝 EMPATE!
Pontos: Casa 1 | Visitante 1
```

---

## 💻 Pedro Cria o Registrador de Partidas

```python
# ======================================
# SISTEMA DE REGISTRO DE PARTIDA
# ======================================

print("=" * 45)
print("⚽ REGISTRAR RESULTADO DE PARTIDA")
print("=" * 45)

# Entrada de dados
time_casa = input("Time da casa: ")
time_visitante = input("Time visitante: ")
gols_casa = int(input(f"Gols do {time_casa}: "))
gols_visitante = int(input(f"Gols do {time_visitante}: "))

# Exibe o placar
print("\n" + "=" * 45)
print(f"⚽ {time_casa} {gols_casa} x {gols_visitante} {time_visitante}")
print("=" * 45)

# Determina o resultado
if gols_casa > gols_visitante:
    vencedor = time_casa
    pontos_casa = 3
    pontos_visitante = 0
    resultado = "VITÓRIA DA CASA"
elif gols_visitante > gols_casa:
    vencedor = time_visitante
    pontos_casa = 0
    pontos_visitante = 3
    resultado = "VITÓRIA DO VISITANTE"
else:
    vencedor = "Ninguém"
    pontos_casa = 1
    pontos_visitante = 1
    resultado = "EMPATE"

# Exibe resultado
print(f"\n🏆 Resultado: {resultado}")
if vencedor != "Ninguém":
    print(f"🥇 Vencedor: {vencedor}")

print(f"\n📊 Pontos conquistados:")
print(f"   {time_casa}: +{pontos_casa}")
print(f"   {time_visitante}: +{pontos_visitante}")
```

**Exemplo de execução:**
```
=============================================
⚽ REGISTRAR RESULTADO DE PARTIDA
=============================================
Time da casa: Flamengo
Time visitante: Palmeiras
Gols do Flamengo: 2
Gols do Palmeiras: 1

=============================================
⚽ Flamengo 2 x 1 Palmeiras
=============================================

🏆 Resultado: VITÓRIA DA CASA
🥇 Vencedor: Flamengo

📊 Pontos conquistados:
   Flamengo: +3
   Palmeiras: +0
```

---

## 🔗 Condições Compostas

Pedro precisou verificar múltiplas condições juntas:

```python
pontos = 20
saldo_gols = 8
jogos = 10

# Usando AND - todas precisam ser verdadeiras
if pontos >= 18 and saldo_gols > 0:
    print("✅ Time está bem na tabela!")

# Usando OR - pelo menos uma precisa ser verdadeira
posicao = 5
if posicao == 1 or posicao == 2:
    print("🏆 Vai pra Libertadores!")
elif posicao == 3 or posicao == 4:
    print("🏅 Vai pra Sul-Americana!")
else:
    print("😐 Não classificou...")

# Usando NOT - inverte a condição
rebaixado = False
if not rebaixado:
    print("😅 Pelo menos não caiu!")
```

---

## 🎭 Condições Aninhadas (if dentro de if)

Às vezes Pedro precisava de verificações dentro de verificações:

```python
pontos = 25
jogos = 10
posicao = 1

if posicao <= 4:
    print("🏆 Time classificado!")

    if posicao == 1:
        print("🥇 É O CAMPEÃO!")
    elif posicao == 2:
        print("🥈 Vice-campeão!")
    else:
        print(f"🏅 Ficou em {posicao}º lugar")
else:
    if posicao > 16:
        print("😢 Time rebaixado...")
    else:
        print("😐 Ficou no meio da tabela")
```

---

## 📊 Pedro Cria o Classificador

```python
# ======================================
# SISTEMA DE CLASSIFICAÇÃO
# ======================================

print("=" * 50)
print("🏆 VERIFICADOR DE CLASSIFICAÇÃO")
print("=" * 50)

time = input("Nome do time: ")
pontos = int(input("Pontos: "))
posicao = int(input("Posição na tabela: "))
jogos = int(input("Jogos disputados: "))

print("\n" + "-" * 50)
print(f"⚽ {time}")
print(f"📊 {pontos} pontos | {posicao}º lugar | {jogos} jogos")
print("-" * 50)

# Cálculo de aproveitamento
max_pontos = jogos * 3
if max_pontos > 0:
    aproveitamento = (pontos / max_pontos) * 100
else:
    aproveitamento = 0

# Classificação baseada na posição
print("\n📋 STATUS:")

if posicao <= 4:
    print("   ✅ CLASSIFICADO PARA LIBERTADORES!")
    if posicao == 1:
        print("   🥇 É O LÍDER DO CAMPEONATO!")
    elif posicao == 2:
        print("   🥈 Vice-líder!")
elif posicao <= 6:
    print("   🏅 Classificado para Sul-Americana")
elif posicao <= 16:
    print("   😐 Meio da tabela")
else:
    print("   ⚠️ ZONA DE REBAIXAMENTO!")

# Avaliação do aproveitamento
print(f"\n📈 Aproveitamento: {aproveitamento:.1f}%")

if aproveitamento >= 70:
    print("   🌟 Excelente campanha!")
elif aproveitamento >= 50:
    print("   👍 Campanha razoável")
elif aproveitamento >= 30:
    print("   ⚠️ Campanha fraca")
else:
    print("   😱 Campanha muito ruim!")
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
if pontos > 10:
    print("Muitos pontos!")
elif pontos > 5:
    print("Poucos pontos")
else:
    print("Muito poucos!")
```

**JavaScript:**
```javascript
if (pontos > 10) {
    console.log("Muitos pontos!");
} else if (pontos > 5) {
    console.log("Poucos pontos");
} else {
    console.log("Muito poucos!");
}
```

**Java:**
```java
if (pontos > 10) {
    System.out.println("Muitos pontos!");
} else if (pontos > 5) {
    System.out.println("Poucos pontos");
} else {
    System.out.println("Muito poucos!");
}
```

> Note: Python não usa chaves `{}`, usa **indentação**. Mais limpo! 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `if` | SE (condição verdadeira) |
| `elif` | SENÃO SE (outra condição) |
| `else` | SENÃO (nenhuma anterior foi verdadeira) |
| `:` | Dois pontos - obrigatório após if/elif/else |
| **Indentação** | 4 espaços para código dentro do if |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer os dois pontos
if pontos > 10     # ❌ ERRO! Falta :
if pontos > 10:    # ✅

# 2. Esquecer a indentação
if pontos > 10:
print("Muito")     # ❌ ERRO! Falta indentação

if pontos > 10:
    print("Muito") # ✅

# 3. Usar = ao invés de ==
if pontos = 10:    # ❌ ERRO! = é atribuição
if pontos == 10:   # ✅ == é comparação

# 4. Escrever "else if" ao invés de "elif"
else if pontos > 5:  # ❌ ERRO!
elif pontos > 5:     # ✅ Python usa elif

# 5. Indentação inconsistente
if True:
    print("a")
  print("b")       # ❌ ERRO! Indentação diferente
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie um **sistema completo de registro de partida** que:

1. Peça os dois times e os gols de cada um
2. Determine o vencedor (ou empate)
3. Calcule os pontos de cada time
4. Se for goleada (diferença ≥ 3 gols), mostre "🔥 GOLEADA!"
5. Mostre estatísticas:
   - Total de gols na partida
   - Se foi um jogo "movimentado" (≥ 4 gols totais)

**Exemplo de saída:**
```
⚽ Santos 5 x 1 São Pedro
🔥 GOLEADA!
🏆 Vencedor: Santos (+3 pontos)
📊 Total de gols: 6
🎯 Jogo movimentado!
```

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Estruturas Condicionais - Curso em Vídeo](https://www.youtube.com/watch?v=K10u3XIf1-Q) - Gustavo Guanabara
- 📺 [If, Elif, Else em Python](https://www.youtube.com/watch?v=f8S0Hf3JFDc) - Hashtag Programação
- 📺 [Condições Aninhadas](https://www.youtube.com/watch?v=n8G48NX8AJI) - Programação Dinâmica

**Documentação:**
- 📖 [Controle de Fluxo Python](https://docs.python.org/pt-br/3/tutorial/controlflow.html)

---

## ✅ Checklist do Módulo

- [ ] Sei usar if, elif e else
- [ ] Entendo a importância da indentação
- [ ] Sei combinar condições com and/or/not
- [ ] Consigo criar condições aninhadas
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro conseguiu fazer o programa decidir quem ganhou! Mas percebeu outro problema:

```python
# Partida 1
if gols_casa1 > gols_visitante1:
    pontos1 = 3
# Partida 2
if gols_casa2 > gols_visitante2:
    pontos2 = 3
# Partida 3
if gols_casa3 > gols_visitante3:
    pontos3 = 3
# ... e se forem 100 partidas???
```

> "Mano, não vou ficar copiando esse código 100 vezes! Tem que ter um jeito de REPETIR isso automaticamente..."

No próximo módulo, Pedro vai aprender as **estruturas de repetição** (for e while)!

**[Módulo 05 - Repetindo Tarefas →](../05-estruturas-de-repeticao/README.md)**

---

*"IF é poder! Com ele você faz seu programa pensar e tomar decisões!"* 🧠
