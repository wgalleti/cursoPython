# 🎭 Módulo 09: Criando Moldes com Classes (POO)

## 📖 O Problema do Paulo

Paulo tinha organizado o código com funções. Mas olhou para o sistema e pensou:

```python
# Criar time
time1 = criar_time("Estrela Negra")

# Calcular pontos do time
pontos = calcular_pontos(time1["vitorias"], time1["empates"])
time1["pontos"] = pontos

# Calcular saldo do time
saldo = calcular_saldo(time1["gols_pro"], time1["gols_contra"])

# Mostrar estatísticas do time
mostrar_estatisticas(time1)

# O time é um dicionário... e as funções trabalham COM ele...
# Mas e se o TIME SOUBESSE fazer isso sozinho?
# Tipo: time1.calcular_pontos() ao invés de calcular_pontos(time1)
```

> "E se eu pudesse criar um MOLDE de Time? Todo time criado já saberia calcular pontos, mostrar estatísticas, registrar vitórias... Tipo, definir UMA VEZ o que um time FAZ e SABE, e depois criar quantos times eu quiser!"

Paulo descobriu a **Orientação a Objetos** - criar **Classes** (moldes) e **Objetos** (coisas criadas a partir do molde)!

---

## 🎭 O que é Orientação a Objetos?

**POO (Programação Orientada a Objetos)** é uma forma de programar pensando em "coisas" do mundo real.

No campeonato do Paulo temos:
- **Time**: tem nome, pontos, gols (dados) e pode calcular pontos, registrar vitória (ações)
- **Partida**: tem times, gols, data (dados) e pode determinar vencedor, atualizar times (ações)
- **Campeonato**: tem times, partidas (dados) e pode mostrar tabela, sortear rodadas (ações)

Cada "coisa" do sistema pode virar um **OBJETO**!

### Conceitos básicos:

```
CLASSE (Molde)           →    OBJETO (Coisa criada)
─────────────────              ──────────────────────
Time                          Estrela Negra
 - nome                        - nome: "Estrela Negra"
 - pontos                      - pontos: 18
 - gols                        - gols: 22
 + calcular_pontos()           (pode usar todos os métodos)
 + mostrar_estatisticas()
```

---

## 📦 Criando uma Classe

```python
class Time:
    """Molde para criar times."""

    def __init__(self, nome):
        """Construtor - é chamado ao criar um time."""
        self.nome = nome
        self.pontos = 0
        self.vitorias = 0
        self.empates = 0
        self.derrotas = 0
        self.gols_pro = 0
        self.gols_contra = 0

    def calcular_saldo(self):
        """Calcula o saldo de gols."""
        return self.gols_pro - self.gols_contra

    def mostrar(self):
        """Mostra informações do time."""
        print(f"⚽ {self.nome}: {self.pontos} pts")


# Criando OBJETOS a partir do molde
estrela = Time("Estrela Negra")
trovao = Time("Trovão FC")
leoes = Time("Leões")

# Cada objeto é independente!
estrela.pontos = 18
trovao.pontos = 15
leoes.pontos = 12

# Usando os métodos
estrela.mostrar()  # ⚽ Estrela Negra: 18 pts
trovao.mostrar()   # ⚽ Trovão FC: 15 pts
```

---

## 🔧 O Self - "Eu Mesmo"

`self` é como dizer "EU MESMO". É a referência ao próprio objeto:

```python
class Time:
    def __init__(self, nome):
        self.nome = nome        # MINHA nome
        self.pontos = 0         # MEUS pontos
        self.gols_pro = 0       # MEUS gols pró

    def registrar_vitoria(self, gols_pro, gols_contra):
        self.pontos += 3        # Adiciona 3 aos MEUS pontos
        self.gols_pro += gols_pro     # Adiciona aos MEUS gols
        self.gols_contra += gols_contra
        self.vitorias += 1
        print(f"✅ {self.nome} venceu! Agora tem {self.pontos} pts")


# Cada time modifica SEUS PRÓPRIOS dados
estrela = Time("Estrela Negra")
trovao = Time("Trovão FC")

estrela.registrar_vitoria(3, 1)  # Estrela Negra venceu! Agora tem 3 pts
trovao.registrar_vitoria(2, 0)   # Trovão FC venceu! Agora tem 3 pts

print(estrela.pontos)  # 3
print(trovao.pontos)   # 3 (cada um tem seus próprios pontos!)
```

---

## 💻 Paulo Cria a Classe Time Completa

```python
class Time:
    """Representa um time de futebol no campeonato."""

    def __init__(self, nome, cidade=""):
        """Cria um novo time com estatísticas zeradas."""
        self.nome = nome
        self.cidade = cidade
        self.pontos = 0
        self.vitorias = 0
        self.empates = 0
        self.derrotas = 0
        self.gols_pro = 0
        self.gols_contra = 0

    def calcular_saldo(self):
        """Retorna o saldo de gols."""
        return self.gols_pro - self.gols_contra

    def total_jogos(self):
        """Retorna o total de jogos disputados."""
        return self.vitorias + self.empates + self.derrotas

    def aproveitamento(self):
        """Retorna a porcentagem de aproveitamento."""
        jogos = self.total_jogos()
        if jogos == 0:
            return 0.0
        return (self.pontos / (jogos * 3)) * 100

    def registrar_vitoria(self, gols_pro, gols_contra):
        """Registra uma vitória."""
        self.pontos += 3
        self.vitorias += 1
        self.gols_pro += gols_pro
        self.gols_contra += gols_contra

    def registrar_empate(self, gols):
        """Registra um empate."""
        self.pontos += 1
        self.empates += 1
        self.gols_pro += gols
        self.gols_contra += gols

    def registrar_derrota(self, gols_pro, gols_contra):
        """Registra uma derrota."""
        self.derrotas += 1
        self.gols_pro += gols_pro
        self.gols_contra += gols_contra

    def ficha(self):
        """Mostra a ficha completa do time."""
        saldo = self.calcular_saldo()
        aprov = self.aproveitamento()

        print(f"\n{'=' * 40}")
        print(f"⚽ {self.nome.upper()}")
        if self.cidade:
            print(f"📍 {self.cidade}")
        print(f"{'=' * 40}")
        print(f"📊 Jogos: {self.total_jogos()}")
        print(f"✅ Vitórias: {self.vitorias}")
        print(f"🤝 Empates: {self.empates}")
        print(f"❌ Derrotas: {self.derrotas}")
        print(f"-" * 40)
        print(f"⚽ Gols: {self.gols_pro} pró | {self.gols_contra} contra")
        print(f"📈 Saldo: {saldo:+d}")
        print(f"🏆 Pontos: {self.pontos}")
        print(f"📊 Aproveitamento: {aprov:.1f}%")
        print(f"{'=' * 40}")


# === USANDO A CLASSE ===

# Criar times
estrela = Time("Estrela Negra", "São Paulo")
trovao = Time("Trovão FC", "Rio de Janeiro")

# Registrar resultados
estrela.registrar_vitoria(3, 1)
estrela.registrar_vitoria(2, 0)
estrela.registrar_empate(1)

trovao.registrar_vitoria(2, 1)
trovao.registrar_derrota(0, 2)
trovao.registrar_empate(1)

# Ver fichas
estrela.ficha()
trovao.ficha()
```

---

## 📋 Paulo Cria a Classe Partida

```python
class Partida:
    """Representa uma partida entre dois times."""

    def __init__(self, time_casa, time_visitante):
        self.time_casa = time_casa
        self.time_visitante = time_visitante
        self.gols_casa = 0
        self.gols_visitante = 0
        self.finalizada = False

    def registrar_resultado(self, gols_casa, gols_visitante):
        """Registra o resultado e atualiza os times."""
        self.gols_casa = gols_casa
        self.gols_visitante = gols_visitante
        self.finalizada = True

        # Atualizar estatísticas dos times
        if gols_casa > gols_visitante:
            self.time_casa.registrar_vitoria(gols_casa, gols_visitante)
            self.time_visitante.registrar_derrota(gols_visitante, gols_casa)
            vencedor = self.time_casa.nome
        elif gols_visitante > gols_casa:
            self.time_visitante.registrar_vitoria(gols_visitante, gols_casa)
            self.time_casa.registrar_derrota(gols_casa, gols_visitante)
            vencedor = self.time_visitante.nome
        else:
            self.time_casa.registrar_empate(gols_casa)
            self.time_visitante.registrar_empate(gols_visitante)
            vencedor = "Empate"

        return vencedor

    def placar(self):
        """Retorna o placar formatado."""
        return f"{self.time_casa.nome} {self.gols_casa} x {self.gols_visitante} {self.time_visitante.nome}"

    def mostrar(self):
        """Mostra detalhes da partida."""
        status = "✅ Finalizada" if self.finalizada else "⏳ Não iniciada"
        print(f"⚽ {self.placar()}")
        print(f"   {status}")


# === USANDO A CLASSE PARTIDA ===

estrela = Time("Estrela Negra")
trovao = Time("Trovão FC")

partida = Partida(estrela, trovao)
vencedor = partida.registrar_resultado(3, 1)

partida.mostrar()
print(f"🏆 Vencedor: {vencedor}")
print(f"\n{estrela.nome}: {estrela.pontos} pts")
print(f"{trovao.nome}: {trovao.pontos} pts")
```

---

## 🏆 Paulo Cria a Classe Campeonato

```python
class Campeonato:
    """Gerencia um campeonato completo."""

    def __init__(self, nome):
        self.nome = nome
        self.times = []
        self.partidas = []

    def adicionar_time(self, time):
        """Adiciona um time ao campeonato."""
        self.times.append(time)
        print(f"✅ {time.nome} entrou no {self.nome}!")

    def criar_partida(self, time_casa, time_visitante):
        """Cria uma nova partida."""
        partida = Partida(time_casa, time_visitante)
        self.partidas.append(partida)
        return partida

    def classificacao(self):
        """Retorna times ordenados por pontos."""
        return sorted(
            self.times,
            key=lambda t: (t.pontos, t.calcular_saldo(), t.gols_pro),
            reverse=True
        )

    def mostrar_tabela(self):
        """Mostra a tabela de classificação."""
        times_ordenados = self.classificacao()

        print(f"\n{'=' * 70}")
        print(f"🏆 {self.nome.upper()} - CLASSIFICAÇÃO")
        print(f"{'=' * 70}")
        print(f"{'Pos':<5}{'Time':<18}{'P':<5}{'J':<4}{'V':<4}{'E':<4}{'D':<4}{'GP':<5}{'GC':<5}{'SG':<5}{'%':<6}")
        print(f"{'-' * 70}")

        for i, time in enumerate(times_ordenados, 1):
            saldo = time.calcular_saldo()
            aprov = time.aproveitamento()
            jogos = time.total_jogos()

            # Emoji de posição
            if i == 1:
                pos = "🥇"
            elif i == 2:
                pos = "🥈"
            elif i == 3:
                pos = "🥉"
            else:
                pos = f"{i}º"

            print(f"{pos:<5}{time.nome:<18}{time.pontos:<5}{jogos:<4}{time.vitorias:<4}{time.empates:<4}{time.derrotas:<4}{time.gols_pro:<5}{time.gols_contra:<5}{saldo:+d}    {aprov:.1f}%")

        print(f"{'=' * 70}")

    def estatisticas(self):
        """Mostra estatísticas gerais do campeonato."""
        if not self.times:
            print("Nenhum time cadastrado!")
            return

        total_gols = sum(t.gols_pro for t in self.times)
        artilheiro = max(self.times, key=lambda t: t.gols_pro)
        defesa = min(self.times, key=lambda t: t.gols_contra)

        print(f"\n📊 ESTATÍSTICAS DO {self.nome.upper()}")
        print(f"-" * 40)
        print(f"Times: {len(self.times)}")
        print(f"Partidas: {len(self.partidas)}")
        print(f"Total de gols: {total_gols}")
        print(f"⚽ Artilheiro: {artilheiro.nome} ({artilheiro.gols_pro} gols)")
        print(f"🛡️ Melhor defesa: {defesa.nome} ({defesa.gols_contra} gols sofridos)")


# === SISTEMA COMPLETO ===

print("=" * 70)
print("⚽ SISTEMA DE CAMPEONATO - ORIENTAÇÃO A OBJETOS")
print("=" * 70)

# Criar campeonato
brasileirao = Campeonato("Brasileirão 2024")

# Criar e adicionar times
times = [
    Time("Estrela Negra", "São Paulo"),
    Time("Trovão FC", "Rio de Janeiro"),
    Time("Leões", "Belo Horizonte"),
    Time("Águias", "Curitiba")
]

for time in times:
    brasileirao.adicionar_time(time)

# Simular partidas
print("\n📅 RODADA 1")
print("-" * 40)

partida1 = brasileirao.criar_partida(times[0], times[1])
vencedor1 = partida1.registrar_resultado(3, 1)
print(f"⚽ {partida1.placar()} - Vencedor: {vencedor1}")

partida2 = brasileirao.criar_partida(times[2], times[3])
vencedor2 = partida2.registrar_resultado(2, 2)
print(f"⚽ {partida2.placar()} - {vencedor2}")

print("\n📅 RODADA 2")
print("-" * 40)

partida3 = brasileirao.criar_partida(times[0], times[2])
vencedor3 = partida3.registrar_resultado(2, 0)
print(f"⚽ {partida3.placar()} - Vencedor: {vencedor3}")

partida4 = brasileirao.criar_partida(times[1], times[3])
vencedor4 = partida4.registrar_resultado(4, 1)
print(f"⚽ {partida4.placar()} - Vencedor: {vencedor4}")

# Mostrar tabela e estatísticas
brasileirao.mostrar_tabela()
brasileirao.estatisticas()
```

---

## 🧬 Herança - Reutilizando Código

Paulo descobriu que pode criar classes baseadas em outras:

```python
class TimeBase:
    """Classe base para times."""

    def __init__(self, nome):
        self.nome = nome
        self.pontos = 0

    def info(self):
        print(f"{self.nome}: {self.pontos} pts")


class TimeFutebol(TimeBase):
    """Time de futebol (herda de TimeBase)."""

    def __init__(self, nome, estadio):
        super().__init__(nome)  # Chama o construtor do pai
        self.estadio = estadio
        self.gols = 0

    def marcar_gol(self):
        self.gols += 1
        print(f"⚽ GOL do {self.nome}! Total: {self.gols}")


class TimeBasquete(TimeBase):
    """Time de basquete (herda de TimeBase)."""

    def __init__(self, nome, ginasio):
        super().__init__(nome)
        self.ginasio = ginasio
        self.cestas = 0

    def marcar_cesta(self, pontos=2):
        self.cestas += 1
        self.pontos += pontos
        print(f"🏀 CESTA do {self.nome}! +{pontos} pts")


# Times diferentes, mesma base
flamengo_fut = TimeFutebol("Flamengo", "Maracanã")
flamengo_bas = TimeBasquete("Flamengo Basquete", "Ginásio")

flamengo_fut.marcar_gol()
flamengo_bas.marcar_cesta(3)

# Ambos têm o método info() do pai
flamengo_fut.info()
flamengo_bas.info()
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
class Time:
    def __init__(self, nome):
        self.nome = nome
        self.pontos = 0

    def mostrar(self):
        print(f"{self.nome}: {self.pontos}")

time = Time("Flamengo")
time.mostrar()
```

**JavaScript:**
```javascript
class Time {
    constructor(nome) {
        this.nome = nome;
        this.pontos = 0;
    }

    mostrar() {
        console.log(`${this.nome}: ${this.pontos}`);
    }
}

let time = new Time("Flamengo");
time.mostrar();
```

**Java:**
```java
public class Time {
    private String nome;
    private int pontos;

    public Time(String nome) {
        this.nome = nome;
        this.pontos = 0;
    }

    public void mostrar() {
        System.out.println(nome + ": " + pontos);
    }
}

Time time = new Time("Flamengo");
time.mostrar();
```

**Go:**
```go
type Time struct {
    Nome   string
    Pontos int
}

func (t *Time) Mostrar() {
    fmt.Printf("%s: %d\n", t.Nome, t.Pontos)
}

time := Time{Nome: "Flamengo", Pontos: 0}
time.Mostrar()
```

> Python é mais simples: sem tipos, sem chaves, menos verboso! 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `class` | Define uma classe (molde) |
| `objeto` | Instância criada da classe |
| `self` | Referência ao próprio objeto |
| `__init__` | Construtor (cria o objeto) |
| `atributo` | Dado do objeto |
| `método` | Função do objeto |
| `herança` | Criar classe baseada em outra |
| `super()` | Acessar classe pai |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer self nos métodos
class Time:
    def mostrar():  # ❌ Falta self!
        print(self.nome)

    def mostrar(self):  # ✅ Correto
        print(self.nome)

# 2. Esquecer self ao acessar atributos
class Time:
    def __init__(self, nome):
        nome = nome  # ❌ Não salva no objeto!
        self.nome = nome  # ✅ Correto

# 3. Confundir classe com objeto
Time.mostrar()  # ❌ Time é a classe!
time = Time("A")
time.mostrar()  # ✅ time é o objeto

# 4. Esquecer super() na herança
class Filho(Pai):
    def __init__(self, extra):
        self.extra = extra  # ❌ Esqueceu atributos do pai!

class Filho(Pai):
    def __init__(self, nome, extra):
        super().__init__(nome)  # ✅ Chama construtor do pai
        self.extra = extra
```

---

## 🏆 Desafio do Módulo

Paulo quer que você crie um **sistema completo usando POO** com:

1. Classe `Time` com todos os atributos e métodos necessários
2. Classe `Partida` que gerencia um jogo entre dois times
3. Classe `Campeonato` que gerencia o torneio inteiro
4. Menu interativo para:
   - Cadastrar times
   - Registrar partidas
   - Ver classificação
   - Ver estatísticas

**Bônus:** Adicione classe `Jogador` com gols marcados para criar ranking de artilheiros!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [POO em Python - Curso em Vídeo](https://www.youtube.com/watch?v=KlIL63MeyMY) - Gustavo Guanabara
- 📺 [Classes e Objetos](https://www.youtube.com/watch?v=9IC1xPPvvTU) - Hashtag Programação
- 📺 [Herança em Python](https://www.youtube.com/watch?v=wFXwtqtWNxw) - Programação Dinâmica
- 📺 [Encapsulamento](https://www.youtube.com/watch?v=89lLGBEHHlE) - Curso em Vídeo

**Documentação:**
- 📖 [Classes Python](https://docs.python.org/pt-br/3/tutorial/classes.html)

---

## ✅ Checklist do Módulo

- [ ] Entendo o que são classes e objetos
- [ ] Sei usar __init__ e self
- [ ] Sei criar atributos e métodos
- [ ] Entendo herança básica
- [ ] Consigo criar sistemas com POO
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Paulo estava muito orgulhoso! O sistema ficou profissional com classes. Mas percebeu um problema:

```python
# Rodar o programa
brasileirao = Campeonato("Brasileirão")
brasileirao.adicionar_time(Time("Estrela Negra"))
# ... registrar partidas ...
brasileirao.mostrar_tabela()

# Fechou o programa... E PERDEU TUDO!
# Na próxima vez que abrir, os dados sumiram! 😱
```

> "Preciso SALVAR os dados em algum lugar! Quando fechar e abrir de novo, os times e pontos precisam estar lá. E também preciso tratar erros, tipo quando o usuário digita texto ao invés de número..."

No próximo módulo, Paulo vai aprender a trabalhar com **Arquivos** e **Exceções**!

**[Módulo 10 - Arquivos e Exceções →](../10-arquivos-e-excecoes/README.md)**

---

*"POO é pensar em objetos: cada coisa tem dados e sabe fazer coisas!"* 🎭
