# EduQuiz --- Plano de Desenvolvimento para GitHub Copilot

**Versão:** 1.0\
**Prazo-alvo:** 15 dias\
**Produto:** EduQuiz\
**Responsável pelo produto:** usuário\
**Execução técnica:** GitHub Copilot, com revisão e aprovação humana\
**Orçamento previsto:** R\$ 50\
**Hospedagem:** GitHub Pages\
**Arquitetura:** frontend puro, sem backend

------------------------------------------------------------------------

## 1. Objetivo deste documento

Este arquivo é a referência de execução do MVP do EduQuiz. O GitHub
Copilot deve seguir as tarefas, restrições, regras pedagógicas e
critérios de aceite descritos aqui.

O Copilot pode propor melhorias técnicas, mas não pode alterar decisões
de produto por conta própria. Quando encontrar uma ambiguidade, deve
parar, explicar o problema e pedir uma decisão antes de implementar.

O desenvolvimento será feito em etapas. Ao final de cada dia, o Copilot
deve apresentar:

1.  Arquivos criados ou modificados.
2.  O que foi implementado.
3.  Como testar.
4.  Resultado dos testes executados.
5.  Limitações ou decisões pendentes.
6.  Próxima etapa recomendada.

**Não considerar uma tarefa concluída apenas porque o código foi
gerado.** A conclusão depende de revisão, execução e testes.

------------------------------------------------------------------------

## 2. Visão do produto

O EduQuiz é um produto educacional independente, irmão do EduEstudos.
Pode compartilhar identidade visual e personagens, mas deve possuir
código, estrutura e publicação próprios.

### Público e objetivo

-   Público inicial: crianças de 8 a 12 anos.
-   Objetivo: ensinar e reforçar conteúdos escolares por meio de
    quizzes.
-   Disciplinas iniciais: Português, Matemática e Ciências.
-   Experiência: simples, organizada, motivadora e adequada à faixa
    etária.
-   Prioridade: aprendizagem e compreensão, não competição ou
    recompensas.

### Escopo de conteúdo

  Conteúdo                             Quantidade
  ---------------------------------- ------------
  Disciplinas                                   3
  Capítulos por disciplina                      2
  Questões principais por capítulo             10
  Questões principais                          60
  Questões alternativas                        60
  Questões diagnósticas                         9
  **Total previsto**                      **129**

Todas as questões serão de múltipla escolha.

As questões devem ser organizadas por disciplina, capítulo, objetivo
pedagógico, dificuldade e identificador estável. O Copilot não deve
inventar nem publicar conteúdo pedagógico como se tivesse sido revisado
por professores. Use dados de demonstração claramente identificados
enquanto o conteúdo definitivo não estiver disponível.

------------------------------------------------------------------------

## 3. Restrições técnicas obrigatórias

1.  Usar HTML, CSS e JavaScript.
2.  Não criar backend, API própria, banco de dados remoto ou
    autenticação.
3.  Publicar pelo GitHub Pages.
4.  Persistir o progresso localmente com `localStorage`.
5.  Implementar exportação e importação de backup JSON.
6.  Não coletar nome completo, endereço, telefone, e-mail ou outros
    dados pessoais identificáveis das crianças.
7.  Não adicionar dependências externas sem explicar a necessidade e
    obter aprovação.
8.  Manter o projeto compatível com computadores, tablets e celulares.
9.  Não inserir segredos, tokens ou credenciais no repositório.
10. Não afirmar que o progresso está sincronizado entre dispositivos. O
    MVP não possui sincronização em nuvem.
11. Não afirmar que o sistema funciona offline por completo sem
    implementar e testar uma estratégia de cache apropriada.
12. Manter separação clara entre interface, regras pedagógicas,
    persistência e dados.

### Antes de modificar o repositório

-   Inspecionar a estrutura atual.
-   Identificar arquivos e funcionalidades existentes.
-   Não apagar, substituir ou renomear arquivos sem autorização.
-   Apresentar uma proposta de estrutura antes de mudanças grandes.
-   Preservar o histórico Git.

------------------------------------------------------------------------

## 4. Regras pedagógicas aprovadas

### 4.1 Diagnóstico inicial

-   Deve ser realizado uma vez por disciplina.
-   Cada diagnóstico contém 3 questões.
-   Resultado:
    -   0 ou 1 acerto: dificuldade inicial fácil.
    -   2 acertos: dificuldade inicial média.
    -   3 acertos: dificuldade inicial difícil.
-   O diagnóstico não deve ser confundido com uma avaliação oficial de
    capítulo.
-   Acertos no diagnóstico concedem 5 XP por questão, uma única vez.

### 4.2 Adaptação de dificuldade

A adaptação considera uma janela das últimas 5 respostas válidas:

-   Abaixo de 50%: reduzir a dificuldade.
-   De 50% a 79%: manter a dificuldade.
-   80% ou mais: aumentar a dificuldade.
-   Exigir pelo menos 3 novas respostas antes de permitir outro ajuste.

O motor adaptativo deve ser implementado em módulo independente e
testável. Deve haver tratamento explícito para histórico insuficiente,
ausência de questões de determinada dificuldade e limites mínimo e
máximo.

Não alterar essas regras sem autorização.

### 4.3 Organização e desbloqueio dos capítulos

-   Os capítulos são sequenciais dentro de cada disciplina.
-   O próximo capítulo só é liberado após aprovação no capítulo
    anterior.
-   A aprovação exige pelo menos 70% na primeira avaliação oficial.
-   Se a criança não atingir 70%, deve receber orientação de revisão e
    acesso à recuperação prevista.
-   A interface deve diferenciar capítulo bloqueado, disponível, em
    andamento, aprovado e pendente.

### 4.4 Recuperação

-   Cada capítulo permite somente uma tentativa de recuperação.
-   A recuperação utiliza questões alternativas equivalentes às questões
    principais em objetivo pedagógico e dificuldade.
-   Se a criança não alcançar 70% na recuperação, o capítulo permanece
    pendente.
-   Não criar tentativas extras, repetição ilimitada de recuperação ou
    aprovação automática.
-   Registrar separadamente a avaliação inicial e a recuperação.
-   A criança deve conseguir entender o que precisa revisar, sem
    linguagem punitiva.

### 4.5 Explicações e revisão

-   Após uma resposta incorreta, mostrar explicação curta e adequada à
    idade.
-   A explicação deve apresentar o raciocínio correto em linguagem
    simples.
-   Permitir que a criança revise conteúdos e erros.
-   A prática não deve ser confundida com avaliação oficial.
-   Questões de prática não podem alterar indevidamente o resultado de
    aprovação.

### 4.6 Categorias de atividade

Manter registros separados para:

1.  Prática.
2.  Avaliação oficial.
3.  Recuperação.
4.  Diagnóstico.

Cada registro deve conter identificador da questão, resposta
selecionada, resultado, categoria da atividade e data/hora local do
registro, evitando dados pessoais.

------------------------------------------------------------------------

## 5. Regras de XP e gamificação

### Valores aprovados

  Evento                                           XP
  -------------------------------- ------------------
  Questão principal correta                         5
  Questão alternativa correta        5, uma única vez
  Questão diagnóstica correta        5, uma única vez
  Conclusão de capítulo aprovado                   20

-   Existem 8 níveis.
-   Cada nível exige mais XP que o anterior.
-   O sistema não pode conceder XP duplicado.
-   A conclusão dos seis capítulos concede a medalha final prevista.
-   O nível do jogador não bloqueia o acesso ao conteúdo.
-   A gamificação é secundária à aprendizagem.

### Regra de integridade

-   Calcular XP a partir do histórico válido de eventos, não confiar
    apenas em um total salvo.
-   Cada evento que concede XP deve ter identificador único e regra
    explícita de concessão.
-   Repetir uma questão já recompensada não pode gerar XP novamente.
-   Questão alternativa correta concede XP apenas na primeira concessão
    válida.
-   O bônus de capítulo só pode ser concedido uma vez por capítulo
    aprovado.
-   Importação de backup deve validar eventos e evitar duplicações.

### Ponto pendente: faixas dos 8 níveis

Os limites numéricos de XP de cada nível ainda precisam de aprovação do
responsável pelo produto. Não inventar os limites. Criar configuração
centralizada e deixar a tabela claramente marcada como pendente até
receber os valores aprovados.

### Desativação da gamificação

Quando a gamificação for desativada:

-   Ocultar XP, níveis, medalhas e recompensas da interface.
-   Continuar registrando o progresso pedagógico.
-   Não apagar o histórico.
-   Não interromper avaliações, diagnósticos ou desbloqueios.

------------------------------------------------------------------------

## 6. Cronômetro e pausas

-   Cronômetro padrão: 60 segundos por questão.
-   Deve permitir ajuste ou desativação.
-   Ao chegar a zero, a criança pode continuar sem penalidade.
-   A pausa salva o estado da atividade.
-   Ao retornar de uma pausa, o cronômetro reinicia em 60 segundos.
-   A pausa não reduz XP nem gera penalidade.
-   Não usar o cronômetro como mecanismo de punição.

------------------------------------------------------------------------

## 7. Interface, acessibilidade e experiência

### Diretrizes visuais

-   Interface limpa, com poucos elementos simultâneos.
-   Uma questão por tela.
-   Indicador claro de progresso.
-   Possibilidade de revisar questões anteriores quando a atividade
    permitir.
-   Mapa visual simples dos capítulos.
-   Barra de progresso e mensagens discretas de incentivo.
-   Animações discretas.
-   Sons opcionais.
-   Controles grandes e adequados a toque.
-   Texto legível e linguagem apropriada para 8 a 12 anos.

### Personalização sensorial aprovada

Manter opções de acessibilidade já aprovadas, incluindo:

-   Sons opcionais.
-   Animações discretas e possibilidade de reduzir estímulos.
-   Ajustes de apresentação e conforto visual.
-   Interface com poucos estímulos.

Não substituir essas decisões por uma interface única e sem ajustes. Não
afirmar conformidade formal com padrões de acessibilidade sem realizar
avaliação correspondente.

### Responsividade

A experiência deve ser utilizável em:

-   Computadores.
-   Tablets.
-   Celulares.

Todos têm a mesma prioridade. Testar tamanhos de tela e interação por
mouse e toque.

------------------------------------------------------------------------

## 8. Persistência e backup

### LocalStorage

-   Salvar progresso de forma consistente.
-   Tratar ausência de dados, dados corrompidos e falhas de gravação.
-   Evitar sobrescrever dados válidos por estado vazio.
-   Versionar o formato dos dados.
-   Manter funções de persistência isoladas da interface.

### Exportação JSON

-   Permitir exportar o progresso para arquivo JSON.
-   Incluir versão do formato e dados necessários à restauração.
-   Não incluir dados pessoais identificáveis.

### Importação JSON

Antes de importar:

1.  Verificar se o arquivo é JSON válido.
2.  Verificar versão e estrutura esperadas.
3.  Validar tipos, identificadores e referências.
4.  Rejeitar dados incompatíveis ou malformados com mensagem
    compreensível.
5.  Verificar duplicidade de eventos e concessões de XP.
6.  Recalcular XP a partir do histórico validado.
7.  Não substituir o progresso atual sem confirmação explícita.
8.  Preservar ou permitir exportar o estado atual antes da substituição.

A importação não deve executar código contido no arquivo. Tratar o
conteúdo importado como dado não confiável.

------------------------------------------------------------------------

## 9. Arquitetura sugerida

O Copilot deve primeiro inspecionar o repositório e propor a estrutura
final. Uma estrutura possível:

``` text
eduquiz/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   ├── icons/
│   └── audio/
├── css/
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── config/
│   │   └── settings.js
│   ├── data/
│   │   ├── questions.js
│   │   └── chapters.js
│   ├── engine/
│   │   ├── quiz-engine.js
│   │   ├── diagnostic-engine.js
│   │   ├── adaptive-difficulty.js
│   │   ├── assessment-engine.js
│   │   └── recovery-engine.js
│   ├── progress/
│   │   ├── xp-engine.js
│   │   ├── level-engine.js
│   │   └── unlock-engine.js
│   ├── storage/
│   │   ├── storage.js
│   │   ├── backup-export.js
│   │   └── backup-import.js
│   └── ui/
│       ├── navigation.js
│       ├── screens.js
│       ├── accessibility.js
│       └── timer.js
└── tests/
    ├── unit/
    └── integration/
```

Esta estrutura é uma proposta, não uma autorização para criar todos os
arquivos sem necessidade. Evitar fragmentação excessiva e manter módulos
pequenos, claros e testáveis.

------------------------------------------------------------------------

# 10. Plano de execução em 15 dias

## Dia 1 --- Inspeção e fundação

**Objetivo:** entender o repositório e preparar uma base segura.

Tarefas: - Inspecionar todos os arquivos existentes. - Identificar o
estado atual do projeto. - Propor arquitetura e explicar
responsabilidades. - Confirmar configuração do GitHub Pages. - Criar ou
revisar README. - Definir convenções de nomes e organização. - Criar uma
página inicial mínima, somente após aprovação da estrutura.

Critérios de aceite: - Projeto abre localmente. - Página inicial
funciona no navegador. - GitHub Pages pode publicar a versão inicial. -
Nenhum arquivo existente foi removido sem autorização.

## Dia 2 --- Estrutura visual e navegação

**Objetivo:** criar a experiência principal.

Tarefas: - Tela inicial. - Seleção de disciplina. - Mapa de capítulos. -
Tela de questão. - Indicadores de progresso. - Navegação entre telas. -
Layout responsivo inicial.

Critérios de aceite: - É possível navegar entre telas. - Interface
funciona em computador, tablet e celular. - Estados bloqueado,
disponível e concluído são visualmente distintos.

## Dia 3 --- Motor básico de quiz

**Objetivo:** responder e corrigir questões.

Tarefas: - Definir modelo de dados da questão. - Carregar questões a
partir de dados separados da interface. - Exibir alternativas. -
Registrar resposta. - Mostrar resultado e explicação. - Permitir avançar
e revisar quando permitido.

Critérios de aceite: - Questões de demonstração funcionam. - Respostas
são corrigidas corretamente. - Não há dependência de backend. - O
conteúdo de demonstração está identificado como provisório.

## Dia 4 --- Diagnóstico e dificuldade inicial

**Objetivo:** implementar o diagnóstico por disciplina.

Tarefas: - Aplicar 3 questões diagnósticas por disciplina. - Calcular
resultado. - Definir dificuldade inicial conforme as regras. - Registrar
diagnóstico uma única vez por disciplina. - Criar testes para os quatro
cenários de resultado.

Critérios de aceite: - 0--1 acerto define fácil. - 2 acertos define
média. - 3 acertos define difícil. - Reabrir o aplicativo não concede
novamente os XP do diagnóstico.

## Dia 5 --- Dificuldade adaptativa

**Objetivo:** adaptar a dificuldade sem oscilações excessivas.

Tarefas: - Implementar janela das últimas 5 respostas válidas. - Aplicar
os limites de percentual aprovados. - Exigir 3 novas respostas antes de
outro ajuste. - Tratar histórico insuficiente e limites de
dificuldade. - Registrar quando e por que a dificuldade mudou.

Critérios de aceite: - Todos os limites são testados. - Prática e
avaliação são tratadas conforme as regras definidas. - O algoritmo não
altera a dificuldade repetidamente com a mesma resposta.

## Dia 6 --- Avaliação e recuperação

**Objetivo:** implementar aprovação de capítulo.

Tarefas: - Criar avaliação oficial. - Calcular percentual. - Aprovar com
70% ou mais. - Abaixo de 70%, oferecer revisão e uma recuperação. - Usar
questões alternativas equivalentes. - Manter capítulo pendente se a
recuperação também ficar abaixo de 70%. - Registrar avaliação inicial e
recuperação separadamente.

Critérios de aceite: - Não existe segunda recuperação. - Não existe
aprovação automática. - Capítulo seguinte só é liberado após
aprovação. - O histórico distingue avaliação e recuperação.

## Dia 7 --- XP, níveis e desbloqueios

**Objetivo:** integrar progressão e recompensas.

Tarefas: - Implementar eventos de XP. - Impedir duplicação. -
Implementar bônus de capítulo. - Implementar medalha de conclusão. -
Criar oito níveis usando configuração central. - Aguardar aprovação dos
limites numéricos antes de fixá-los. - Implementar opção de ocultar
gamificação.

Critérios de aceite: - XP é calculado a partir de eventos válidos. -
Repetições não concedem XP duplicado. - Ocultar gamificação não apaga
progresso pedagógico. - Níveis não bloqueiam conteúdo.

## Dia 8 --- Salvamento local

**Objetivo:** persistir o progresso.

Tarefas: - Implementar camada LocalStorage. - Definir versão do formato
de dados. - Salvar respostas, progresso, diagnósticos e preferências. -
Tratar dados corrompidos e erros de gravação. - Testar recarga e
reabertura do navegador.

Critérios de aceite: - Progresso permanece após recarregar. - Falhas são
comunicadas sem apagar silenciosamente dados válidos. - Dados são
isolados da camada visual.

## Dia 9 --- Backup JSON

**Objetivo:** permitir cópia e restauração segura.

Tarefas: - Implementar exportação JSON. - Implementar importação JSON. -
Validar formato, versão, tipos e identificadores. - Detectar
duplicações. - Recalcular XP. - Pedir confirmação antes de substituir
dados atuais. - Testar arquivos inválidos e versões incompatíveis.

Critérios de aceite: - Exportar e reimportar restaura um estado
válido. - Arquivo inválido não corrompe o progresso atual. - O usuário
recebe mensagens claras.

## Dia 10 --- Cronômetro e acessibilidade

**Objetivo:** finalizar a experiência de uso.

Tarefas: - Cronômetro de 60 segundos. - Ajuste ou desativação. - Ao
zerar, permitir continuar sem penalidade. - Ao pausar, salvar estado. -
Ao retornar, reiniciar em 60 segundos. - Sons opcionais. - Ajustes de
conforto visual e redução de estímulos. - Revisar tamanho de texto,
contraste, foco e controles.

Critérios de aceite: - Nenhuma penalidade por tempo esgotado ou pausa. -
Preferências persistem localmente. - Interface permanece utilizável sem
som.

## Dia 11 --- Integração do conteúdo

**Objetivo:** preparar as 129 questões.

Tarefas: - Organizar 3 disciplinas e 6 capítulos. - Inserir 60 questões
principais. - Inserir 60 alternativas. - Inserir 9 diagnósticos. -
Associar objetivos pedagógicos, dificuldade e explicações. - Validar
identificadores únicos. - Sinalizar conteúdo que aguarda revisão de
professor.

Critérios de aceite: - Quantidades e associações conferidas
automaticamente. - Nenhuma questão sem resposta correta definida
internamente. - Questões alternativas correspondem aos objetivos das
principais. - Conteúdo não revisado não é apresentado como aprovado.

## Dia 12 --- Revisão técnica e testes automatizados

**Objetivo:** testar as regras centrais.

Tarefas: - Criar testes com Node.js Test Runner. - Testar diagnóstico. -
Testar adaptação. - Testar aprovação e recuperação. - Testar XP e
níveis. - Testar persistência e backup. - Corrigir falhas encontradas.

Critérios de aceite: - Testes essenciais aprovados. - Casos-limite
documentados. - Nenhuma falha crítica conhecida nas regras centrais.

## Dia 13 --- Testes de interface e regressão

**Objetivo:** testar o produto como usuário.

Tarefas: - Testar fluxos com Playwright quando viável. - Testar
navegação completa. - Testar tamanhos de tela. - Testar mouse e toque. -
Testar atualização e retorno ao aplicativo. - Testar
importação/exportação. - Executar regressão após correções.

Critérios de aceite: - Fluxos principais funcionam. - Não há bloqueios
críticos de navegação. - Não há regressões conhecidas nas regras
pedagógicas.

## Dia 14 --- Validação pedagógica e com usuários

**Objetivo:** verificar clareza e adequação.

Tarefas: - Solicitar revisão de professores. - Realizar testes de
usabilidade com crianças somente com autorização dos responsáveis e
supervisão apropriada. - Obter feedback de famílias. - Observar se as
instruções são compreendidas. - Registrar dificuldades sem coletar dados
pessoais desnecessários. - Classificar feedback por gravidade, impacto
pedagógico, frequência e esforço.

Critérios de aceite: - Conteúdo revisado por pessoa qualificada. -
Feedback registrado e priorizado. - Problemas críticos corrigidos ou
lançamento adiado.

## Dia 15 --- Auditoria final e publicação

**Objetivo:** decidir se o MVP está pronto.

Tarefas: - Revisar todos os critérios de aceite. - Confirmar backup e
restauração. - Confirmar comportamento em computadores, tablets e
celulares. - Verificar ausência de dados pessoais desnecessários. -
Corrigir problemas críticos. - Atualizar README com instruções e
limitações. - Publicar no GitHub Pages. - Registrar versão e alterações.

Critérios de aceite: - Nenhum defeito crítico conhecido. - Testes
essenciais aprovados. - Conteúdo revisado. - Backup testado. -
Publicação validada. - Limitações conhecidas documentadas.

Se algum critério crítico não for atendido, não publicar como versão
pronta. Registrar o bloqueio e estender o prazo.

------------------------------------------------------------------------

## 11. Estratégia de testes

Planejar pelo menos 50 casos de teste, cobrindo:

-   Diagnóstico e dificuldade inicial.
-   Janela adaptativa e limites percentuais.
-   Aprovação com exatamente 70%.
-   Resultado abaixo de 70%.
-   Recuperação única.
-   Recuperação abaixo de 70%.
-   Desbloqueio sequencial.
-   XP principal, alternativo, diagnóstico e bônus de capítulo.
-   Prevenção de XP duplicado.
-   Gamificação oculta.
-   Cronômetro ligado, ajustado e desligado.
-   Pausa e reinício em 60 segundos.
-   Salvamento e recuperação de estado.
-   JSON válido, inválido e incompatível.
-   Dados duplicados.
-   Responsividade.
-   Navegação por teclado e toque.

Usar testes unitários para regras e testes de integração para fluxos
completos. Não depender apenas de inspeção visual.

------------------------------------------------------------------------

## 12. As três formas de gestão do projeto

Aplicar estas formas como práticas de gestão durante os 15 dias:

### 1ª Lua Sombria --- Astúcia de Platão

**Finalidade:** validar o problema e evitar construir funcionalidades
sem necessidade.

Aplicação: - Conferir se a necessidade existe. - Considerar evidências,
entrevistas e opiniões de famílias e professores. - Diferenciar opinião
isolada de padrão recorrente. - Não afirmar impacto educacional sem
dados suficientes.

### 3ª Lua Espelhada --- Banquete de Platão

**Finalidade:** transformar feedback em decisões.

Aplicação: - Registrar feedback sem alterar seu sentido. - Agrupar
problemas semelhantes. - Priorizar por gravidade, impacto pedagógico,
frequência e esforço. - Aplicar 80/20 para escolher as correções de
maior impacto. - Não adicionar funcionalidades fora do escopo sem
aprovação.

### 4ª Lua Silenciosa --- Santuário do Hiperfoco

**Finalidade:** proteger foco e qualidade de execução.

Aplicação: - Trabalhar em tarefas pequenas e verificáveis. - Manter uma
entrega principal por etapa. - Reduzir distrações na interface e no
processo de trabalho. - Fazer pausas planejadas. - Não confundir
velocidade de geração de código com conclusão.

------------------------------------------------------------------------

## 13. Regras de colaboração com o responsável pelo produto

O responsável pelo produto toma as decisões finais.

O Copilot deve:

-   Explicar a lógica antes de mudanças arquiteturais relevantes.
-   Preferir código legível a soluções excessivamente sofisticadas.
-   Comentar regras de negócio não óbvias.
-   Não esconder erros com blocos genéricos de `try/catch`.
-   Não remover testes para fazer a suíte passar.
-   Não mudar critérios de aprovação, XP ou recuperação.
-   Não adicionar serviços pagos.
-   Pedir autorização antes de ampliar o escopo.
-   Apresentar diffs pequenos e organizados.
-   Informar exatamente como executar e testar cada entrega.

### Formato de encerramento diário

Ao concluir cada dia, apresentar:

``` text
DIA:
OBJETIVO:
ARQUIVOS CRIADOS:
ARQUIVOS MODIFICADOS:
IMPLEMENTAÇÃO:
TESTES EXECUTADOS:
RESULTADOS:
PENDÊNCIAS:
RISCOS:
PRECISA DE APROVAÇÃO HUMANA?:
PRÓXIMO PASSO:
```

------------------------------------------------------------------------

## 14. Itens que exigem decisão antes da implementação definitiva

Não inventar respostas para estes itens:

1.  Limites exatos de XP dos oito níveis.
2.  Conteúdo definitivo das questões e explicações, sujeito à revisão
    pedagógica.
3.  Identidade visual final e ativos oficiais compartilhados com o
    EduEstudos.
4.  Política final de migração caso a estrutura do JSON mude em versões
    futuras.

O Copilot pode preparar a arquitetura para esses itens, mas deve manter
valores pendentes configuráveis e identificados.

------------------------------------------------------------------------

## 15. Definição de pronto

O MVP só pode ser considerado pronto quando:

-   Todas as funcionalidades essenciais estiverem implementadas.
-   As regras pedagógicas aprovadas estiverem cobertas por testes.
-   Não houver duplicação de XP.
-   A recuperação respeitar o limite de uma tentativa.
-   O progresso local e o backup funcionarem.
-   O layout estiver utilizável nos três tipos de dispositivo.
-   As opções de acessibilidade aprovadas estiverem presentes.
-   O conteúdo tiver revisão pedagógica.
-   Os testes essenciais estiverem aprovados.
-   Não houver falhas críticas conhecidas.
-   A publicação no GitHub Pages tiver sido verificada.

**Regra final:** na dúvida, não invente. Explique, apresente opções e
aguarde aprovação. O objetivo é construir o EduQuiz aprovado pelo
responsável pelo produto, não um produto diferente criado por suposições
do Copilot.
