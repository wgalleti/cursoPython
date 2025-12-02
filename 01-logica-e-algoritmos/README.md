# 🧠 Módulo 01: Pensando Como Programador

## 📖 O Problema do Paulo

Paulo estava empolgado! Já sabia fazer o Python mostrar coisas na tela. Mas quando sentou pra criar o sistema do campeonato, travou.

> "Tá... e agora? Por onde eu começo? São 8 times, várias partidas, pontos... como eu organizo isso tudo?"

Ele percebeu que antes de programar, precisava **PENSAR** em como o sistema funcionaria. Precisava de um **plano**.

Foi aí que Paulo descobriu algo importante: **programar é 80% pensar e 20% escrever código**.

---

## 🤔 O que é um Algoritmo?

Um **algoritmo** é simplesmente uma **sequência de passos** para resolver um problema.

Paulo percebeu que já usava algoritmos no dia a dia sem saber:

### Algoritmo: Fazer um miojo 🍜

```
1. Pegar o miojo no armário
2. Pegar uma panela
3. Encher a panela com água
4. Colocar no fogão
5. Ligar o fogo
6. Esperar a água ferver
7. Colocar o miojo na água
8. Esperar 3 minutos
9. Desligar o fogo
10. Colocar o tempero
11. Servir (e queimar a língua porque nunca espera esfriar 🔥)
```

Pronto! Isso é um algoritmo. Passos claros, em ordem, para alcançar um objetivo.

### Algoritmo do Paulo: Determinar o vencedor de uma partida

Paulo pensou: "Como eu descubro quem ganhou um jogo?"

```
INÍCIO
1. Pegar quantos gols o time da casa fez
2. Pegar quantos gols o visitante fez
3. SE casa fez mais gols:
   → Casa venceu! (+3 pontos para casa)
4. SENÃO SE visitante fez mais gols:
   → Visitante venceu! (+3 pontos para visitante)
5. SENÃO:
   → Empate! (+1 ponto para cada)
FIM
```

Isso é **pensamento computacional**: quebrar um problema em passos lógicos.

---

## 🎯 Estrutura de um Algoritmo

Todo algoritmo tem 3 partes básicas:

```
┌──────────────────────────────────────┐
│            ENTRADA                   │
│    (dados que você recebe)           │
├──────────────────────────────────────┤
│          PROCESSAMENTO               │
│     (o que faz com os dados)         │
├──────────────────────────────────────┤
│             SAÍDA                    │
│      (resultado final)               │
└──────────────────────────────────────┘
```

**Exemplo no campeonato do Paulo:**

| Parte | Exemplo |
|-------|---------|
| **ENTRADA** | Gols do time A: 3, Gols do time B: 1 |
| **PROCESSAMENTO** | Comparar gols, calcular pontos |
| **SAÍDA** | Time A venceu! +3 pontos |

---

## 🔢 Lógica Booleana - Verdadeiro ou Falso

Paulo descobriu que computadores são bem simples: eles só entendem **VERDADEIRO** ou **FALSO**.

### Exemplos de afirmações:

| Afirmação | V ou F? |
|-----------|---------|
| "O céu é azul" | Verdadeiro ✅ |
| "2 + 2 = 5" | Falso ❌ |
| "Futebol tem 11 jogadores por time" | Verdadeiro ✅ |
| "Um jogo de futebol tem 100 minutos" | Falso ❌ |

### Operadores Lógicos

Paulo aprendeu que pode combinar afirmações:

**E (AND)** - As duas precisam ser verdadeiras:
```
"Fez sol" E "Tenho chuteira" = Posso jogar bola
(precisa das duas coisas!)
```

**OU (OR)** - Pelo menos uma precisa ser verdadeira:
```
"Tenho dinheiro" OU "Tenho PIX" = Posso pagar o lanche
(qualquer uma serve!)
```

**NÃO (NOT)** - Inverte o valor:
```
NÃO "Está chovendo" = Está fazendo sol
```

---

## 📋 Tabela Verdade

Paulo adorou isso! É tipo uma "cola" de lógica:

### Tabela do E (AND):

| A | B | A E B |
|---|---|-------|
| ✅ | ✅ | **✅** |
| ✅ | ❌ | ❌ |
| ❌ | ✅ | ❌ |
| ❌ | ❌ | ❌ |

> **Resumo:** Só é verdade se AS DUAS forem verdadeiras

### Tabela do OU (OR):

| A | B | A OU B |
|---|---|--------|
| ✅ | ✅ | **✅** |
| ✅ | ❌ | **✅** |
| ❌ | ✅ | **✅** |
| ❌ | ❌ | ❌ |

> **Resumo:** Só é falso se AS DUAS forem falsas

### Exemplo prático do Paulo:

```
Time pode ser campeão SE:
  - "Tem mais pontos" E "Jogou todas as partidas"
  (precisa das duas!)

Time vai pra final SE:
  - "Ficou em primeiro" OU "Ficou em segundo"
  (qualquer uma das duas serve!)
```

---

## 📊 Fluxogramas - Desenhando a Lógica

Paulo descobriu que podia DESENHAR seu algoritmo. Isso se chama **fluxograma**.

### Símbolos básicos:

```
(  ) = Início/Fim (oval)
[  ] = Processo/Ação (retângulo)
< >  = Decisão/Pergunta (losango)
 →   = Seta de fluxo
```

### Fluxograma do Paulo: Quem venceu a partida?

```
       ╭─────────────╮
       │   INÍCIO    │
       ╰──────┬──────╯
              │
              ▼
      ┌───────────────┐
      │ Ler gols casa │
      └───────┬───────┘
              │
              ▼
      ┌─────────────────┐
      │ Ler gols visit. │
      └───────┬─────────┘
              │
              ▼
         ╱‾‾‾‾‾‾‾‾‾‾╲
        ╱ casa >      ╲
       ╱  visitante?   ╲
       ╲              ╱
        ╲____________╱
         │SIM    │NÃO
         ▼       ▼
    ┌────────┐  ╱‾‾‾‾‾‾‾‾‾‾╲
    │ CASA   │ ╱ visitante > ╲
    │ VENCEU │╱    casa?      ╲
    └────────┘╲              ╱
              │╲____________╱
              │  │SIM    │NÃO
              │  ▼       ▼
              │┌────────┐┌────────┐
              ││VISIT.  ││EMPATE! │
              ││VENCEU  ││        │
              │└────────┘└────────┘
              │    │         │
              └────┴────┬────┘
                        │
                        ▼
               ╭─────────────╮
               │     FIM     │
               ╰─────────────╯
```

Paulo pensou: "Se eu desenho antes, fica muito mais fácil programar depois!"

---

## 💻 Testando a Lógica no Python

Paulo quis ver isso funcionando:

### Comparações (retornam True ou False):

```python
# Python entende matemática!
print(5 > 3)      # True (5 é maior que 3)
print(2 == 2)     # True (2 é igual a 2)
print(10 < 5)     # False (10 não é menor que 5)
print(7 != 7)     # False (7 é diferente de 7? Não!)

# Pensando no campeonato
gols_casa = 3
gols_visitante = 1

print("Casa venceu?", gols_casa > gols_visitante)  # True
print("Empate?", gols_casa == gols_visitante)      # False
```

### Operadores lógicos em Python:

```python
# AND - E (precisa das duas)
chovendo = True
tem_guarda_chuva = False
pode_sair_seco = chovendo and tem_guarda_chuva
print("Posso sair seco?", pode_sair_seco)  # False

# OR - OU (precisa de pelo menos uma)
tem_dinheiro = False
tem_pix = True
pode_pagar = tem_dinheiro or tem_pix
print("Posso pagar?", pode_pagar)  # True

# NOT - NÃO (inverte)
jogo_cancelado = False
vai_ter_jogo = not jogo_cancelado
print("Vai ter jogo?", vai_ter_jogo)  # True
```

### Exemplo completo do campeonato:

```python
# Dados da partida
time_casa = "Estrela Negra"
time_visitante = "Trovão FC"
gols_casa = 2
gols_visitante = 2

# Descobrindo o resultado
casa_venceu = gols_casa > gols_visitante
visitante_venceu = gols_visitante > gols_casa
empate = gols_casa == gols_visitante

# Mostrando
print(f"⚽ {time_casa} {gols_casa} x {gols_visitante} {time_visitante}")
print(f"Casa venceu? {casa_venceu}")
print(f"Visitante venceu? {visitante_venceu}")
print(f"Empate? {empate}")
```

**Saída:**
```
⚽ Estrela Negra 2 x 2 Trovão FC
Casa venceu? False
Visitante venceu? False
Empate? True
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
venceu = gols_casa > gols_visitante
```

**JavaScript:**
```javascript
let venceu = golsCasa > golsVisitante;
```

**Java:**
```java
boolean venceu = golsCasa > golsVisitante;
```

**Go:**
```go
venceu := golsCasa > golsVisitante
```

Percebeu? A lógica é a MESMA em todas as linguagens! Muda só a forma de escrever. 🤯

---

## 📝 Planejando o Sistema do Paulo

Antes de codar mais, Paulo fez um planejamento:

### O que o sistema precisa fazer:

| Funcionalidade | Entrada | Processamento | Saída |
|----------------|---------|---------------|-------|
| Registrar partida | Times e gols | Comparar gols | Quem venceu |
| Calcular pontos | Resultado | V=3, E=1, D=0 | Pontos do time |
| Mostrar tabela | Todos os times | Ordenar por pontos | Classificação |

### Regras de pontuação:
- **Vitória** = 3 pontos
- **Empate** = 1 ponto
- **Derrota** = 0 pontos

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| **Algoritmo** | Sequência de passos para resolver um problema |
| **Lógica Booleana** | Raciocínio baseado em Verdadeiro/Falso |
| **Fluxograma** | Desenho do algoritmo |
| **True/False** | Verdadeiro/Falso em Python |
| **and, or, not** | Operadores lógicos |
| **==, !=, >, <** | Operadores de comparação |

### 🎯 Regras de ouro:

1. **Pense antes de codar** - Desenhe, escreva, planeje
2. **Quebre em partes** - Problema grande vira vários pequenos
3. **Teste sempre** - Rode o código e veja se funciona
4. **Não tenha medo de errar** - Erro é aprendizado!

### ⚠️ Erros comuns:

```python
# 1. Confundir = com ==
x = 5       # Atribuição: x RECEBE 5
x == 5      # Comparação: x É IGUAL a 5?

# 2. Esquecer que Python diferencia maiúsculas
True   # ✅ Funciona
true   # ❌ ERRO!
FALSE  # ❌ ERRO!
False  # ✅ Funciona
```

---

## 🏆 Desafio do Módulo

Paulo quer que você pense no seguinte:

**Um jogo terminou Flamengo 3 x 1 Vasco.**

Crie um algoritmo (em português) que:
1. Receba os gols de cada time
2. Descubra quem venceu (ou se empatou)
3. Diga quantos pontos cada time ganhou

Depois, tente fazer em Python!

**Exemplo de saída:**
```
⚽ Flamengo 3 x 1 Vasco
🏆 Flamengo venceu!
📊 Flamengo: +3 pontos | Vasco: 0 pontos
```

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Lógica de Programação - Curso em Vídeo](https://www.youtube.com/watch?v=8mei6uVttho) - Gustavo Guanabara
- 📺 [O que é Algoritmo?](https://www.youtube.com/watch?v=iEVLDKOLgQk) - Programação Dinâmica
- 📺 [Tabela Verdade Explicada](https://www.youtube.com/watch?v=2aA1PbPEKDo) - Matemática Rio
- 📺 [Operadores Lógicos Python](https://www.youtube.com/watch?v=Ig4QZNpVZYs) - Hashtag Programação

**Documentação:**
- 📖 [Operadores em Python](https://docs.python.org/pt-br/3/library/stdtypes.html#comparisons)

---

## ✅ Checklist do Módulo

- [ ] Entendi o que é um algoritmo
- [ ] Sei a diferença entre AND, OR e NOT
- [ ] Consigo ler uma tabela verdade
- [ ] Entendo a estrutura Entrada → Processamento → Saída
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Paulo já sabe pensar logicamente e planejar. Mas percebeu algo no código:

```python
gols_flamengo = 3
gols_vasco = 1
gols_fluminense = 2
gols_botafogo = 0
# ... isso vai ficar ENORME!
```

> "Caramba, se eu tiver 8 times, vou ter que criar variáveis pra cada um? E se tiver 20 times? Preciso entender melhor como guardar essas informações..."

No próximo módulo, Paulo vai aprender sobre **variáveis e tipos de dados**!

**[Módulo 02 - Guardando Informações →](../02-variaveis-e-tipos/README.md)**

---

*"Programar não é sobre escrever código, é sobre resolver problemas."*
