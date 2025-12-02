# 🚀 Módulo 00: O Início da Jornada

## 📖 A História do Paulo

Paulo voltou pra casa pensando naquela bagunça toda do Seu Jorge. Papéis por todo lado, uma planilha do Excel que travava, anotações perdidas...

> "Mano, em pleno 2025 e o cara anotando gol em papel? Deve ter um jeito melhor!"

Paulo abriu o computador e começou a pesquisar. Descobriu que podia criar um **programa de computador** para resolver esse problema. Um sistema que:

- Guardasse os times automaticamente
- Calculasse os pontos sozinho
- Nunca perdesse os dados
- Qualquer um pudesse acessar

Mas tinha um problema: **Paulo não sabia programar**.

> "Beleza... então vou aprender!"

E assim começa nossa jornada.

---

## 🤔 O que é Programação?

Programar é simplesmente **dar instruções para o computador**. É como ensinar alguém a fazer algo, mas de forma BEM detalhada.

Imagina explicar para um robô como fazer um gol:

**Você diria:**
> "Chuta a bola no gol!"

**O robô precisa ouvir:**
> 1. Olhe para a bola
> 2. Caminhe até a bola
> 3. Posicione o pé direito atrás da bola
> 4. Balance a perna para trás
> 5. Mova a perna para frente com força
> 6. Acerte a bola com o peito do pé
> 7. Mire no canto esquerdo do gol

Computadores são assim: **MUITO burros, mas MUITO rápidos**. Eles fazem exatamente o que você manda, milhões de vezes por segundo. Seu trabalho é explicar direitinho.

---

## 🐍 Por que Python?

Paulo pesquisou e descobriu várias **linguagens de programação**. É tipo idiomas - inglês, português, espanhol - mas para falar com computadores.

Ele escolheu **Python** porque:

| Vantagem | Por quê? |
|----------|---------|
| **Fácil de ler** | Parece inglês! Menos símbolos estranhos |
| **Popular** | Netflix, Instagram, Spotify usam Python |
| **Versátil** | Serve pra web, jogos, IA, automação... |
| **Comunidade** | Muita gente pra ajudar quando travar |

### 🌍 Comparando com outras linguagens

O mesmo código em diferentes linguagens:

**Python** (o que vamos usar):
```python
print("Olá, mundo!")
```

**JavaScript** (usado em sites):
```javascript
console.log("Olá, mundo!");
```

**Java** (usado em apps Android):
```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}
```

**C++** (usado em jogos):
```cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Olá, mundo!" << endl;
    return 0;
}
```

Viu a diferença? Python é **muito mais simples**! Por isso é perfeito pra começar.

---

## 💻 Configurando o Ambiente (Windows)

Paulo precisava instalar as ferramentas. Vamos fazer igual:

### Passo 1: Baixar o Python

1. Acesse: **https://www.python.org/downloads/**
2. Clique no botão amarelo "Download Python 3.x.x"
3. **MUITO IMPORTANTE**: Na instalação, marque ✅ **"Add Python to PATH"**
4. Clique em "Install Now"
5. Espere terminar ☕

### Passo 2: Verificar se funcionou

Abra o **Prompt de Comando**:
- Aperte `Win + R`
- Digite `cmd`
- Aperte Enter

Digite:
```bash
python --version
```

Se aparecer algo como `Python 3.12.0`, **funcionou!** 🎉

Se não aparecer, você provavelmente esqueceu de marcar "Add to PATH". Desinstale e instale de novo.

### Passo 3: Instalar o VS Code

O VS Code é onde vamos escrever o código. É tipo o Word, mas para programadores.

1. Acesse: **https://code.visualstudio.com/**
2. Baixe e instale
3. Abra o VS Code
4. Clique no ícone de extensões (quadradinhos na lateral esquerda)
5. Procure "Python" e instale a extensão da Microsoft

---

## 🎯 Primeiro Programa do Paulo

Paulo estava animado. Hora de escrever o primeiro código!

### Criando o arquivo

1. Crie uma pasta: `C:\MeusProgramas\campeonato`
2. Abra o VS Code
3. Vá em File → Open Folder → selecione a pasta criada
4. Crie um novo arquivo: `primeiro.py`

### O código

```python
# Meu primeiro programa!
# Isso aqui é um comentário - o Python ignora

print("Fala, galera!")
print("Meu nome é Paulo")
print("E eu vou criar um sistema de campeonato!")
print("⚽ Bora codar! ⚽")
```

### Executando

- Clique com botão direito no código
- Selecione "Run Python File in Terminal"
- Ou aperte `F5`

**Saída:**
```
Fala, galera!
Meu nome é Paulo
E eu vou criar um sistema de campeonato!
⚽ Bora codar! ⚽
```

**FUNCIONOU!** Paulo acabou de escrever seu primeiro programa! 🎉

---

## 🧪 Experimentando

Paulo ficou curioso e começou a testar coisas:

### Fazendo contas

```python
# Python sabe matemática!
print(2 + 2)
print(10 - 3)
print(5 * 4)
print(20 / 4)

# Calculando pontos de um time
vitorias = 5
pontos = vitorias * 3
print("Pontos do time:", pontos)
```

### Juntando textos

```python
time1 = "Estrela Negra"
time2 = "Trovão FC"

print(time1, "vs", time2)
print("Quem vai ganhar?")
```

### Pedindo informação

```python
nome = input("Qual seu nome? ")
print("Salve,", nome, "! Bora aprender Python!")
```

---

## 📝 O que o Paulo aprendeu

- **print()** → Mostra algo na tela
- **#** → Comentário (Python ignora)
- **.py** → Extensão dos arquivos Python
- **input()** → Pede informação ao usuário

---

## 🏆 Desafio do Módulo

Paulo quer que você faça um programa que:

1. Mostre seu nome
2. Mostre sua idade
3. Mostre seu time favorito
4. Faça uma conta simples (sua idade + 10)

**Exemplo de saída:**
```
Nome: João
Idade: 15
Time: Flamengo
Daqui 10 anos terei: 25 anos
```

---

## 🎥 Para Estudar Mais

**Vídeos recomendados:**

- 📺 [Python para Iniciantes - Curso em Vídeo](https://www.youtube.com/watch?v=S9uPNppGsGo) - Gustavo Guanabara (PT-BR)
- 📺 [Instalando Python no Windows](https://www.youtube.com/watch?v=VuKvR1J2LQE) - Hashtag Programação
- 📺 [O que é Programação?](https://www.youtube.com/watch?v=BTENKdRVS2U) - Programação Dinâmica

**Documentação:**
- 📖 [Python.org - Tutorial Oficial](https://docs.python.org/pt-br/3/tutorial/)

---

## ✅ Checklist do Módulo

Antes de ir pro próximo módulo, confirme:

- [ ] Python instalado e funcionando
- [ ] VS Code instalado com extensão Python
- [ ] Consegui rodar meu primeiro programa
- [ ] Fiz o desafio do módulo

---

## ➡️ Próximo Passo

Paulo conseguiu fazer o computador mostrar mensagens e fazer contas. Mas ele percebeu um problema:

> "Legal, mas como eu vou organizar tudo isso? Preciso pensar COMO o sistema vai funcionar antes de sair codando..."

No próximo módulo, Paulo vai aprender a **pensar como um programador**.

**[Módulo 01 - Pensando Como Programador →](../01-logica-e-algoritmos/README.md)**

---

*"Todo expert já foi um iniciante. A diferença é que ele não desistiu."*
