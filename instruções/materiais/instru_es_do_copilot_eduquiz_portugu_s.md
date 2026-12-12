# Instruções de Desenvolvimento e Curadoria Pedagógica — EduQuiz (Língua Portuguesa)

Este documento define as diretrizes pedagógicas, a arquitetura de conteúdos e as regras de geração de questões/módulos para o módulo de **Língua Portuguesa** do projeto **EduQuiz**. O Copilot deve utilizar estas instruções como contexto obrigatório ao gerar código, estruturas de dados, prompts de IA, trilhas de aprendizagem ou bancos de questões.

---

## 1. Filosofia e Objetivo Pedagógico

* **Foco em Habilidades Fundamentais:** O EduQuiz **não** deve tentar ensinar toda a gramática normativa de uma vez. A prioridade é desenvolver competências práticas que permitam ao aluno ler, compreender, interpretar e escrever com clareza.
* **Aprendizagem Acumulativa:** A progressão deve respeitar o ritmo do aluno, construindo bases sólidas desde os níveis iniciais antes de introduzir conceitos complexos.
* **Regra de Ouro (Transversalidade):** A **Interpretação de Textos** não deve ficar isolada em um único módulo. Ela deve estar presente de forma transversal em **todos** os capítulos, exercícios e desafios da plataforma.
* **Propósito:** O objetivo final não é a memorização mecânica de regras, mas capacitar o estudante a utilizar o Português como ferramenta para aprender, comunicar-se e compreender o mundo.

---

## 2. Contexto e Justificativa (Dados Educacionais)

A arquitetura deste currículo baseia-se na realidade educacional brasileira (estudo *Todos Pela Educação* / Saeb 2025):
* **31,2%** dos estudantes da rede pública concluem o Ensino Médio abaixo do nível básico em Língua Portuguesa.
* Apenas **35,2%** alcançam o nível de aprendizagem considerado adequado.
* *(Nota de contexto: Em Matemática, 58,6% estão abaixo do básico, reforçando a urgência de ferramentas de recomposição de aprendizagem).*

**Diretriz para o Código/Conteúdo:** Evitar jargões linguísticos excessivamente técnicos nos níveis iniciais. Priorizar enunciados claros, contextualizados e progressivos.

---

## 3. Os 7 Conteúdos Indispensáveis (Escopo do Sistema)

Ao criar entidades, tags, categorias ou trilhas de exercícios no sistema, utilize estritamente estes 7 pilares como base:

### 1. Interpretação de Textos *(Eixo Transversal)*
* Identificar a ideia principal do texto.
* Localizar informações explícitas e implícitas.
* Identificar a intenção/objetivo do autor.
* Realizar inferências a partir do contexto.
* Distinguir fatos de opiniões.

### 2. Ortografia
* Escrita correta das palavras de uso frequente.
* Emprego correto de: `S`, `SS`, `C`, `Ç`, `X` e `CH`.
* Emprego correto de: `G` e `J`.
* Regras essenciais de acentuação gráfica.
* Uso prático do hífen.

### 3. Classes Gramaticais *(Foco Funcional)*
* Substantivos.
* Verbos.
* Adjetivos.
* Pronomes.
* Advérbios.
* Preposições e conjunções (foco na ligação entre ideias).

### 4. Construção de Frases e Sintaxe
* Identificação básica de sujeito e predicado.
* Concordância verbal essencial.
* Concordância nominal essencial.
* Regência básica (uso correto de preposições exigidas por verbos/nomes).
* Ordem das palavras e clareza na construção frasal.

### 5. Pontuação
* Ponto final (`.`).
* Vírgula (`,`) em contextos de uso claro e mudança de sentido.
* Dois-pontos (`:`).
* Ponto e vírgula (`;`).
* Pontos de interrogação (`?`) e exclamação (`!`).

### 6. Vocabulário e Semântica
* Sinônimos e antônimos.
* Sentido literal (denotação) e sentido figurado (conotação).
* Polissemia (múltiplos significados).
* Expressões idiomáticas.
* Dedução do significado das palavras pelo contexto.

### 7. Produção Textual e Redação
* Estruturação e construção de parágrafos.
* Coerência e coesão textual.
* Organização lógica de ideias.
* Estrutura básica: Introdução, Desenvolvimento e Conclusão.
* Práticas de revisão e reescrita de textos.

---

## 4. Arquitetura de Progressão (Etapas Pedagógicas)

Ao modelar o banco de dados de trilhas, níveis de dificuldade ou algoritmos de recomendação do EduQuiz, estruture a jornada do aluno em **3 etapas**:

| Etapa | Nível | Conteúdos Prioritários | Regra Transversal |
| :--- | :--- | :--- | :--- |
| **1. Fundamental** | Base | Ortografia, Pontuação e Vocabulário | + Interpretação básica em todos os quizzes |
| **2. Intermediária** | Estrutura | Classes Gramaticais, Sintaxe e Interpretação | + Interpretação contextualizada |
| **3. Avançada** | Domínio | Interpretação Complexa, Redação e Argumentação | + Análise crítica e produção |

---

## 5. Diretrizes para o Copilot ao Gerar Código ou Prompts

1. **Geração de Questões (JSON/DB):** Sempre inclua um campo de `texto_apoio` ou `contexto` nas questões, mesmo nas de ortografia ou classes gramaticais, garantindo a transversalidade da interpretação.
2. **Feedback ao Aluno:** Ao gerar mensagens de erro ou dicas (`hint`), explique o *porquê* do uso na comunicação real, evitando citar apenas a nomenclatura gramatical seca.
3. **Escopo Controlado:** Não crie módulos para tópicos fora dos 7 conteúdos indispensáveis (ex: evitar análises morfológicas arcaicas, classificação detalhada de orações subordinadas complexas ou fonologia avançada) a menos que explicitamente solicitado.