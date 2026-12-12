(function (root, factory) {
  const data = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = data;
  }
  root.EduQuizData = data;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const main = [];
  const alternatives = [];
  const diagnostics = [];

  function addPair(spec) {
    const index = main.filter((item) => item.disciplineId === spec.disciplineId).length + 1;
    const mainId = `pt-${spec.disciplineId}-${spec.chapter}-${index}-main`;
    const prefix = spec.disciplineId;
    const mainItem = {
      id: prefix === "portugues" ? `demo-pt-${index}` :
          prefix === "matematica" ? `demo-mat-${index}` :
          `demo-cien-${index}`,
      disciplineId: spec.disciplineId,
      chapterNumber: spec.chapter,
      category: "practice",
      status: "provisional",
      difficulty: spec.difficulty,
      objective: spec.objective,
      context: spec.context,
      statement: spec.statement,
      options: spec.options,
      correctAnswerIndex: spec.correctAnswerIndex,
      explanation: spec.explanation,
      reviewStatus: "pending-professor"
    };
    const alternativeItem = {
      id: `${mainItem.id}-alternative`,
      disciplineId: spec.disciplineId,
      chapterNumber: spec.chapter,
      category: "recovery",
      status: "provisional",
      difficulty: spec.difficulty,
      objective: spec.objective,
      context: spec.alternative.context,
      statement: spec.alternative.statement,
      options: spec.alternative.options,
      correctAnswerIndex: spec.alternative.correctAnswerIndex,
      explanation: spec.alternative.explanation,
      reviewStatus: "pending-professor"
    };
    main.push(mainItem);
    alternatives.push(alternativeItem);
  }

  function questionPair(chapter, difficulty, objective, context, statement, options, correct, explanation, altContext, altStatement, altOptions, altCorrect, altExplanation) {
    return {
      chapter,
      difficulty,
      objective,
      context,
      statement,
      options,
      correctAnswerIndex: correct,
      explanation,
      alternative: {
        context: altContext,
        statement: altStatement,
        options: altOptions,
        correctAnswerIndex: altCorrect,
        explanation: altExplanation
      }
    };
  }

  [
    questionPair(1, "easy", "identificar ideia principal", "Texto: Bia cuida do jardim da escola.", "Qual é a ideia principal?", ["Bia cuida do jardim", "Bia não gosta da escola", "Bia dorme no jardim"], 0, "A ideia principal é a ação central: Bia cuida do jardim.", "Texto: Ana separa o lixo da casa.", "Qual é a ideia principal?", ["Ana separa o lixo", "Ana vende brinquedos", "Ana planta estrelas"], 0, "A ideia central é separar o lixo."),
    questionPair(1, "easy", "localizar informação explícita", "João chegou às 8 horas.", "A que horas João chegou?", ["7 horas", "8 horas", "9 horas"], 1, "O texto informa diretamente que João chegou às 8 horas.", "Lia encontrou o livro azul.", "Que cor tinha o livro?", ["Verde", "Azul", "Amarelo"], 1, "A frase informa que o livro era azul."),
    questionPair(1, "easy", "identificar substantivo", "A menina abriu a porta.", "Qual palavra é o substantivo?", ["menina", "abriu", "rapidamente"], 0, "\"Menina\" nomeia uma pessoa.", "O pássaro voou sobre a praça.", "Qual palavra é o substantivo?", ["voou", "sobre", "pássaro"], 2, "\"Pássaro\" nomeia um animal."),
    questionPair(1, "medium", "emprego de substantivos", "Na festa, havia bolas, doces e músicas.", "Qual palavra nomeia um objeto?", ["Festa", "Bolas", "Havia"], 1, "\"Bolas\" nomeia objetos.", "Na biblioteca, há livros e computadores.", "Qual palavra nomeia um objeto?", ["Biblioteca", "livros", "há"], 1, "\"Livros\" nomeia objetos."),
    questionPair(1, "medium", "sinônimo", "A palavra \"feliz\" pode indicar alegria.", "Qual é um sinônimo de feliz?", ["Contente", "Triste", "Cansado"], 0, "Contente tem sentido parecido com feliz.", "A palavra \"rápido\" indica pouca demora.", "Qual é um sinônimo de rápido?", ["Devagar", "Lento", "Veloz"], 2, "Veloz tem sentido parecido com rápido."),
    questionPair(1, "medium", "ortografia com c ou ç", "Escolha a escrita correta.", "Qual palavra está correta?", ["coração", "coraçaum", "corassão"], 0, "Coração usa ç na escrita.", "Escolha a escrita correta.", "Qual palavra está correta?", ["maça", "maçã", "massa"], 1, "Maçã usa ç."),
    questionPair(1, "medium", "pontuação", "A frase termina uma informação completa.", "Qual sinal usa-se ao final?", ["Ponto final", "Dois-pontos", "Ponto de interrogação"], 0, "O ponto final termina uma afirmação.", "Uma pergunta precisa de qual sinal?", "Qual sinal termina a pergunta?", ["Ponto final", "Ponto de interrogação", "Ponto e vírgula"], 1, "Uma pergunta termina com ponto de interrogação."),
    questionPair(1, "hard", "inferência", "Lucas levou guarda-chuva e encontrou o céu nublado.", "O que provavelmente aconteceu?", ["Vai chover", "Está nevando", "Há incêndio"], 0, "Guarda-chuva e céu nublado indicam possibilidade de chuva.", "Marta colocou casaco e viu sua respiração formar uma nuvem no ar frio.", "O que provavelmente aconteceu?", ["Está muito quente", "Está frio", "Não há vento"], 1, "Usar casaco e ver a respiração formar uma nuvem sugerem baixa temperatura."),
    questionPair(1, "hard", "sentido literal", "A expressão \"quebrar a cabeça\" pode não indicar dor.", "Em \"Ele quebrou a cabeça tentando resolver\", o sentido é:", ["Pensar muito", "Machucar a cabeça", "Quebrar um objeto"], 0, "A expressão indica esforço mental.", "Em \"A tarefa caiu como uma luva\", o sentido é:", "O que a expressão indica?", ["Serviu perfeitamente", "Choveu luva", "Caiu no chão"], 0, "A expressão indica que algo se encaixou bem."),
    questionPair(1, "hard", "distinguir fato e opinião", "\"O céu está azul\" pode ser observado.", "Qual frase é um fato?", ["O céu é o mais bonito", "O céu está azul", "Azul é a melhor cor"], 1, "O céu azul pode ser observado diretamente.", "Qual frase apresenta opinião?", "Qual frase mostra julgamento pessoal?", ["A aula começa às 8h", "A aula é divertida", "A porta é branca"], 1, "\"Divertida\" expressa julgamento."),
    questionPair(2, "easy", "identificar verbo", "Crianças brincam no parque.", "Qual palavra indica ação?", ["Crianças", "brincam", "parque"], 1, "\"Brincam\" indica a ação.", "O gato dorme no sofá.", "Qual palavra indica ação?", ["gato", "dorme", "sofá"], 1, "\"Dorme\" indica a ação."),
    questionPair(2, "easy", "identificar adjetivo", "O cachorro pequeno correu.", "Qual palavra descreve o cachorro?", ["pequeno", "correu", "cachorro"], 0, "\"Pequeno\" descreve o cachorro.", "A maçã vermelha estava doce.", "Qual palavra descreve a maçã?", ["vermelha", "estava", "doce"], 0, "\"Vermelha\" descreve a maçã."),
    questionPair(2, "easy", "pronome", "Marina chegou. Ela trouxe um caderno.", "O que \"Ela\" substitui?", ["O caderno", "Marina", "A escola"], 1, "\"Ela\" substitui Marina.", "Pedro saiu. Ele fechou a porta.", "O que \"Ele\" substitui?", ["A porta", "Pedro", "A rua"], 1, "\"Ele\" substitui Pedro."),
    questionPair(2, "medium", "concordância verbal", "Escolha a frase correta.", "Qual concorda corretamente?", ["Os alunos canta", "Os alunos cantam", "O aluno cantam"], 1, "Com \"alunos\", o verbo fica no plural.", "Escolha a frase correta.", "Qual concorda corretamente?", ["A menina corre", "As menina corre", "As meninas corre"], 0, "\"Menina\" no singular combina com \"corre\"."),
    questionPair(2, "medium", "concordância nominal", "Escolha a frase correta.", "Qual concorda corretamente?", ["Os menino feliz", "Os meninos felizes", "O meninos feliz"], 1, "Substantivo e adjetivo ficam no plural.", "Escolha a frase correta.", "Qual concorda corretamente?", ["As casas pequeno", "A casa pequena", "As casa pequena"], 1, "\"Casa\" e \"pequena\" ficam no singular feminino."),
    questionPair(2, "medium", "sujeito", "Na frase \"O gato dorme\", quem realiza a ação?", "Quem realiza a ação na frase?", ["O gato", "Dorme", "Nenhum"], 0, "O sujeito é \"o gato\".", "Na frase \"As crianças estudam\", quem realiza a ação?", "Quem realiza a ação na alternativa?", ["Estudam", "As crianças", "Nenhum"], 1, "O sujeito é \"as crianças\"."),
    questionPair(2, "medium", "interpretação de texto", "Texto: Caio perdeu o ônibus, mas chegou a tempo com ajuda.", "Qual foi o problema?", ["Caio perdeu o ônibus", "Caio ganhou um prêmio", "Caio encontrou um tesouro"], 0, "A informação explícita é que Caio perdeu o ônibus.", "Texto: Mara esqueceu o caderno, mas recebeu ajuda.", "Qual foi o problema?", ["Mara esqueceu o caderno", "Mara ganhou um prêmio", "Mara abriu uma loja"], 0, "A frase informa que Mara esqueceu o caderno."),
    questionPair(2, "hard", "coerência", "As frases devem seguir uma ordem lógica.", "Qual ideia vem depois: \"A chuva começou. ___\"", ["Todos abriram os guarda-chuvas.", "Todos fizeram a lição.", "A lua sumiu."], 0, "Abrir guarda-chuvas é consequência possível da chuva.", "Qual ideia vem depois: \"O despertador tocou. ___\"", "Qual ideia continua a sequência?", ["João acordou.", "João fechou o livro.", "João apaga a luz."], 0, "Acordar é consequência possível do despertador."),
    questionPair(2, "hard", "conjunção", "Ana estudou, ___ passou na prova.", "Qual palavra completa a frase?", ["então", "mas", "porque"], 0, "\"Então\" mostra consequência.", "Chovia muito, ___ a turma entrou.", "Qual palavra completa a frase?", ["portanto", "embora", "pois"], 0, "\"Portanto\" indica consequência."),
    questionPair(2, "hard", "vírgula", "Para separar itens em uma enumeração, usamos:", "Qual sinal separa itens?", ["Vírgula", "Apenas ponto final", "Nenhum sinal"], 0, "A vírgula separa itens em uma enumeração.", "Em uma enumeração de frutas, usamos:", "Qual sinal separa os nomes?", ["Apenas espaço", "Vírgula", "Ponto de interrogação"], 1, "A vírgula separa nomes de frutas.")
  ].forEach((item) => addPair({ disciplineId: "portugues", ...item }));

  [
    questionPair(1, "easy", "valor posicional", "No número 25, o 2 ocupa a posição das dezenas.", "Quanto vale o 2 em 25?", ["2", "20", "200"], 1, "O 2 vale 20 por ocupar a ordem das dezenas.", "No número 42, o 4 ocupa a posição das dezenas.", "Quanto vale o 4 em 42?", ["4", "40", "400"], 1, "O 4 vale 40 por ocupar a ordem das dezenas."),
    questionPair(1, "easy", "adição", "Lia tinha 6 lápis e ganhou 3.", "Quantos lápis ela tem agora?", ["8", "9", "10"], 1, "Somamos 6 + 3 = 9.", "Rui tinha 4 figurinhas e ganhou 5.", "Quantas figurinhas ele tem?", ["9", "8", "10"], 0, "Somamos 4 + 5 = 9."),
    questionPair(1, "easy", "subtração", "Uma caixa tinha 12 livros e foram retirados 5.", "Quantos restaram?", ["7", "8", "17"], 0, "Calculamos 12 - 5 = 7.", "Uma cesta tinha 10 maçãs e foram retiradas 3.", "Quantas restaram?", ["6", "7", "13"], 1, "Calculamos 10 - 3 = 7."),
    questionPair(1, "easy", "comparação", "Compare 15 e 12.", "Qual número é maior?", ["12", "15", "Igual"], 1, "15 é maior que 12.", "Compare 24 e 29.", "Qual número é maior?", ["24", "29", "Igual"], 1, "29 é maior que 24."),
    questionPair(1, "medium", "multiplicação", "Uma caixa possui 4 pacotes com 3 balas.", "Quantas balas há?", ["7", "12", "14"], 1, "Multiplicamos 4 × 3 = 12.", "Cada prateleira tem 5 livros e há 3 prateleiras.", "Quantos livros há?", ["8", "15", "25"], 1, "Multiplicamos 5 × 3 = 15."),
    questionPair(1, "medium", "divisão", "12 lápis serão divididos igualmente entre 3 crianças.", "Quantos lápis cada uma recebe?", ["3", "4", "5"], 1, "Calculamos 12 ÷ 3 = 4.", "18 balas serão divididas entre 6 amigos.", "Quantas balas cada um recebe?", ["2", "3", "4"], 1, "Calculamos 18 ÷ 6 = 3."),
    questionPair(1, "medium", "tabuada", "Calcule 6 × 7.", "Qual é o resultado?", ["42", "36", "48"], 0, "Na tabuada do 6, 6 × 7 = 42.", "Calcule 8 × 4.", "Qual é o resultado?", ["24", "32", "36"], 1, "Na tabuada do 8, 8 × 4 = 32."),
    questionPair(1, "medium", "divisão com resto", "Dividimos 10 por 4.", "Qual é o resto?", ["1", "2", "3"], 1, "10 = 4 × 2 + 2.", "Dividimos 14 por 5.", "Qual é o resto?", ["1", "4", "9"], 1, "14 = 5 × 2 + 4."),
    questionPair(1, "hard", "frações", "Uma pizza foi dividida em 4 partes iguais.", "Quanto representa uma parte?", ["1/2", "1/4", "1/8"], 1, "Uma parte entre quatro é 1/4.", "Uma barra foi dividida em 2 partes iguais.", "Quanto representa uma parte?", ["1/2", "1/3", "1/4"], 0, "Uma parte entre duas é 1/2."),
    questionPair(1, "hard", "números decimais", "O produto custa R$ 2,50.", "Qual parte representa os centavos?", ["2", "50", "250"], 1, "Os dois algarismos após a vírgula representam os centavos.", "Uma régua mostra 1,5 metro.", "Quanto representa a parte após a vírgula?", ["5 décimos", "5 metros", "5 unidades"], 0, "Na notação decimal, 5 décimos aparecem após a vírgula."),
    questionPair(2, "easy", "dinheiro", "Uma moeda vale R$ 1,00.", "Quanto valem 4 moedas?", ["R$ 3,00", "R$ 4,00", "R$ 5,00"], 1, "Quatro moedas de R$ 1,00 valem R$ 4,00.", "Um caderno custa R$ 5,00 e você paga R$ 10,00.", "Qual é o troco?", ["R$ 5,00", "R$ 10,00", "R$ 15,00"], 0, "O troco é R$ 10,00 - R$ 5,00 = R$ 5,00."),
    questionPair(2, "easy", "tempo", "Uma aula começa às 14h.", "Quantos minutos tem uma hora?", ["60 minutos", "30 minutos", "90 minutos"], 0, "Uma hora tem 60 minutos.", "Uma partida dura meia hora.", "Quantos minutos ela dura?", ["30", "60", "90"], 0, "Meia hora corresponde a 30 minutos."),
    questionPair(2, "easy", "geometria", "Uma figura tem 4 lados iguais.", "Qual figura pode ser?", ["Quadrado", "Triângulo", "Círculo"], 0, "O quadrado tem quatro lados iguais.", "Uma figura tem três lados.", "Qual é o nome dela?", ["Triângulo", "Quadrado", "Retângulo"], 0, "A figura de três lados é o triângulo."),
    questionPair(2, "medium", "problema com duas operações", "Joana comprou 3 pacotes de 4 lápis e deu 2.", "Quantos sobraram?", ["10", "12", "14"], 0, "3 × 4 = 12 e 12 - 2 = 10.", "Pedro comprou 2 caixas com 5 maçãs e comeu 3.", "Quantas sobraram?", ["7", "10", "13"], 0, "2 × 5 = 10 e 10 - 3 = 7."),
    questionPair(2, "medium", "perímetro", "Um quadrado tem lados de 3 cm.", "Qual é o perímetro?", ["6 cm", "9 cm", "12 cm"], 2, "Somamos 3 + 3 + 3 + 3 = 12 cm.", "Um retângulo tem lados de 4 cm e 2 cm.", "Qual é o perímetro?", ["12 cm", "8 cm", "6 cm"], 0, "Somamos 4 + 2 + 4 + 2 = 12 cm."),
    questionPair(2, "medium", "tabela", "Em uma tabela, 5 alunos escolheram azul.", "Quantos escolheram azul?", ["3", "5", "8"], 1, "A tabela indica 5 escolhas.", "Em uma tabela, 7 alunos escolheram verde.", "Quantos escolheram verde?", ["7", "5", "2"], 0, "A tabela indica 7 escolhas."),
    questionPair(2, "medium", "medidas", "Uma fita tem 100 cm.", "Quantos metros ela tem?", ["1 metro", "10 metros", "100 metros"], 0, "100 cm equivalem a 1 metro.", "Uma garrafa tem 1 litro.", "Quantos mililitros ela tem?", ["100", "500", "1000"], 2, "1 litro equivale a 1000 mililitros."),
    questionPair(2, "hard", "porcentagem", "50% de 20 significa metade.", "Quanto é 50% de 20?", ["10", "15", "20"], 0, "Metade de 20 é 10.", "25% de 40 representa um quarto.", "Quanto é 25% de 40?", ["10", "20", "30"], 0, "Um quarto de 40 é 10."),
    questionPair(2, "hard", "área", "Um quadrado tem lado de 3 cm.", "Qual é a área?", ["6 cm²", "9 cm²", "12 cm²"], 1, "A área é 3 × 3 = 9 cm².", "Um retângulo tem 4 cm por 2 cm.", "Qual é a área?", ["6 cm²", "8 cm²", "12 cm²"], 1, "A área é 4 × 2 = 8 cm²."),
    questionPair(2, "hard", "gráfico", "Um gráfico mostra 8 alunos preferindo futebol.", "Quantos preferem futebol?", ["8", "6", "10"], 0, "O gráfico indica 8 alunos.", "Um gráfico mostra 12 alunos preferindo leitura.", "Quantos preferem leitura?", ["12", "9", "15"], 0, "O gráfico indica 12 alunos.")
  ].forEach((item) => addPair({ disciplineId: "matematica", ...item }));

  [
    questionPair(1, "easy", "diferença entre vírus e bactérias", "Vírus e bactérias são tipos diferentes de microrganismos.", "Qual opção descreve um vírus?", ["É sempre uma célula", "Pode precisar de outro organismo para se reproduzir", "É uma planta"], 1, "Vírus não são células completas e dependem de organismos para se reproduzir.", "Bactérias podem viver em vários ambientes.", "Qual é uma característica possível das bactérias?", ["São todas animais", "Podem ser encontradas no ambiente", "São plantas grandes"], 1, "Bactérias são microrganismos encontrados em diversos ambientes."),
    questionPair(1, "easy", "vacinas", "Vacinas ajudam o corpo a se preparar contra doenças.", "Para que servem as vacinas?", ["Prevenir doenças", "Curar todos os ferimentos", "Aumentar a altura"], 0, "Vacinas ajudam na prevenção de algumas doenças.", "Vacinas estimulam o sistema de defesa.", "O que elas ajudam o corpo a fazer?", ["Reconhecer agentes causadores", "Criar tamanho maior", "Parar de respirar"], 0, "Vacinas ajudam o sistema de defesa a reconhecer agentes."),
    questionPair(1, "easy", "higiene", "Lavar as mãos ajuda a remover sujeiras.", "Quando é importante lavar as mãos?", ["Antes de comer", "Durante o sono", "Só no aniversário"], 0, "Lavar as mãos antes de comer ajuda a evitar doenças.", "Escovar os dentes cuida da boca.", "Qual prática ajuda a cuidar da boca?", ["Com regularidade", "Nunca", "Uma vez por ano"], 0, "Escovação regular protege os dentes."),
    questionPair(1, "medium", "doenças virais", "Gripe é causada por vírus.", "Antibióticos tratam a gripe?", ["Não", "Sim", "Sempre"], 0, "Antibióticos combatem bactérias, não vírus.", "Resfriado pode ter causa viral.", "Antibióticos são a resposta adequada para todo vírus?", ["Não", "Sim", "Sempre"], 0, "Antibióticos não tratam doenças virais."),
    questionPair(1, "medium", "higiene pessoal", "A higiene ajuda a prevenir doenças.", "Qual ação faz parte dela?", ["Tomar banho", "Misturar produtos", "Deixar ferida aberta"], 0, "Tomar banho faz parte da higiene pessoal.", "Qual ação ajuda a cuidar da boca?", "Qual ação é adequada?", ["Escovar os dentes", "Usar produto de limpeza", "Não beber água"], 0, "Escovar os dentes ajuda a cuidar da boca."),
    questionPair(1, "easy", "estados físicos da água", "A água pode aparecer em diferentes estados.", "Em qual estado está a água congelada?", ["Sólido", "Gasoso", "Líquido"], 0, "A água congelada está no estado sólido.", "No vapor, a água está em qual estado?", "Em qual estado está o vapor?", ["Líquido", "Sólido", "Gasoso"], 2, "O vapor é água no estado gasoso."),
    questionPair(1, "medium", "mudanças de estado", "Ao aquecer gelo, ele pode virar líquido.", "Como chamamos essa mudança?", ["Fusão", "Condensação", "Evaporação"], 0, "Fusão é a passagem do sólido para líquido.", "Ao aquecer água líquida, ela pode virar vapor.", "Como chamamos essa mudança?", ["Evaporação", "Fusão", "Congelamento"], 0, "Evaporação é passagem do líquido para gasoso."),
    questionPair(1, "hard", "segurança com produtos", "Misturar produtos de limpeza pode produzir gases perigosos.", "O que devemos fazer?", ["Seguir os rótulos e pedir ajuda adulta", "Misturar várias embalagens", "Experimentar cheirando"], 0, "Nunca misture produtos e peça ajuda ao adulto.", "Produtos possuem sinais de perigo.", "Como devemos agir?", ["Ler rótulo e evitar misturas", "Misturar para testar", "Deixar aberto perto de crianças"], 0, "Ler rótulos e não misturar produtos é mais seguro."),
    questionPair(1, "hard", "consumo de energia", "Equipamentos podem gastar energia mesmo em modo ligado.", "Qual atitude ajuda a economizar?", ["Desligar ao sair", "Deixar tudo ligado", "Aumentar o brilho"], 0, "Desligar equipamentos ajuda a economizar energia.", "Luz natural pode iluminar ambientes.", "Qual atitude ajuda?", ["Usar a luz natural quando possível", "Acender todas as lâmpadas", "Deixar portas fechadas"], 0, "Aproveitar luz natural pode reduzir consumo."),
    questionPair(1, "medium", "reciclagem", "Materiais podem ser separados.", "Qual material pode ser reciclado quando apropriado?", ["Plástico limpo", "Restos misturados", "Vidro quebrado solto"], 0, "Plásticos limpos podem seguir reciclagem adequada.", "Papel limpo pode ser reaproveitado.", "O que ajuda a reciclagem?", ["Separar o lixo", "Misturar resíduos perigosos", "Queimar papel"], 0, "Separar resíduos facilita a reciclagem."),
    questionPair(2, "easy", "rotação da Terra", "A Terra gira em torno de seu próprio eixo.", "Como chamamos esse movimento?", ["Rotação", "Translação", "Orbitamento"], 0, "Rotação é o giro da Terra em torno de si.", "O giro diário da Terra causa alternância.", "Que movimento causa dia e noite?", ["Rotação", "Congelamento", "Evaporação"], 0, "A rotação da Terra está relacionada ao dia e à noite."),
    questionPair(2, "easy", "fases da Lua", "A Lua muda sua aparência ao longo do ciclo.", "Como chamamos uma fase cheia?", ["Lua cheia", "Lua invisível", "Lua quente"], 0, "A Lua cheia aparece com seu disco iluminado visível.", "Quando quase não vemos a Lua, pode ser:", "Qual fase deixa a Lua pouco visível?", ["Lua nova", "Lua verde", "Lua líquida"], 0, "Na Lua nova ela fica pouco visível."),
    questionPair(2, "easy", "clima e tempo", "Tempo atmosférico descreve o momento atual.", "Qual é um exemplo?", ["Chuva agora", "Clima tropical durante décadas", "Tipo de solo"], 0, "Chuva agora representa o tempo atmosférico.", "Clima representa padrões ao longo do tempo.", "Qual é um exemplo de clima?", ["Verão seco em uma região", "Uma chuva em 10 minutos", "Uma nuvem isolada"], 0, "Um padrão de verão seco descreve o clima."),
    questionPair(2, "medium", "pontos cardeais", "O Sol nasce aproximadamente no leste.", "Qual ponto fica à direita?", ["Leste", "Sul", "Oeste"], 0, "Leste é um dos pontos cardeais.", "Pontos cardeais ajudam a orientar.", "Qual é o oposto do norte?", ["Sul", "Leste", "Nordeste"], 0, "O sul é oposto ao norte."),
    questionPair(2, "easy", "cadeia alimentar", "Uma planta produz alimento e serve de alimento a herbívoros.", "Quem é produtor?", ["Planta", "Onça", "Fungo"], 0, "A planta produz matéria orgânica por meio da luz.", "Um animal come plantas.", "Como ele é chamado nessa cadeia?", ["Consumidor", "Produtor", "Sol"], 0, "O animal que se alimenta de plantas é consumidor."),
    questionPair(2, "medium", "decomposição", "Fungos ajudam a decompor matéria.", "Qual é o papel dos fungos?", ["Decompor restos", "Produzir luz", "Fabricar pedras"], 0, "Fungos participam da decomposição.", "Decompositores reciclam nutrientes.", "Quem pode ser decompositor?", ["Fungo", "Folha verde viva", "Pedra"], 0, "Fungos podem ser decompositores."),
    questionPair(2, "medium", "polinização", "Insetos podem transportar pólen entre flores.", "Como chamamos esse processo?", ["Polinização", "Evaporação", "Fusão"], 0, "A polinização envolve transporte de pólen.", "Abelhas visitam flores.", "O que elas podem transportar?", ["Pólen", "Areia", "Gelo"], 0, "Abelhas podem transportar pólen."),
    questionPair(2, "medium", "ciclo da água", "A água evapora e depois forma nuvens.", "Qual processo transforma líquido em vapor?", ["Evaporação", "Condensação", "Congelamento"], 0, "Evaporação transforma parte da água em vapor.", "Vapor pode formar gotículas nas nuvens.", "Qual processo forma essas gotículas?", ["Condensação", "Fusão", "Polinização"], 0, "Condensação transforma vapor em gotículas."),
    questionPair(2, "hard", "preservação do solo", "Vegetação ajuda a proteger o solo.", "Qual prática ajuda a preservar?", ["Manter vegetação", "Queimar plantas", "Deixar erosão"], 0, "A vegetação protege o solo contra erosão.", "Solo fértil deve ser protegido.", "Qual prática ajuda?", ["Evitar erosão", "Poluir o solo", "Remover vegetação"], 0, "Evitar erosão ajuda a preservar o solo."),
    questionPair(2, "hard", "relações ecológicas", "Seres vivos dependem uns dos outros.", "Qual exemplo mostra essa relação?", ["Planta fornece alimento e abrigo", "Pedra conversa", "Nuvem come água"], 0, "Plantas podem alimentar e abrigar outros seres.", "Insetos podem ajudar plantas.", "Qual é um exemplo?", ["Polinização", "Evaporação", "Congelamento"], 0, "A polinização é uma relação entre insetos e plantas.")
  ].forEach((item) => addPair({ disciplineId: "ciencias", ...item }));

  const diagnosticTemplates = {
    portugues: [
      ["Qual palavra indica uma ação?", ["Ana", "correu", "escola"], 1],
      ["Qual palavra é um substantivo?", ["bonito", "livro", "lentamente"], 1],
      ["Qual sinal termina uma pergunta?", ["Ponto final", "Ponto de interrogação", "Vírgula"], 1]
    ],
    matematica: [
      ["Quanto vale 3 + 4?", ["6", "7", "8"], 1],
      ["Quantas dezenas há em 25?", ["2", "5", "25"], 0],
      ["Uma caixa tem 3 grupos de 2 objetos. Quantos objetos há?", ["5", "6", "8"], 1]
    ],
    ciencias: [
      ["Em que estado está a água no gelo?", ["Líquido", "Sólido", "Gasoso"], 1],
      ["Qual movimento da Terra causa dia e noite?", ["Rotação", "Evaporação", "Polinização"], 0],
      ["Quem ajuda a decompor restos de plantas?", ["Fungos", "Pedras", "Sol"], 0]
    ]
  };

  Object.entries(diagnosticTemplates).forEach(([disciplineId, templates]) => {
    templates.forEach((template, index) => {
      diagnostics.push({
        id: `demo-${disciplineId.slice(0, 3)}-d${index + 1}`,
        disciplineId,
        category: "diagnostic",
        status: "provisional",
        context: "Questão diagnóstica provisória aguardando revisão pedagógica.",
        statement: template[0],
        options: template[1],
        correctAnswerIndex: template[2],
        reviewStatus: "pending-professor"
      });
    });
  });

  const assessments = [];
  const recoveryAssessments = [];
  main.forEach((item) => {
    assessments.push({
      id: item.id.replace("-main", "").replace("demo-", "demo-assessment-"),
      sourceQuestionId: item.id,
      disciplineId: item.disciplineId,
      chapterNumber: item.chapterNumber,
      category: "assessment",
      status: "provisional",
      statement: item.statement,
      context: item.context,
      options: item.options,
      correctAnswerIndex: item.correctAnswerIndex,
      explanation: item.explanation,
      objective: item.objective,
      difficulty: item.difficulty,
      reviewStatus: "pending-professor"
    });
  });
  alternatives.forEach((item) => {
    recoveryAssessments.push({
      id: item.id.replace("-alternative", "-recovery"),
      sourceQuestionId: item.id,
      disciplineId: item.disciplineId,
      chapterNumber: item.chapterNumber,
      category: "recovery",
      status: "provisional",
      statement: item.statement,
      context: item.context,
      options: item.options,
      correctAnswerIndex: item.correctAnswerIndex,
      explanation: item.explanation,
      objective: item.objective,
      difficulty: item.difficulty,
      reviewStatus: "pending-professor"
    });
  });

  return {
    questions: main,
    alternatives,
    diagnostics,
    assessments,
    recoveryAssessments
  };
});
