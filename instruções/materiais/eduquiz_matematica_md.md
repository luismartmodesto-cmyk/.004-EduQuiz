# Especificação do Módulo de Matemática — EduQuiz

Este documento define as diretrizes pedagógicas, a arquitetura de conteúdos, a distribuição de questões e as restrições técnicas para o desenvolvimento do módulo de **Matemática** do **EduQuiz**. Utilize estas especificações como contexto obrigatório ao gerar código, bancos de questões ou lógicas de progressão.

---

## 1. Objetivo

* **Público-alvo:** Crianças de **8 a 12 anos**.
* **Propósito:** Desenvolver o raciocínio matemático, o domínio das operações fundamentais e a capacidade de resolver problemas cotidianos.
* **Prioridade Absoluta:** Matemática básica e intermediária.
* **Diretriz de Escopo:** **Não** transformar o módulo em uma preparação para olimpíadas matemáticas.

> **Princípio Pedagógico:** Ensinar o aluno a compreender os números, dominar as operações e utilizar a Matemática para resolver problemas reais.

---

## 2. Estrutura Obrigatória

O módulo terá **exatamente dois capítulos**:

### Capítulo 1 — Números e Operações Básicas

* **Objetivo Pedagógico:** Garantir que o aluno compreenda os números e consiga executar as quatro operações fundamentais.
* **Conteúdos:**
  1. Leitura e escrita de números.
  2. Sistema de numeração decimal.
  3. Valor posicional.
  4. Adição.
  5. Subtração.
  6. Multiplicação.
  7. Divisão.
  8. Tabuada.
  9. Cálculo mental.
  10. Divisão com resto.
  11. Múltiplos e divisores básicos.
  12. Introdução às frações.
  13. Comparação de frações simples.
  14. Números decimais básicos.
  15. Estimativa e conferência de resultados.

### Capítulo 2 — Resolução de Problemas

* **Objetivo Pedagógico:** Ensinar o aluno a utilizar a Matemática para compreender e resolver situações reais.
* **Conteúdos:**
  1. Interpretação de problemas matemáticos.
  2. Identificação das informações importantes.
  3. Identificação do que o problema solicita.
  4. Escolha da operação adequada.
  5. Problemas com adição e subtração.
  6. Problemas com multiplicação e divisão.
  7. Dinheiro, preços e troco.
  8. Medidas de comprimento, massa e capacidade.
  9. Horas, minutos e duração.
  10. Figuras geométricas básicas.
  11. Perímetro.
  12. Área em situações simples.
  13. Leitura de tabelas.
  14. Interpretação de gráficos.
  15. Porcentagem básica em situações cotidianas.

---

## 3. Progressão de Dificuldade

### Nível Básico
* Reconhecer números e comparar quantidades.
* Resolver adições e subtrações.
* Conhecer a tabuada.
* Resolver multiplicações e divisões simples.
* Reconhecer frações.
* Identificar informações explícitas em problemas.

### Nível Intermediário
* Resolver operações com números maiores.
* Trabalhar com divisão e resto.
* Comparar frações e compreender números decimais.
* Resolver problemas com várias etapas.
* Trabalhar com dinheiro e medidas.
* Interpretar tabelas e gráficos.
* Resolver problemas simples de geometria e porcentagem.

---

## 4. Distribuição das Questões (Total: 43 Questões)

Seguir obrigatoriamente a arquitetura existente no sistema:

| Categoria | Quantidade | Observações |
| :--- | :---: | :--- |
| **Capítulo 1 — Principais** | 10 | 3 Fáceis, 4 Médias, 3 Difíceis |
| **Capítulo 1 — Alternativas** | 10 | Avaliam a mesma habilidade da principal, sem copiar o enunciado |
| **Capítulo 2 — Principais** | 10 | 3 Fáceis, 4 Médias, 3 Difíceis |
| **Capítulo 2 — Alternativas** | 10 | Avaliam a mesma habilidade da principal, sem copiar o enunciado |
| **Diagnóstico Inicial** | 3 | Avaliam habilidades fundamentais de Matemática |

---

## 5. Sistema de Diagnóstico

O diagnóstico inicial deve seguir rigorosamente as regras gerais do EduQuiz:

* **0 ou 1 acerto:** Dificuldade inicial **Fácil**.
* **2 acertos:** Dificuldade inicial **Média**.
* **3 acertos:** Dificuldade inicial **Difícil**.

---

## 6. Regras Pedagógicas

1. Utilizar linguagem clara e adequada para crianças de 8 a 12 anos.
2. Priorizar situações cotidianas.
3. Apresentar números e operações com dificuldade gradual.
4. Ensinar o raciocínio, não apenas entregar a resposta.
5. Explicar o procedimento passo a passo após cada resposta.
6. Quando houver erro, apresentar uma explicação construtiva e permitir nova tentativa (utilizando a questão alternativa).
7. Evitar cálculos excessivamente longos.
8. **Não** utilizar pegadinhas.
9. Garantir **apenas uma** alternativa correta por questão.
10. **Não** exigir conteúdos que ainda não foram ensinados.

---

## 7. Metodologia das Questões

As questões devem desenvolver três capacidades cognitivas:

* **Compreender:** O aluno entende os números, as operações e o enunciado.
* **Aplicar:** O aluno utiliza o conhecimento matemático para resolver exercícios.
* **Raciocinar:** O aluno identifica estratégias para solucionar problemas.

**Contextos Recomendados:** Compras, dinheiro, brinquedos, jogos, distâncias, tempo, organização de objetos e situações escolares.

---

## 8. Conteúdos Fora do MVP (Não Priorizar)

Estes tópicos **não** fazem parte do escopo inicial e não devem ser gerados:

* Trigonometria e Logaritmos.
* Cálculo diferencial e integral.
* Equações avançadas e Funções complexas.
* Geometria analítica.
* Demonstrações matemáticas avançadas.
* Problemas de olimpíadas de alta dificuldade.

---

## 9. Critérios de Validação (Checklist)

Antes de publicar qualquer questão no repositório, verificar:

- [ ] Todos os cálculos foram conferidos.
- [ ] A resposta correta e as alternativas distratoras estão precisas.
- [ ] A linguagem e os valores estão adequados à faixa etária (8–12 anos).
- [ ] O nível de dificuldade (fácil/médio/difícil) corresponde ao enunciado.
- [ ] A explicação pedagógica ensina o processo de resolução.
- [ ] A habilidade exigida consta na trilha de ensino.
- [ ] A questão passou pela revisão dos professores colaboradores.

---

## 10. Restrições Técnicas (Arquitetura)

* **Stack:** Apenas `HTML`, `CSS` e `JavaScript` puro (Vanilla).
* **Infraestrutura:** Sem backend e sem banco de dados externo; manter compatibilidade total com **GitHub Pages**.
* **Persistência:** Utilizar exclusivamente o armazenamento local (`localStorage`) já definido no projeto.
* **Integridade do Sistema:**
  * **Não** modificar o sistema de XP.
  * **Não** modificar o sistema de níveis.
  * **Não** modificar o sistema de diagnóstico.
  * **Não** alterar a progressão geral do EduQuiz.
  * **Não** inventar funcionalidades extras nem alterar outros módulos sem autorização.

---

## 11. Resultado Esperado

Ao concluir os dois capítulos, o aluno deverá ser capaz de:

1. Compreender números e quantidades.
2. Executar as quatro operações fundamentais.
3. Trabalhar com frações e decimais básicos.
4. Interpretar problemas matemáticos.
5. Escolher as operações adequadas para cada situação.
6. Resolver problemas envolvendo dinheiro e medidas.
7. Interpretar tabelas e gráficos simples.
8. Desenvolver autonomia no raciocínio matemático.