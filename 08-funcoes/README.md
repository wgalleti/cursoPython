# ⚡ Módulo 08: Organizando Código com Funções

## 📖 O Problema do Paulo

Paulo estava feliz com o sistema do campeonato. Mas olhou para o código e viu:

```python
# Calcular pontos do time 1
pontos1 = vitorias1 * 3 + empates1
saldo1 = gols_pro1 - gols_contra1
aproveitamento1 = (pontos1 / (jogos1 * 3)) * 100

# ... 50 linhas depois...

# Calcular pontos do time 2
pontos2 = vitorias2 * 3 + empates2
saldo2 = gols_pro2 - gols_contra2
aproveitamento2 = (pontos2 / (jogos2 * 3)) * 100

# ... mais 30 linhas depois...

# Calcular pontos do time 3
pontos3 = vitorias3 * 3 + empates3
saldo3 = gols_pro3 - gols_contra3
aproveitamento3 = (pontos3 / (jogos3 * 3)) * 100

# ... e mais 8 times!!! 😫
```

> "Estou copiando o MESMO código várias vezes! Se a regra mudar (tipo, vitória passar a valer 4 pontos), vou ter que mudar em 10 lugares diferentes. Preciso escrever isso UMA VEZ e usar em vários lugares..."

Paulo descobriu as **FUNÇÕES** - blocos de código reutilizáveis que você define uma vez e usa quantas vezes quiser!

---

## ⚡ O que é uma Função?

Uma **função** é como uma receita: você define os passos uma vez e pode usar quando quiser.

```
┌─────────────────────────────────────┐
│ FUNÇÃO: calcular_pontos             │
├─────────────────────────────────────┤
│ ENTRADA: vitorias, empates          │
│ PROCESSAMENTO: vitorias * 3 +       │
│                empates * 1          │
│ SAÍDA: total de pontos              │
└─────────────────────────────────────┘
```

### Em Python:

```python
# ANTES: Código repetido (ruim! 😫)
pontos1 = vitorias1 * 3 + empates1
pontos2 = vitorias2 * 3 + empates2
pontos3 = vitorias3 * 3 + empates3

# DEPOIS: Função (bom! 😊)
def calcular_pontos(vitorias, empates):
    return vitorias * 3 + empates

pontos1 = calcular_pontos(5, 2)  # 17
pontos2 = calcular_pontos(4, 3)  # 15
pontos3 = calcular_pontos(3, 4)  # 13
```

**Escreveu UMA vez, usou VÁRIAS vezes!**

---

## 📝 Criando Funções

### Sintaxe básica:

```python
def nome_da_funcao():
    # código aqui
    print("Olá!")

# Chamando a função
nome_da_funcao()
```

### Com parâmetros (entrada):

```python
def saudar(nome):
    print(f"Olá, {nome}!")

saudar("Paulo")   # Olá, Paulo!
saudar("Maria")   # Olá, Maria!
```

### Com retorno (saída):

```python
def calcular_pontos(vitorias, empates):
    pontos = vitorias * 3 + empates
    return pontos

# Usando o retorno
total = calcular_pontos(5, 2)
print(f"Total: {total} pontos")  # Total: 17 pontos
```

---

## 💻 Paulo Cria Funções do Campeonato

### Função para calcular pontos:

```python
def calcular_pontos(vitorias, empates):
    """Calcula o total de pontos de um time."""
    return vitorias * 3 + empates * 1

# Usando a função
pontos_estrela = calcular_pontos(6, 2)   # 20
pontos_trovao = calcular_pontos(5, 3)    # 18
pontos_leoes = calcular_pontos(4, 4)     # 16

print(f"Estrela Negra: {pontos_estrela} pontos")
print(f"Trovão FC: {pontos_trovao} pontos")
print(f"Leões: {pontos_leoes} pontos")
```

### Função para calcular saldo:

```python
def calcular_saldo(gols_pro, gols_contra):
    """Calcula o saldo de gols."""
    return gols_pro - gols_contra

saldo = calcular_saldo(22, 10)
print(f"Saldo: {saldo:+d}")  # Saldo: +12
```

### Função para calcular aproveitamento:

```python
def calcular_aproveitamento(pontos, jogos):
    """Calcula a porcentagem de aproveitamento."""
    if jogos == 0:
        return 0.0
    max_pontos = jogos * 3
    return (pontos / max_pontos) * 100

aprov = calcular_aproveitamento(20, 10)
print(f"Aproveitamento: {aprov:.1f}%")  # Aproveitamento: 66.7%
```

---

## 🔄 Parâmetros e Argumentos

### Parâmetros obrigatórios:

```python
def registrar_partida(time_casa, time_visitante, gols_casa, gols_visitante):
    print(f"⚽ {time_casa} {gols_casa} x {gols_visitante} {time_visitante}")

registrar_partida("Estrela Negra", "Trovão FC", 3, 1)
```

### Parâmetros opcionais (com valor padrão):

```python
def calcular_pontos(vitorias, empates, pontos_vitoria=3, pontos_empate=1):
    """Permite customizar os pontos por resultado."""
    return vitorias * pontos_vitoria + empates * pontos_empate

# Usando padrão (3 por vitória)
pontos = calcular_pontos(5, 2)  # 17

# Customizando (4 por vitória)
pontos_novo = calcular_pontos(5, 2, pontos_vitoria=4)  # 22
```

### Argumentos nomeados:

```python
def criar_time(nome, cidade, fundacao):
    return {
        "nome": nome,
        "cidade": cidade,
        "fundacao": fundacao
    }

# Ordem normal
time1 = criar_time("Estrela Negra", "São Paulo", 1985)

# Ordem diferente (usando nomes)
time2 = criar_time(fundacao=1990, nome="Trovão FC", cidade="Rio de Janeiro")
```

---

## ↩️ Return - Retornando Valores

### Sem return (não retorna nada):

```python
def mostrar_placar(time1, gols1, time2, gols2):
    print(f"⚽ {time1} {gols1} x {gols2} {time2}")
    # Não tem return - só mostra na tela

resultado = mostrar_placar("A", 3, "B", 1)
print(resultado)  # None
```

### Com return (retorna valor):

```python
def determinar_vencedor(time1, gols1, time2, gols2):
    if gols1 > gols2:
        return time1
    elif gols2 > gols1:
        return time2
    else:
        return "Empate"

vencedor = determinar_vencedor("Estrela Negra", 3, "Trovão FC", 1)
print(f"Vencedor: {vencedor}")  # Vencedor: Estrela Negra
```

### Retornando múltiplos valores:

```python
def processar_partida(gols_casa, gols_visitante):
    """Retorna pontos para casa e visitante."""
    if gols_casa > gols_visitante:
        return 3, 0  # Casa vence
    elif gols_visitante > gols_casa:
        return 0, 3  # Visitante vence
    else:
        return 1, 1  # Empate

# Desempacotando os valores
pts_casa, pts_visit = processar_partida(3, 1)
print(f"Casa: {pts_casa}, Visitante: {pts_visit}")
```

---

## 💻 Paulo Organiza Todo o Sistema

```python
# ======================================
# SISTEMA DE CAMPEONATO - COM FUNÇÕES!
# ======================================

# === FUNÇÕES DO SISTEMA ===

def calcular_pontos(vitorias, empates):
    """Calcula total de pontos."""
    return vitorias * 3 + empates

def calcular_saldo(gols_pro, gols_contra):
    """Calcula saldo de gols."""
    return gols_pro - gols_contra

def calcular_aproveitamento(pontos, jogos):
    """Calcula aproveitamento percentual."""
    if jogos == 0:
        return 0.0
    return (pontos / (jogos * 3)) * 100

def determinar_resultado(gols_casa, gols_visitante):
    """Determina vencedor e pontos."""
    if gols_casa > gols_visitante:
        return "casa", 3, 0
    elif gols_visitante > gols_casa:
        return "visitante", 0, 3
    else:
        return "empate", 1, 1

def criar_time(nome):
    """Cria um novo time com estatísticas zeradas."""
    return {
        "nome": nome,
        "pontos": 0,
        "vitorias": 0,
        "empates": 0,
        "derrotas": 0,
        "gols_pro": 0,
        "gols_contra": 0
    }

def atualizar_time(time, resultado, gols_pro, gols_contra):
    """Atualiza estatísticas do time após partida."""
    time["gols_pro"] += gols_pro
    time["gols_contra"] += gols_contra

    if resultado == "vitoria":
        time["pontos"] += 3
        time["vitorias"] += 1
    elif resultado == "empate":
        time["pontos"] += 1
        time["empates"] += 1
    else:
        time["derrotas"] += 1

    return time

def mostrar_classificacao(times):
    """Mostra a tabela de classificação."""
    # Ordena por pontos (decrescente)
    times_ordenados = sorted(times, key=lambda x: (x["pontos"], calcular_saldo(x["gols_pro"], x["gols_contra"])), reverse=True)

    print("\n" + "=" * 60)
    print("🏆 CLASSIFICAÇÃO")
    print("=" * 60)
    print(f"{'Pos':<5}{'Time':<15}{'P':<5}{'V':<4}{'E':<4}{'D':<4}{'GP':<5}{'GC':<5}{'SG':<5}{'%':<6}")
    print("-" * 60)

    for i, time in enumerate(times_ordenados, 1):
        saldo = calcular_saldo(time["gols_pro"], time["gols_contra"])
        jogos = time["vitorias"] + time["empates"] + time["derrotas"]
        aprov = calcular_aproveitamento(time["pontos"], jogos)

        print(f"{i}º    {time['nome']:<15}{time['pontos']:<5}{time['vitorias']:<4}{time['empates']:<4}{time['derrotas']:<4}{time['gols_pro']:<5}{time['gols_contra']:<5}{saldo:+d}    {aprov:.1f}%")

    print("=" * 60)
    return times_ordenados

def registrar_partida(time_casa, time_visitante, gols_casa, gols_visitante):
    """Registra uma partida e atualiza os times."""
    print(f"\n⚽ {time_casa['nome']} {gols_casa} x {gols_visitante} {time_visitante['nome']}")

    resultado, pts_casa, pts_visit = determinar_resultado(gols_casa, gols_visitante)

    if resultado == "casa":
        atualizar_time(time_casa, "vitoria", gols_casa, gols_visitante)
        atualizar_time(time_visitante, "derrota", gols_visitante, gols_casa)
        print(f"   🏆 {time_casa['nome']} venceu! (+3 pts)")
    elif resultado == "visitante":
        atualizar_time(time_casa, "derrota", gols_casa, gols_visitante)
        atualizar_time(time_visitante, "vitoria", gols_visitante, gols_casa)
        print(f"   🏆 {time_visitante['nome']} venceu! (+3 pts)")
    else:
        atualizar_time(time_casa, "empate", gols_casa, gols_visitante)
        atualizar_time(time_visitante, "empate", gols_visitante, gols_casa)
        print("   🤝 Empate! (+1 pt cada)")


# === PROGRAMA PRINCIPAL ===

print("=" * 60)
print("⚽ SISTEMA DE CAMPEONATO")
print("=" * 60)

# Criar times
times = [
    criar_time("Estrela Negra"),
    criar_time("Trovão FC"),
    criar_time("Leões"),
    criar_time("Águias")
]

# Registrar partidas
registrar_partida(times[0], times[1], 3, 1)  # Estrela 3x1 Trovão
registrar_partida(times[2], times[3], 2, 2)  # Leões 2x2 Águias
registrar_partida(times[0], times[2], 2, 0)  # Estrela 2x0 Leões
registrar_partida(times[1], times[3], 4, 1)  # Trovão 4x1 Águias

# Mostrar classificação
mostrar_classificacao(times)
```

---

## 📚 Escopo de Variáveis

Paulo aprendeu que variáveis dentro de funções são **locais**:

```python
pontos_total = 0  # Variável GLOBAL

def adicionar_pontos(pontos):
    pontos_total = pontos  # Isso cria uma variável LOCAL!
    print(f"Dentro: {pontos_total}")

adicionar_pontos(10)
print(f"Fora: {pontos_total}")  # Ainda é 0!
```

### Para modificar variável global:

```python
pontos_total = 0

def adicionar_pontos(pontos):
    global pontos_total  # Agora modifica a global
    pontos_total += pontos

adicionar_pontos(10)
print(f"Total: {pontos_total}")  # 10
```

> **Dica do Paulo:** Evite variáveis globais! Prefira passar valores como parâmetros e retornar resultados.

---

## 🧪 Funções que Chamam Outras Funções

Paulo descobriu que pode combinar funções:

```python
def calcular_pontos(vitorias, empates):
    return vitorias * 3 + empates

def calcular_aproveitamento(pontos, jogos):
    if jogos == 0:
        return 0.0
    return (pontos / (jogos * 3)) * 100

def analisar_campanha(vitorias, empates, derrotas):
    """Função que usa outras funções!"""
    jogos = vitorias + empates + derrotas
    pontos = calcular_pontos(vitorias, empates)  # Usa outra função!
    aproveitamento = calcular_aproveitamento(pontos, jogos)  # Usa outra!

    return {
        "jogos": jogos,
        "pontos": pontos,
        "aproveitamento": aproveitamento
    }

# Analisando campanha do time
campanha = analisar_campanha(6, 2, 2)
print(f"Pontos: {campanha['pontos']}")
print(f"Aproveitamento: {campanha['aproveitamento']:.1f}%")
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
def calcular_pontos(vitorias, empates):
    return vitorias * 3 + empates

resultado = calcular_pontos(5, 2)
```

**JavaScript:**
```javascript
function calcularPontos(vitorias, empates) {
    return vitorias * 3 + empates;
}

let resultado = calcularPontos(5, 2);
```

**Java:**
```java
public int calcularPontos(int vitorias, int empates) {
    return vitorias * 3 + empates;
}

int resultado = calcularPontos(5, 2);
```

**Go:**
```go
func calcularPontos(vitorias, empates int) int {
    return vitorias * 3 + empates
}

resultado := calcularPontos(5, 2)
```

> Python é mais simples: não precisa declarar tipos! 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `def` | Define uma função |
| `return` | Retorna um valor |
| `parâmetro` | Variável na definição |
| `argumento` | Valor passado na chamada |
| `escopo` | Onde a variável é visível |
| `local` | Variável dentro da função |
| `global` | Variável fora da função |

### 🎯 Boas Práticas:

1. **Uma função = uma tarefa**
2. **Nomes descritivos** (calcular_pontos, não cp)
3. **Docstrings** para documentar
4. **Máximo 20-30 linhas** por função
5. **Evite variáveis globais**
6. **Retorne valores** ao invés de modificar externos

### ⚠️ Erros Comuns:

```python
# 1. Esquecer parênteses ao chamar
def saudar():
    print("Olá!")

saudar    # ❌ Não faz nada!
saudar()  # ✅ Correto

# 2. Confundir print com return
def calcular(a, b):
    print(a + b)  # Mostra, mas não retorna!

resultado = calcular(2, 3)  # resultado é None!

def calcular(a, b):
    return a + b  # ✅ Correto

# 3. Modificar lista padrão
def adicionar(item, lista=[]):  # ❌ ERRO!
    lista.append(item)
    return lista

# Cada chamada usa a MESMA lista!
print(adicionar("a"))  # ['a']
print(adicionar("b"))  # ['a', 'b'] - Opa!

def adicionar(item, lista=None):  # ✅ Correto
    if lista is None:
        lista = []
    lista.append(item)
    return lista
```

---

## 🏆 Desafio do Módulo

Paulo quer que você refatore o sistema do campeonato usando funções para:

1. `criar_time(nome)` - Cria um dicionário de time
2. `calcular_estatisticas(time)` - Calcula pontos, saldo, aproveitamento
3. `registrar_partida(time1, time2, gols1, gols2)` - Registra e atualiza times
4. `ordenar_classificacao(times)` - Retorna lista ordenada
5. `mostrar_tabela(times)` - Exibe a classificação formatada
6. `encontrar_artilheiro(times)` - Retorna time com mais gols
7. `encontrar_melhor_defesa(times)` - Retorna time com menos gols sofridos

**Bônus:** Crie um menu interativo usando funções!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Funções em Python - Curso em Vídeo](https://www.youtube.com/watch?v=ezfr9d7wd_k) - Gustavo Guanabara
- 📺 [Parâmetros e Return](https://www.youtube.com/watch?v=jqQOb7P8dUo) - Curso em Vídeo
- 📺 [Escopo de Variáveis](https://www.youtube.com/watch?v=p-5syqIYklc) - Hashtag Programação
- 📺 [Funções Lambda](https://www.youtube.com/watch?v=NuagPgMOXZ0) - Programação Dinâmica

**Documentação:**
- 📖 [Funções Python](https://docs.python.org/pt-br/3/tutorial/controlflow.html#defining-functions)

---

## ✅ Checklist do Módulo

- [ ] Sei criar funções com def
- [ ] Sei usar parâmetros e return
- [ ] Entendo escopo local e global
- [ ] Sei usar parâmetros opcionais
- [ ] Sei combinar funções
- [ ] Consigo organizar código com funções
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Paulo estava muito feliz! O código ficou organizado com funções. Mas percebeu algo:

```python
# Time 1
time1 = criar_time("Estrela Negra")
time1["pontos"] = calcular_pontos(time1["vitorias"], time1["empates"])

# Time 2
time2 = criar_time("Trovão FC")
time2["pontos"] = calcular_pontos(time2["vitorias"], time2["empates"])

# O time é um dicionário... e as funções trabalham COM ele...
# Seria legal se o TIME SOUBESSE calcular seus próprios pontos!
# Tipo: time1.calcular_pontos() ao invés de calcular_pontos(time1)
```

> "E se eu pudesse criar um MOLDE de Time que já viesse com todas as funções embutidas? Tipo, todo time já saberia calcular pontos, mostrar estatísticas..."

No próximo módulo, Paulo vai descobrir a **Orientação a Objetos** - criando Classes e Objetos!

**[Módulo 09 - Orientação a Objetos →](../09-orientacao-a-objetos/README.md)**

---

*"Funções são como ferramentas: crie uma vez, use para sempre!"* 🔧
