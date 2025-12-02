# 💾 Módulo 10: Salvando Dados e Tratando Erros

## 📖 O Problema do Pedro

Pedro estava orgulhoso do sistema com classes. Mas teve uma surpresa:

```python
# Rodou o programa
brasileirao = Campeonato("Brasileirão")
brasileirao.adicionar_time(Time("Estrela Negra"))
brasileirao.adicionar_time(Time("Trovão FC"))
# ... registrou várias partidas ...
brasileirao.mostrar_tabela()

# Fechou o programa... E AGORA?
# Na próxima vez que abriu... TUDO ZERADO! 😱
```

> "Espera... os dados sumiram! Registrei tudo e agora não tem mais nada? Preciso de um jeito de SALVAR os dados pra quando abrir de novo ainda estar lá!"

E tinha outro problema:

```python
gols = int(input("Quantos gols? "))
# Usuário digitou: "três"
# 💥 ERRO! ValueError: invalid literal for int()
# Programa TRAVOU!
```

> "Se o usuário digitar errado, o programa trava! Preciso tratar esses erros..."

Pedro descobriu como trabalhar com **ARQUIVOS** e **EXCEÇÕES**!

---

## 💾 Por que Salvar em Arquivos?

Quando o programa roda, os dados ficam na **memória RAM** (temporária). Quando fecha, tudo some!

Para dados **permanentes**, precisamos salvar em **arquivos** no HD/SSD:

```
MEMÓRIA RAM (temporária)          HD/SSD (permanente)
┌─────────────────────┐           ┌─────────────────────┐
│ times = [...]       │ ────────→ │ times.json          │
│ partidas = [...]    │   SALVAR  │ partidas.json       │
└─────────────────────┘           └─────────────────────┘
       ↑ Fecha programa                 ↓
       │     = dados somem!             │
       └──────── CARREGAR ──────────────┘
              = dados voltam!
```

---

## 📝 Lendo e Escrevendo Arquivos

### Escrevendo em um arquivo:

```python
# Cria arquivo (ou sobrescreve se existir)
with open("dados.txt", "w", encoding="utf-8") as arquivo:
    arquivo.write("Estrela Negra: 18 pontos\n")
    arquivo.write("Trovão FC: 15 pontos\n")
    arquivo.write("Leões: 12 pontos\n")

print("✅ Dados salvos!")
```

### Lendo um arquivo:

```python
# Lê todo o conteúdo
with open("dados.txt", "r", encoding="utf-8") as arquivo:
    conteudo = arquivo.read()
    print(conteudo)

# Lê linha por linha
with open("dados.txt", "r", encoding="utf-8") as arquivo:
    for linha in arquivo:
        print(linha.strip())  # strip() remove \n
```

### Adicionando ao final:

```python
# Modo 'a' = append (adiciona, não sobrescreve!)
with open("dados.txt", "a", encoding="utf-8") as arquivo:
    arquivo.write("Águias: 8 pontos\n")
```

---

## 🔑 Modos de Abertura

| Modo | Significado | O que faz |
|------|-------------|-----------|
| `"r"` | Read | Lê o arquivo (precisa existir) |
| `"w"` | Write | Escreve (APAGA tudo antes!) |
| `"a"` | Append | Adiciona no final |
| `"r+"` | Read+Write | Lê e escreve |

> **CUIDADO:** Modo `"w"` apaga tudo antes de escrever!

---

## 🛡️ Por que usar WITH?

O `with` fecha o arquivo automaticamente, mesmo se der erro:

```python
# ❌ Jeito antigo (pode dar problema)
arquivo = open("dados.txt", "r")
conteudo = arquivo.read()
arquivo.close()  # Se esquecer, arquivo fica "travado"

# ✅ Jeito correto (sempre use!)
with open("dados.txt", "r") as arquivo:
    conteudo = arquivo.read()
# Arquivo fechado automaticamente aqui!
```

---

## 📦 JSON - O Formato Ideal para Dados

**JSON** é perfeito para salvar dicionários e listas:

```python
import json

# Dados do campeonato
dados = {
    "campeonato": "Brasileirão 2024",
    "times": [
        {"nome": "Estrela Negra", "pontos": 18},
        {"nome": "Trovão FC", "pontos": 15},
        {"nome": "Leões", "pontos": 12}
    ]
}

# SALVAR em JSON
with open("campeonato.json", "w", encoding="utf-8") as arquivo:
    json.dump(dados, arquivo, indent=4, ensure_ascii=False)

print("✅ Campeonato salvo!")

# CARREGAR de JSON
with open("campeonato.json", "r", encoding="utf-8") as arquivo:
    dados_carregados = json.load(arquivo)

print(dados_carregados["campeonato"])  # Brasileirão 2024
print(dados_carregados["times"][0]["nome"])  # Estrela Negra
```

---

## 💻 Pedro Implementa Salvar/Carregar

```python
import json
import os

class Campeonato:
    def __init__(self, nome, arquivo="campeonato.json"):
        self.nome = nome
        self.arquivo = arquivo
        self.times = []
        self.partidas = []

        # Tenta carregar dados existentes
        self.carregar()

    def salvar(self):
        """Salva o campeonato em arquivo JSON."""
        dados = {
            "nome": self.nome,
            "times": [
                {
                    "nome": t.nome,
                    "pontos": t.pontos,
                    "vitorias": t.vitorias,
                    "empates": t.empates,
                    "derrotas": t.derrotas,
                    "gols_pro": t.gols_pro,
                    "gols_contra": t.gols_contra
                }
                for t in self.times
            ]
        }

        with open(self.arquivo, "w", encoding="utf-8") as f:
            json.dump(dados, f, indent=4, ensure_ascii=False)

        print(f"💾 Campeonato salvo em {self.arquivo}!")

    def carregar(self):
        """Carrega o campeonato de arquivo JSON."""
        if not os.path.exists(self.arquivo):
            print("📂 Nenhum arquivo encontrado. Iniciando novo campeonato.")
            return

        with open(self.arquivo, "r", encoding="utf-8") as f:
            dados = json.load(f)

        self.nome = dados["nome"]
        self.times = []

        for t in dados["times"]:
            time = Time(t["nome"])
            time.pontos = t["pontos"]
            time.vitorias = t["vitorias"]
            time.empates = t["empates"]
            time.derrotas = t["derrotas"]
            time.gols_pro = t["gols_pro"]
            time.gols_contra = t["gols_contra"]
            self.times.append(time)

        print(f"📂 Campeonato carregado! {len(self.times)} times encontrados.")


# === USANDO ===

# Primeira vez (não tem arquivo)
camp = Campeonato("Brasileirão 2024")
camp.adicionar_time(Time("Estrela Negra"))
camp.adicionar_time(Time("Trovão FC"))
# ... registrar partidas ...
camp.salvar()  # 💾 Salva!

# Fechar e abrir de novo...
# Segunda vez (carrega do arquivo!)
camp2 = Campeonato("Brasileirão 2024")
# Times já estão lá! 🎉
```

---

## ⚠️ Tratamento de Exceções

**Exceções** são erros que acontecem durante a execução. Em vez de travar, podemos **tratar**:

```python
# ❌ Sem tratamento (programa trava!)
gols = int(input("Quantos gols? "))  # Usuário digitou "três" = ERRO!

# ✅ Com tratamento
try:
    gols = int(input("Quantos gols? "))
except ValueError:
    print("❌ Digite um número válido!")
    gols = 0
```

### Estrutura try-except:

```python
try:
    # Código que pode dar erro
    resultado = 10 / numero
except ZeroDivisionError:
    # O que fazer se der erro de divisão por zero
    print("❌ Não pode dividir por zero!")
except ValueError:
    # O que fazer se der erro de valor
    print("❌ Valor inválido!")
except Exception as e:
    # Qualquer outro erro
    print(f"❌ Erro: {e}")
```

### Try-except-else-finally:

```python
try:
    arquivo = open("dados.txt", "r")
    conteudo = arquivo.read()
except FileNotFoundError:
    print("❌ Arquivo não encontrado!")
    conteudo = None
else:
    # Executado SE NÃO der erro
    print("✅ Arquivo lido com sucesso!")
finally:
    # SEMPRE executado (dando erro ou não)
    print("🏁 Finalizando...")
```

---

## 💻 Pedro Cria Input Seguro

```python
def ler_inteiro(mensagem, minimo=None, maximo=None):
    """Lê um número inteiro com validação."""
    while True:
        try:
            valor = int(input(mensagem))

            if minimo is not None and valor < minimo:
                print(f"❌ Valor deve ser no mínimo {minimo}!")
                continue

            if maximo is not None and valor > maximo:
                print(f"❌ Valor deve ser no máximo {maximo}!")
                continue

            return valor

        except ValueError:
            print("❌ Digite um número válido!")


def ler_opcao(mensagem, opcoes_validas):
    """Lê uma opção de uma lista de válidas."""
    while True:
        opcao = input(mensagem).strip()
        if opcao in opcoes_validas:
            return opcao
        print(f"❌ Opções válidas: {', '.join(opcoes_validas)}")


# === USANDO ===

# Gols (mínimo 0, máximo 20)
gols = ler_inteiro("Quantos gols? ", minimo=0, maximo=20)

# Menu
opcao = ler_opcao("Escolha (1/2/3): ", ["1", "2", "3"])
```

---

## 💻 Sistema Completo com Arquivos e Exceções

```python
import json
import os


class Time:
    def __init__(self, nome, cidade=""):
        self.nome = nome
        self.cidade = cidade
        self.pontos = 0
        self.vitorias = 0
        self.empates = 0
        self.derrotas = 0
        self.gols_pro = 0
        self.gols_contra = 0

    def calcular_saldo(self):
        return self.gols_pro - self.gols_contra

    def total_jogos(self):
        return self.vitorias + self.empates + self.derrotas

    def to_dict(self):
        """Converte para dicionário (para salvar)."""
        return {
            "nome": self.nome,
            "cidade": self.cidade,
            "pontos": self.pontos,
            "vitorias": self.vitorias,
            "empates": self.empates,
            "derrotas": self.derrotas,
            "gols_pro": self.gols_pro,
            "gols_contra": self.gols_contra
        }

    @classmethod
    def from_dict(cls, dados):
        """Cria time a partir de dicionário (para carregar)."""
        time = cls(dados["nome"], dados.get("cidade", ""))
        time.pontos = dados["pontos"]
        time.vitorias = dados["vitorias"]
        time.empates = dados["empates"]
        time.derrotas = dados["derrotas"]
        time.gols_pro = dados["gols_pro"]
        time.gols_contra = dados["gols_contra"]
        return time


class Campeonato:
    def __init__(self, nome, arquivo="campeonato.json"):
        self.nome = nome
        self.arquivo = arquivo
        self.times = []
        self.carregar()

    def salvar(self):
        """Salva campeonato em JSON."""
        dados = {
            "nome": self.nome,
            "times": [t.to_dict() for t in self.times]
        }
        try:
            with open(self.arquivo, "w", encoding="utf-8") as f:
                json.dump(dados, f, indent=4, ensure_ascii=False)
            print(f"💾 Salvo em {self.arquivo}!")
        except IOError as e:
            print(f"❌ Erro ao salvar: {e}")

    def carregar(self):
        """Carrega campeonato de JSON."""
        if not os.path.exists(self.arquivo):
            return

        try:
            with open(self.arquivo, "r", encoding="utf-8") as f:
                dados = json.load(f)
            self.nome = dados["nome"]
            self.times = [Time.from_dict(t) for t in dados["times"]]
            print(f"📂 Carregado! {len(self.times)} times.")
        except json.JSONDecodeError:
            print("⚠️ Arquivo corrompido. Iniciando novo.")
        except Exception as e:
            print(f"❌ Erro ao carregar: {e}")

    def adicionar_time(self, nome, cidade=""):
        """Adiciona um novo time."""
        # Verificar se já existe
        for t in self.times:
            if t.nome.lower() == nome.lower():
                print(f"❌ Time {nome} já existe!")
                return None

        time = Time(nome, cidade)
        self.times.append(time)
        self.salvar()  # Salva automaticamente!
        print(f"✅ {nome} adicionado!")
        return time

    def encontrar_time(self, nome):
        """Encontra time pelo nome."""
        for t in self.times:
            if t.nome.lower() == nome.lower():
                return t
        return None

    def registrar_partida(self, time_casa, time_visitante, gols_casa, gols_visitante):
        """Registra uma partida entre dois times."""
        print(f"\n⚽ {time_casa.nome} {gols_casa} x {gols_visitante} {time_visitante.nome}")

        # Atualizar gols
        time_casa.gols_pro += gols_casa
        time_casa.gols_contra += gols_visitante
        time_visitante.gols_pro += gols_visitante
        time_visitante.gols_contra += gols_casa

        # Determinar resultado
        if gols_casa > gols_visitante:
            time_casa.pontos += 3
            time_casa.vitorias += 1
            time_visitante.derrotas += 1
            print(f"   🏆 {time_casa.nome} venceu!")
        elif gols_visitante > gols_casa:
            time_visitante.pontos += 3
            time_visitante.vitorias += 1
            time_casa.derrotas += 1
            print(f"   🏆 {time_visitante.nome} venceu!")
        else:
            time_casa.pontos += 1
            time_visitante.pontos += 1
            time_casa.empates += 1
            time_visitante.empates += 1
            print("   🤝 Empate!")

        self.salvar()  # Salva automaticamente!

    def mostrar_tabela(self):
        """Mostra classificação."""
        times_ord = sorted(self.times, key=lambda t: (t.pontos, t.calcular_saldo()), reverse=True)

        print(f"\n{'=' * 60}")
        print(f"🏆 {self.nome.upper()}")
        print(f"{'=' * 60}")
        print(f"{'#':<4}{'Time':<18}{'P':<5}{'J':<4}{'V':<4}{'E':<4}{'D':<4}{'SG':<5}")
        print(f"{'-' * 60}")

        for i, t in enumerate(times_ord, 1):
            sg = t.calcular_saldo()
            j = t.total_jogos()
            print(f"{i:<4}{t.nome:<18}{t.pontos:<5}{j:<4}{t.vitorias:<4}{t.empates:<4}{t.derrotas:<4}{sg:+d}")

        print(f"{'=' * 60}")


# === FUNÇÕES AUXILIARES ===

def ler_inteiro(msg, minimo=0, maximo=100):
    """Lê inteiro com validação."""
    while True:
        try:
            valor = int(input(msg))
            if minimo <= valor <= maximo:
                return valor
            print(f"❌ Digite um valor entre {minimo} e {maximo}!")
        except ValueError:
            print("❌ Digite um número válido!")


def menu_principal():
    """Menu principal do sistema."""
    camp = Campeonato("Brasileirão 2024")

    while True:
        print(f"\n{'=' * 40}")
        print(f"⚽ {camp.nome}")
        print(f"{'=' * 40}")
        print("1 - Adicionar time")
        print("2 - Registrar partida")
        print("3 - Ver classificação")
        print("4 - Listar times")
        print("0 - Sair")

        opcao = input("\nEscolha: ").strip()

        if opcao == "1":
            nome = input("Nome do time: ").strip()
            if nome:
                cidade = input("Cidade (opcional): ").strip()
                camp.adicionar_time(nome, cidade)

        elif opcao == "2":
            if len(camp.times) < 2:
                print("❌ Precisa de pelo menos 2 times!")
                continue

            print("\nTimes disponíveis:")
            for i, t in enumerate(camp.times, 1):
                print(f"  {i}. {t.nome}")

            try:
                idx1 = ler_inteiro("Time da casa (número): ", 1, len(camp.times)) - 1
                idx2 = ler_inteiro("Time visitante (número): ", 1, len(camp.times)) - 1

                if idx1 == idx2:
                    print("❌ Escolha times diferentes!")
                    continue

                gols1 = ler_inteiro(f"Gols {camp.times[idx1].nome}: ", 0, 20)
                gols2 = ler_inteiro(f"Gols {camp.times[idx2].nome}: ", 0, 20)

                camp.registrar_partida(camp.times[idx1], camp.times[idx2], gols1, gols2)

            except (IndexError, ValueError) as e:
                print(f"❌ Erro: {e}")

        elif opcao == "3":
            camp.mostrar_tabela()

        elif opcao == "4":
            if not camp.times:
                print("📭 Nenhum time cadastrado.")
            else:
                print("\n📋 TIMES CADASTRADOS:")
                for t in camp.times:
                    print(f"  - {t.nome} ({t.cidade or 'Sem cidade'})")

        elif opcao == "0":
            print("👋 Até logo! Dados salvos automaticamente.")
            break

        else:
            print("❌ Opção inválida!")


# === EXECUTAR ===
if __name__ == "__main__":
    menu_principal()
```

---

## 🌍 Em Outras Linguagens

**Python:**
```python
with open("dados.txt", "w") as f:
    f.write("Olá!")

try:
    x = int(input("Número: "))
except ValueError:
    print("Erro!")
```

**JavaScript:**
```javascript
const fs = require('fs');
fs.writeFileSync('dados.txt', 'Olá!');

try {
    let x = parseInt(prompt("Número: "));
    if (isNaN(x)) throw new Error("Não é número!");
} catch (e) {
    console.log("Erro!");
}
```

**Java:**
```java
try (FileWriter fw = new FileWriter("dados.txt")) {
    fw.write("Olá!");
} catch (IOException e) {
    System.out.println("Erro!");
}

try {
    int x = Integer.parseInt(scanner.nextLine());
} catch (NumberFormatException e) {
    System.out.println("Erro!");
}
```

> Python com `with` é mais limpo e seguro! 🐍

---

## 💡 Dicas Importantes

### 🔥 Palavras-chave:

| Termo | Significado |
|-------|-------------|
| `open()` | Abre um arquivo |
| `with` | Gerencia arquivo automaticamente |
| `read()` | Lê conteúdo |
| `write()` | Escreve conteúdo |
| `json.dump()` | Salva em JSON |
| `json.load()` | Carrega de JSON |
| `try` | Tenta executar código |
| `except` | Trata o erro |
| `finally` | Sempre executa |

### ⚠️ Erros Comuns:

```python
# 1. Esquecer encoding (acentos!)
open("dados.txt", "r")  # ❌ Pode dar erro
open("dados.txt", "r", encoding="utf-8")  # ✅

# 2. Modo 'w' apaga tudo!
with open("dados.txt", "w") as f:  # ❌ Apagou!
    f.write("novo")

with open("dados.txt", "a") as f:  # ✅ Adiciona
    f.write("novo")

# 3. Não verificar se arquivo existe
with open("nao_existe.txt", "r") as f:  # ❌ FileNotFoundError
    conteudo = f.read()

# Verificar primeiro:
if os.path.exists("arquivo.txt"):
    with open("arquivo.txt", "r") as f:
        conteudo = f.read()

# 4. Tratar Exception genérica
try:
    # código
except Exception:  # ❌ Esconde o erro real!
    pass

# Melhor:
try:
    # código
except FileNotFoundError:
    print("Arquivo não encontrado!")
except ValueError:
    print("Valor inválido!")
```

---

## 🏆 Desafio do Módulo

Pedro quer que você crie um **sistema completo de campeonato** que:

1. Salva e carrega automaticamente de arquivo JSON
2. Trata todos os erros de entrada do usuário
3. Tem menu interativo com:
   - Cadastrar times
   - Registrar partidas
   - Ver classificação
   - Ver estatísticas (artilheiro, melhor defesa)
   - Exportar tabela para arquivo texto
4. Faz backup antes de sobrescrever dados

**Bônus:** Adicione histórico de partidas salvo separadamente!

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Arquivos em Python - Curso em Vídeo](https://www.youtube.com/watch?v=ximAqHfQlO0) - Gustavo Guanabara
- 📺 [Tratamento de Exceções](https://www.youtube.com/watch?v=02R3VMkYgWQ) - Curso em Vídeo
- 📺 [JSON em Python](https://www.youtube.com/watch?v=ecV7lU3vO58) - Hashtag Programação
- 📺 [Try Except Finally](https://www.youtube.com/watch?v=gS0JuXCfLlo) - Programação Dinâmica

**Documentação:**
- 📖 [Arquivos Python](https://docs.python.org/pt-br/3/tutorial/inputoutput.html#reading-and-writing-files)
- 📖 [Exceções](https://docs.python.org/pt-br/3/tutorial/errors.html)

---

## ✅ Checklist do Módulo

- [ ] Sei abrir, ler e escrever arquivos
- [ ] Entendo os modos r, w, a
- [ ] Sei usar with para gerenciar arquivos
- [ ] Sei salvar e carregar JSON
- [ ] Sei usar try-except
- [ ] Sei tratar erros específicos
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Pedro agora tinha um sistema completo em Python! Os dados salvavam, os erros eram tratados. Mas surgiu uma ideia:

> "O sistema funciona, mas só roda no meu computador... E se eu quisesse que outras pessoas usassem? Tipo, acessar pelo celular ou qualquer computador? Sem instalar nada?"

O amigo dele falou: "Pedro, você precisa colocar isso na **WEB**! Criar um site que qualquer pessoa pode acessar!"

No próximo módulo, Pedro vai descobrir como a **internet** funciona e dar os primeiros passos para levar o sistema para a web!

**[Módulo 11 - Introdução à Web →](../11-introducao-web/README.md)**

---

*"Salvar dados é dar memória ao seu programa. Tratar erros é dar inteligência!"* 💾
