# EduQuiz

EduQuiz é uma aplicação educacional frontal para crianças de 8 a 12 anos,
com foco inicial em Português, Matemática e Ciências.

O MVP reúne navegação por disciplina e capítulo, prática interativa,
diagnóstico, adaptação de dificuldade, avaliações com recuperação,
progressão, salvamento local e backup JSON. O catálogo contém 129 questões
provisórias, ainda aguardando revisão pedagógica.

O Dia 3 inclui um motor básico de prática separado da interface:

- Dados de demonstração provisórios para Português, Matemática e Ciências.
- Uma questão por disciplina no primeiro capítulo.
- Correção local de acerto e erro.
- Explicação após a resposta.
- Avanço entre questões de demonstração sem salvar progresso.

O Dia 4 inclui o diagnóstico inicial provisório:

- Três questões provisórias por disciplina.
- Resultado 0–1 fácil, 2 média e 3 difícil.
- Registro de acertos do diagnóstico separado da prática e da avaliação.
- Eventos de XP provisórios de 5 pontos por acerto sem duplicação na sessão.
- Registro mantido apenas na sessão atual; persistência completa no Dia 8.

O Dia 5 inclui a adaptação independente de dificuldade:

- Histórico das últimas 5 respostas válidas de prática.
- Ajuste somente após pelo menos 3 respostas novas.
- Limites fácil, médio e difícil.
- Aumento, manutenção ou redução conforme os percentuais aprovados.
- Ausência de questões na dificuldade indicada não altera o nível atual.

O Dia 6 inclui avaliação oficial provisória e recuperação:

- Avaliação inicial registrada separadamente da prática e do diagnóstico.
- Aprovação com 70% ou mais.
- Uma única recuperação após resultado inicial abaixo de 70%.
- Recuperação pendente quando não atingir 70%.
- Próximo capítulo desbloqueado apenas após aprovação.
- Todos os dados desta etapa continuam provisórios e não foram revisados.

O Dia 7 inclui progressão por eventos:

- XP recalculado a partir de eventos válidos sem duplicação.
- Bônus único de 20 XP por capítulo aprovado.
- Oito níveis em configuração central, com limites marcados como pendentes.
- Desbloqueio sequencial sem que níveis bloqueiem conteúdo.
- Medalha final após aprovação dos seis capítulos.
- Opção de ocultar recompensas sem apagar o histórico da sessão.

O Dia 8 inclui salvamento local seguro:

- Formato de progresso versionado.
- Diagnósticos, adaptação, capítulos, preferências e eventos de XP armazenados no navegador.
- Dados ausentes iniciam um estado novo sem aviso de erro.
- Dados corrompidos ou incompatíveis são comunicados e preservados sem substituição silenciosa.
- Falhas de leitura ou gravação são informadas na interface.
- Persistência isolada da interface em `js/storage/storage.js`.

O Dia 9 inclui backup JSON seguro:

- Exportação do progresso para arquivo local.
- Importação com validação de JSON, versão e referências.
- Rejeição de eventos duplicados ou XP incompatível.
- Cálculo do XP a partir dos eventos válidos.
- Confirmação explícita antes de substituir o progresso.

O Dia 10 inclui cronômetro e personalização sensorial:

- Cronômetro padrão de 60 segundos por questão.
- Ajustes de 30, 60, 120 segundos ou cronômetro desativado.
- Tempo esgotado não gera penalidade ou perda de XP.
- Pausa salva o estado do cronômetro e o retorno reinicia em 60 segundos.
- Sons opcionais e desligados por padrão.
- Opções de reduzir animações, aumentar texto e melhorar contraste.
- Tema claro/escuro com preferência salva localmente e incluída no backup.
- Preferências persistidas localmente junto ao progresso.

O Dia 11 prepara o catálogo completo em modo provisório:

- 60 questões principais, 10 por capítulo.
- 60 questões alternativas equivalentes em objetivo e dificuldade.
- 9 questões diagnósticas.
- Identificadores estáveis e distribuição fácil/médio/difícil.
- Status explícito de revisão pedagógica pendente.
- Nenhuma questão provisória é apresentada como revisada ou definitiva.

O Dia 12 cobre regras centrais com testes automatizados usando o Node.js
Test Runner:

- Diagnóstico e XP concedido uma única vez.
- Limites da adaptação, janela de cinco respostas e histórico insuficiente.
- Aprovação em 70%, recuperação única e registro separado das tentativas.
- XP, desbloqueio sequencial e medalha final.
- Persistência, preferências e validação de backups.
- Casos-limite como resposta inválida, progresso corrompido, versão
  incompatível, evento duplicado e referência de disciplina inválida.

Execute os testes na pasta do projeto:

```powershell
node --test tests/unit/*.test.js
```

O Dia 13 validou os fluxos de interface com Playwright:

- Navegação entre início, disciplinas, capítulos e prática, incluindo retorno.
- Diagnóstico concluído uma vez, com resultado e progresso preservados após recarregar.
- Avaliação inicial, recuperação, desbloqueio do capítulo seguinte e contador de progresso.
- Geração e importação de backup JSON, rejeitando arquivo inválido sem perder o progresso.
- Layouts de 390, 768 e 1280 pixels; navegação por mouse e toque simulado.
- Preferências de texto e cronômetro mantidas após recarregar.

O Dia 14 registrou o feedback pedagógico recebido:

- Em 11/12/2026, o responsável pelo projeto informou que seus professores
  gostaram dos projetos, analisaram o trabalho e disseram que está correto.
- Feedback positivo, sem problemas relatados; foi compartilhado uma vez.
- O relato não especifica se todas as 129 questões foram revisadas uma a uma.
  Por isso, o banco permanece marcado como provisório até confirmar o alcance
  da revisão.
- Não foram relatados feedback de famílias nem testes com crianças; nenhuma
  sessão com menores foi iniciada.
- A auditoria ampla do banco de questões e os testes mais aprofundados do MVP
  foram iniciados na rodada técnica abaixo; a revisão de conteúdo por item
  continua pendente de confirmação.

## Auditoria técnica aprofundada com Playwright

Fluxos e limites verificados no navegador:

- Diagnósticos com 0, 1, 2 e 3 acertos: dificuldade e salvamento corretos.
- Avaliação com 70% aprova; com 60% oferece recuperação.
- Recuperação com 70% aprova; com 60% encerra a tentativa e mantém o capítulo pendente.
- A nota da avaliação inicial e a da recuperação continuam separadas após recarregar.
- Prática e avaliação compartilham o mesmo identificador de questão para impedir XP duplicado; recuperação tem concessão única por alternativa.
- Aprovação dos seis capítulos: 60 eventos principais, 6 bônus e medalha final; sem erros de JavaScript.
- Importação rejeita histórico de avaliação incoerente e preserva o progresso existente.
- Viewports entre 320 e 1920 px, com texto ampliado; o overflow horizontal encontrado em 320 px foi corrigido.
- Navegação por teclado, pausa do cronômetro e persistência de preferências testadas.

Auditoria estrutural do catálogo no navegador:

- 60 questões principais, 60 alternativas, 9 diagnósticas, 60 avaliações e 60 recuperações.
- 249 identificadores únicos nas entradas e cópias usadas por atividade.
- Alternativas e avaliações mantêm referências ao conteúdo de origem, objetivo e dificuldade.
- Uma pergunta de Matemática teve o enunciado corrigido para “Quantos minutos tem uma hora?”; duas alternativas de Português tiveram problemas de redação corrigidos.
- As questões diagnósticas ainda não têm explicações individuais. O conteúdo segue provisório; não foi feita validação semântica professor-por-professor de todas as 129 questões.

Correções técnicas encontradas nesta rodada:

- Código de dificuldade do diagnóstico não era compatível com o motor adaptativo.
- Histórico da avaliação inicial podia perder a nota ao retomar a recuperação depois de recarregar.
- XP de avaliações não compartilhava a referência estável das questões da prática.
- Progresso local e backups aceitavam históricos de avaliação incoerentes, que podiam travar a recuperação.
- Texto ampliado causava rolagem horizontal em telas de 320 px.

Regressão final: `node --test tests/unit/*.test.js` — **56 testes aprovados**.

O catálogo pedagógico permanece provisório e precisa de revisão por
confirmação do alcance da revisão antes de ser considerado conteúdo definitivo.

## Executar localmente

Abra o arquivo `index.html` diretamente no navegador ou execute um servidor
HTTP simples na pasta do projeto.

Exemplo com Python:

```powershell
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Publicação

O projeto está preparado para uso em hospedagem estática, como GitHub Pages.
A configuração da publicação deverá ser confirmada no repositório antes da
primeira publicação.

## Restrições

- HTML, CSS e JavaScript sem backend.
- Nenhuma dependência externa.
- Progresso salvo localmente com `localStorage`; não há sincronização entre dispositivos.
- Conteúdo definitivo e identidade visual oficial ainda dependem de
  aprovação.