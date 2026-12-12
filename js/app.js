"use strict";

const disciplines = [
  {
    id: "portugues",
    name: "Português",
    symbol: "Aa",
    descriptor: "Leitura e escrita"
  },
  {
    id: "matematica",
    name: "Matemática",
    symbol: "π",
    descriptor: "Números e desafios"
  },
  {
    id: "ciencias",
    name: "Ciências",
    symbol: "✳",
    descriptor: "Curiosidade científica"
  }
];

const DIFFICULTY_LABELS = {
  easy: "fácil",
  medium: "média",
  hard: "difícil"
};

const screens = {
  home: document.getElementById("home-screen"),
  disciplines: document.getElementById("disciplines-screen"),
  chapters: document.getElementById("chapters-screen"),
  question: document.getElementById("question-screen"),
  diagnostic: document.getElementById("diagnostic-screen")
  ,
  assessment: document.getElementById("assessment-screen")
};

const backButton = document.querySelector('[data-action="back"]');
const disciplineGrid = document.getElementById("discipline-grid");
const chapterList = document.getElementById("chapter-list");
const chaptersDiscipline = document.getElementById("chapters-discipline");
const progressLabel = document.getElementById("progress-label");
const progressFill = document.getElementById("progress-fill");

let currentScreen = "home";
let selectedDiscipline = null;
let navigationHistory = [];
let quizEngine = null;
let activePracticeQuestions = [];
let currentPracticeChapter = 1;
let diagnosticEngine = null;
let activeDiagnosticQuestions = [];
let diagnosticAnswers = [];
let diagnosticPosition = 0;
const completedDiagnostics = new Set();
const diagnosticResults = new Map();
const adaptiveStates = new Map();
const chapterStates = new Map();
const xpEngine = new EduQuizXpEngine();
const levelEngine = new EduQuizLevelEngine();
const unlockEngine = new EduQuizUnlockEngine();
let gamificationEnabled = true;
let assessmentMode = "initial";
let assessmentEngine = null;
let activeAssessmentQuestions = [];
let assessmentAnswers = [];
let assessmentPosition = 0;
let activityTimer = null;
let preferences = {
  timerDuration: "60",
  textSize: "normal",
  reduceMotion: false,
  highContrast: false,
  soundEnabled: false,
  theme: "light",
  pausedTimerRemaining: null
};

const storageLoad = EduQuizStorage.load(window.localStorage);

function setStorageStatus(message, isError = false) {
  const status = document.getElementById("storage-status");
  status.textContent = message;
  status.classList.toggle("is-error", isError);
}

function restoreProgress() {
  if (!storageLoad.ok) {
    setStorageStatus(storageLoad.reason, true);
  } else if (storageLoad.reason) {
    setStorageStatus("Novo progresso iniciado.");
  } else {
    setStorageStatus("Progresso local restaurado.");
  }

  const state = storageLoad.state;

  gamificationEnabled = state.gamificationEnabled;
  setGamificationEnabled(gamificationEnabled, false);
  if (state.preferences) {
    preferences = { ...preferences, ...state.preferences };
  }
  applyPreferences();

  state.xpEvents.forEach((event) => xpEngine.addEvent(event));

  state.diagnostics.forEach((diagnostic) => {
    completedDiagnostics.add(diagnostic.disciplineId);
    diagnosticResults.set(
      diagnostic.disciplineId,
      {
        difficulty: diagnostic.difficulty,
        correctCount: diagnostic.correctCount
      }
    );
  });

  state.adaptive.forEach((adaptive) => {
    const adaptiveState = new EduQuizAdaptiveDifficulty(adaptive.difficulty);
    adaptiveState.restoreState(
      adaptive.difficulty,
      adaptive.history,
      adaptive.newResponses
    );
    adaptiveStates.set(adaptive.disciplineId, adaptiveState);
  });

  state.chapters.forEach((chapter) => {
    chapterStates.set(chapter.key, {
      initialAttemptUsed: chapter.initialAttemptUsed,
      recoveryAttemptUsed: chapter.recoveryAttemptUsed,
      approved: chapter.approved,
      history: chapter.history
    });

    const match = chapter.key.match(/^(.+):chapter:(\d+)$/);
    if (match && chapter.approved) {
      unlockEngine.approveChapter(match[1], Number(match[2]));
    }
  });

  updateGamificationSummary();
}

function createProgressSnapshot() {
  const diagnostics = Array.from(diagnosticResults.entries()).map(
    ([disciplineId, result]) => ({
      disciplineId,
      difficulty: result.difficulty,
      correctCount: result.correctCount
    })
  );

  const adaptive = Array.from(adaptiveStates.entries()).map(
    ([disciplineId, state]) => ({
      disciplineId,
      difficulty: state.getDifficulty(),
      history: state.getHistory(),
      newResponses: state.getNewResponseCount()
    })
  );

  const chapters = Array.from(chapterStates.entries()).map(
    ([key, state]) => ({
      key,
      initialAttemptUsed: state.initialAttemptUsed,
      recoveryAttemptUsed: state.recoveryAttemptUsed,
      approved: state.approved,
      history: state.history
    })
  );

  return {
    version: EduQuizStorage.FORMAT_VERSION,
    diagnostics,
    adaptive,
    chapters,
    xpEvents: xpEngine.getEvents(),
    gamificationEnabled,
    preferences
  };
}

function persistProgress() {
  const result = EduQuizStorage.save(
    window.localStorage,
    createProgressSnapshot()
  );
  setStorageStatus(
    result.ok ? "Progresso salvo neste dispositivo." : result.reason,
    !result.ok
  );
  return result.ok;
}

function applyPreferences() {
  setSegmentedPreference(
    "timer-duration",
    preferences.timerDuration
  );
  setSegmentedPreference(
    "text-size",
    preferences.textSize
  );
  document.getElementById("reduce-motion").checked = preferences.reduceMotion;
  document.getElementById("high-contrast").checked = preferences.highContrast;
  document.getElementById("sound-enabled").checked = preferences.soundEnabled;
  document.documentElement.dataset.theme = preferences.theme;
  const themeToggle = document.getElementById("theme-toggle");
  const isDark = preferences.theme === "dark";
  themeToggle.setAttribute(
    "aria-label",
    `Ativar tema ${isDark ? "claro" : "escuro"}`
  );
  themeToggle.title = `Ativar tema ${isDark ? "claro" : "escuro"}`;
  themeToggle.querySelector(".theme-toggle__icon").textContent =
    isDark ? "☀" : "☾";
  themeToggle.querySelector(".header-button__text").textContent =
    `Tema ${isDark ? "claro" : "escuro"}`;

  document.documentElement.classList.toggle(
    "large-text",
    preferences.textSize === "large"
  );
  document.body.classList.toggle(
    "reduce-motion",
    preferences.reduceMotion
  );
  document.body.classList.toggle(
    "high-contrast",
    preferences.highContrast
  );
}

function setSegmentedPreference(controlId, value) {
  const control = document.getElementById(controlId);
  if (!control) return;

  control.querySelectorAll("[data-value]").forEach((button) => {
    const isActive = button.dataset.value === value;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-checked", String(isActive));
  });
}

function startActivityTimer() {
  if (activityTimer) {
    activityTimer.stop();
  }

  const displayId =
    currentScreen === "diagnostic"
      ? "diagnostic-timer"
      : currentScreen === "assessment"
        ? "assessment-timer"
        : currentScreen === "question"
          ? "practice-timer"
          : null;

  if (!displayId) {
    activityTimer = null;
    return;
  }

  const display = document.getElementById(displayId);
  if (preferences.timerDuration === "off") {
    display.textContent = "Cronômetro desativado";
    activityTimer = null;
    return;
  }

  activityTimer = new EduQuizTimer(
    (remaining) => {
      if (remaining === null) {
        display.textContent = "Cronômetro desativado";
      } else {
        display.textContent = `${remaining} segundos`;
      }
    },
    () => {
      display.textContent = "Tempo esgotado — continue";
    }
  );
  activityTimer.start(Number(preferences.timerDuration));
}

function toggleActivityPause(button) {
  if (!activityTimer) {
    return;
  }

  if (activityTimer.isPaused()) {
    const remaining = activityTimer.resume();
    preferences.pausedTimerRemaining = null;
    button.textContent = "Pausar";
    persistProgress();
  } else {
    const remaining = activityTimer.pause();
    preferences.pausedTimerRemaining = remaining;
    button.textContent = "Continuar";
    persistProgress();
  }
}

function exportProgress() {
  const snapshot = createProgressSnapshot();
  try {
    EduQuizBackupExport.downloadJson(snapshot, undefined, document, URL);
    setStorageStatus("Backup exportado como arquivo JSON.");
  } catch (error) {
    setStorageStatus("Não foi possível exportar o backup.", true);
  }
}

async function importProgress(file) {
  if (!file) {
    return;
  }

  let text;
  try {
    text = await file.text();
  } catch (error) {
    setStorageStatus("Não foi possível ler o arquivo selecionado.", true);
    return;
  }

  const result = EduQuizBackupImport.parseJson(text);
  if (!result.ok) {
    setStorageStatus(result.reason, true);
    return;
  }

  const confirmed = window.confirm(
    `Backup válido: ${result.totalXp} XP recalculados. ` +
    "Deseja substituir o progresso atual? O estado atual pode ser exportado antes."
  );
  if (!confirmed) {
    setStorageStatus("Importação cancelada. O progresso atual foi preservado.");
    return;
  }

  const saveResult = EduQuizStorage.save(window.localStorage, result.state);
  if (!saveResult.ok) {
    setStorageStatus(saveResult.reason, true);
    return;
  }

  setStorageStatus("Backup importado. Recarregue a página para aplicar o progresso.");
  window.location.reload();
}

function showScreen(screenName) {
  if (activityTimer && screenName !== "question" &&
      screenName !== "diagnostic" && screenName !== "assessment") {
    activityTimer.stop();
  }

  Object.entries(screens).forEach(([name, screen]) => {
    const isActive = name === screenName;
    screen.hidden = !isActive;
    screen.classList.toggle("is-active", isActive);
  });

  currentScreen = screenName;
  backButton.hidden = screenName === "home";
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (
    screenName === "question" ||
    screenName === "diagnostic" ||
    screenName === "assessment"
  ) {
    startActivityTimer();
  }
}

function openDisciplines() {
  navigationHistory = [];
  showScreen("disciplines");
}

function openChapters(discipline) {
  selectedDiscipline = discipline;
  navigationHistory.push("disciplines");
  chaptersDiscipline.textContent = discipline.name;
  updateDiagnosticButton();
  renderChapters();
  showScreen("chapters");
}

function updateDiagnosticButton() {
  const diagnosticButton = document.getElementById("diagnostic-button");
  if (!selectedDiscipline) {
    diagnosticButton.disabled = true;
    return;
  }

  const isCompleted = completedDiagnostics.has(selectedDiscipline.id);
  diagnosticButton.disabled = isCompleted;
  diagnosticButton.textContent = isCompleted
    ? "Diagnóstico concluído nesta sessão"
    : "Fazer diagnóstico";
}

function renderDisciplines() {
  disciplineGrid.replaceChildren();

  disciplines.forEach((discipline, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `discipline-card discipline-card--${discipline.id}`;
    button.dataset.disciplineId = discipline.id;
    button.dataset.magnetic = "true";
    button.innerHTML = `
      <span class="discipline-card__number">0${index + 1}</span>
      <span class="discipline-card__illustration" aria-hidden="true">${discipline.symbol}</span>
      <span class="discipline-card__copy">
        <strong>${discipline.name}</strong>
        <span>${discipline.descriptor}</span>
        <span class="discipline-card__link">Ver mapa de capítulos <b aria-hidden="true">↗</b></span>
      </span>
    `;
    button.addEventListener("click", () => openChapters(discipline));
    disciplineGrid.append(button);
  });
}

function renderChapters() {
  chapterList.replaceChildren();
  const approvedCount = [1, 2].filter((chapterNumber) =>
    chapterStates.get(`${selectedDiscipline.id}:chapter:${chapterNumber}`)
      ?.approved
  ).length;
  progressLabel.textContent = `${approvedCount} de 2 capítulos aprovados`;
  progressFill.style.width = `${approvedCount * 50}%`;

  [1, 2].forEach((chapterNumber) => {
    const card = document.createElement("article");
    const chapterKey = `${selectedDiscipline.id}:chapter:${chapterNumber}`;
    const chapterState = chapterStates.get(chapterKey);
    const isBlocked = !unlockEngine.isChapterUnlocked(
      selectedDiscipline.id,
      chapterNumber
    );
    const isApproved = chapterState?.approved === true;
    const isPending = Boolean(chapterState) && !isApproved;
    card.className = `chapter-card${isBlocked ? " is-blocked" : ""}`;
    card.classList.toggle("is-approved", isApproved);
    card.classList.toggle("is-pending", isPending);

    let status = "Disponível";
    if (isBlocked) status = "Bloqueado";
    if (isApproved) status = "Aprovado";
    if (isPending) status = "Pendente";

    card.innerHTML = `
      <div class="chapter-card__number">${chapterNumber}</div>
      <div>
        <strong>Capítulo ${chapterNumber}</strong>
        <span class="chapter-status">${status}</span>
      </div>
      <div class="chapter-actions">
        <button class="chapter-action" type="button" ${isBlocked ? "disabled" : ""}>
          ${isBlocked ? "Concluir capítulo anterior" : isApproved ? "Revisar prática" : "Abrir prévia"}
        </button>
        <button
          class="chapter-assessment"
          type="button"
          ${isBlocked || isApproved || chapterState?.recoveryAttemptUsed ? "disabled" : ""}
        >
          ${isApproved ? "Capítulo aprovado" : chapterState?.initialAttemptUsed ? chapterState.recoveryAttemptUsed ? "Tentativa encerrada" : "Fazer recuperação" : "Fazer avaliação"}
        </button>
      </div>
    `;

    if (!isBlocked) {
      card.querySelector(".chapter-action").addEventListener("click", () => {
        openQuestionPreview(chapterNumber);
      });
      card.querySelector(".chapter-assessment").addEventListener("click", () => {
        openAssessment(chapterNumber);
      });
    }

    chapterList.append(card);
  });
}

function openQuestionPreview(chapterNumber) {
  currentPracticeChapter = chapterNumber;
  if (!adaptiveStates.has(selectedDiscipline.id)) {
    const initialDifficulty =
      diagnosticResults.get(selectedDiscipline.id)?.difficulty || "easy";
    adaptiveStates.set(
      selectedDiscipline.id,
      new EduQuizAdaptiveDifficulty(initialDifficulty)
    );
  }

  const currentDifficulty = adaptiveStates
    .get(selectedDiscipline.id)
    .getDifficulty();
  activePracticeQuestions = EduQuizData.questions.filter((question) =>
    question.disciplineId === selectedDiscipline.id &&
    question.chapterNumber === chapterNumber &&
    question.category === "practice" &&
    question.difficulty === currentDifficulty
  );

  if (activePracticeQuestions.length === 0) {
    activePracticeQuestions = EduQuizData.questions.filter((question) =>
      question.disciplineId === selectedDiscipline.id &&
      question.chapterNumber === chapterNumber &&
      question.category === "practice"
    );
  }

  quizEngine = activePracticeQuestions.length
    ? new EduQuizQuizEngine(activePracticeQuestions)
    : null;

  navigationHistory.push("chapters");
  showScreen("question");
  renderQuestion();
}

function renderQuestion() {
  const questionTitle = document.getElementById("question-title");
  const questionCopy = document.getElementById("question-copy");
  const questionCategory = document.getElementById("question-category");
  const questionProgress = document.getElementById("question-progress");
  const answerList = document.querySelector(".answer-list");

  if (!quizEngine) {
    questionCategory.textContent = "Prática provisória";
    questionProgress.textContent = "Sem questão";
    questionTitle.textContent = "Conteúdo em preparação";
    questionCopy.textContent =
      "Ainda não há uma questão de demonstração disponível para este capítulo.";
    answerList.replaceChildren();
    return;
  }

  const question = quizEngine.getCurrentQuestion();
  const position = quizEngine.getPosition();
  const total = quizEngine.getLength();

  questionCategory.textContent = "Prática provisória — não revisada";
  if (question.difficulty) {
    questionCategory.textContent +=
      ` — dificuldade ${DIFFICULTY_LABELS[question.difficulty]}`;
  }
  questionProgress.textContent = `Questão ${position + 1} de ${total}`;
  questionTitle.textContent = question.statement;
  questionCopy.textContent =
    question.context || "Leia com atenção e escolha uma alternativa.";
  answerList.replaceChildren();

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.dataset.answerIndex = String(optionIndex);
    button.addEventListener("click", () => submitAnswer(optionIndex));
    answerList.append(button);
  });
}

function submitAnswer(answerIndex) {
  if (!quizEngine) {
    return;
  }

  const result = quizEngine.submitAnswer(answerIndex);
  if (!result) {
    return;
  }

  const answerList = document.querySelector(".answer-list");
  const questionCopy = document.getElementById("question-copy");

  Array.from(answerList.querySelectorAll("button")).forEach((button, index) => {
    button.disabled = true;
    button.classList.toggle("is-correct", index === result.correctAnswerIndex);
    button.classList.toggle("is-selected", index === answerIndex);
  });

  questionCopy.textContent = result.isCorrect
    ? `Resposta correta. ${result.explanation}`
    : `Resposta incorreta. ${result.explanation}`;

  if (result.isCorrect) {
    xpEngine.addMainQuestionCorrect(
      quizEngine.getCurrentQuestion().id
    );
    updateGamificationSummary();
  }

  const adaptiveState = adaptiveStates.get(selectedDiscipline.id);
  if (adaptiveState) {
    const availableDifficulties = EduQuizData.questions
      .filter((question) =>
        question.disciplineId === selectedDiscipline.id &&
        question.chapterNumber === quizEngine.getCurrentQuestion().chapterNumber &&
        question.category === "practice"
      )
      .map((question) => question.difficulty);

    const adaptation = adaptiveState.recordResponse(
      result.isCorrect,
      availableDifficulties
    );
    questionCopy.textContent +=
      ` Dificuldade atual: ${adaptiveState.getDifficulty()}.`;
    if (adaptation.changed) {
      questionCopy.textContent +=
        ` ${adaptation.reason}.`;
    } else if (adaptation.reason) {
      questionCopy.textContent += ` ${adaptation.reason}.`;
    }
  }
  persistProgress();

  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "primary-button quiz-next-button";
  nextButton.textContent = quizEngine.hasNext()
    ? "Próxima questão"
    : "Voltar ao mapa";
  nextButton.addEventListener("click", () => {
    if (quizEngine.next()) {
      if (activityTimer) activityTimer.stop();
      renderQuestion();
      startActivityTimer();
    } else {
      showScreen("chapters");
      navigationHistory = [];
    }
  });
  answerList.append(nextButton);
}

function openDiagnostic() {
  if (!selectedDiscipline || completedDiagnostics.has(selectedDiscipline.id)) {
    return;
  }

  activeDiagnosticQuestions = EduQuizData.diagnostics.filter(
    (question) => question.disciplineId === selectedDiscipline.id
  );

  if (activeDiagnosticQuestions.length !== 3) {
    return;
  }

  diagnosticEngine = new EduQuizDiagnosticEngine(activeDiagnosticQuestions);
  diagnosticAnswers = [];
  diagnosticPosition = 0;
  navigationHistory.push("chapters");
  showScreen("diagnostic");
  renderDiagnosticQuestion();
}

function renderDiagnosticQuestion() {
  const question = activeDiagnosticQuestions[diagnosticPosition];
  const title = document.getElementById("diagnostic-title");
  const copy = document.getElementById("diagnostic-copy");
  const progress = document.getElementById("diagnostic-progress");
  const answerList = document.getElementById("diagnostic-answer-list");
  const result = document.getElementById("diagnostic-result");

  result.hidden = true;
  progress.textContent =
    `Questão ${diagnosticPosition + 1} de ${activeDiagnosticQuestions.length}`;
  title.textContent = question.statement;
  copy.textContent = question.context || "Escolha uma alternativa.";
  answerList.replaceChildren();

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => submitDiagnosticAnswer(optionIndex));
    answerList.append(button);
  });
}

function submitDiagnosticAnswer(answerIndex) {
  const question = activeDiagnosticQuestions[diagnosticPosition];
  diagnosticAnswers.push(answerIndex);

  const answerList = document.getElementById("diagnostic-answer-list");
  Array.from(answerList.querySelectorAll("button")).forEach((button, index) => {
    button.disabled = true;
    button.classList.toggle(
      "is-correct",
      index === question.correctAnswerIndex
    );
  });

  if (diagnosticPosition < activeDiagnosticQuestions.length - 1) {
    diagnosticPosition += 1;
    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "primary-button quiz-next-button";
    nextButton.textContent = "Próxima questão";
    nextButton.addEventListener("click", () => {
      if (activityTimer) activityTimer.stop();
      renderDiagnosticQuestion();
      startActivityTimer();
    });
    answerList.append(nextButton);
    return;
  }

  const evaluation = diagnosticEngine.evaluate(
    selectedDiscipline.id,
    diagnosticAnswers
  );
  completedDiagnostics.add(selectedDiscipline.id);
  showDiagnosticResult(evaluation);
}

function showDiagnosticResult(evaluation) {
  diagnosticResults.set(
    selectedDiscipline.id,
    {
      difficulty: evaluation.difficulty,
      correctCount: evaluation.correctCount
    }
  );
  adaptiveStates.set(
    selectedDiscipline.id,
    new EduQuizAdaptiveDifficulty(evaluation.difficulty)
  );

  evaluation.xpEvents.forEach((event) => {
    xpEngine.addEvent(event);
  });
  updateGamificationSummary();
  persistProgress();

  const answerList = document.getElementById("diagnostic-answer-list");
  const result = document.getElementById("diagnostic-result");
  const progress = document.getElementById("diagnostic-progress");

  answerList.replaceChildren();
  progress.textContent = "Diagnóstico concluído";
  result.hidden = false;
  result.textContent =
    `Resultado provisório: ${evaluation.correctCount} de 3 acertos. ` +
    `Dificuldade inicial indicada: ${DIFFICULTY_LABELS[evaluation.difficulty]}. ` +
    `Este resultado não desbloqueia capítulos.`;

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "primary-button quiz-next-button";
  backButton.textContent = "Voltar ao mapa";
  backButton.addEventListener("click", () => {
    navigationHistory = [];
    showScreen("chapters");
    updateDiagnosticButton();
  });
  answerList.append(backButton);
}

let currentAssessmentChapter = 1;

function openAssessment(chapterNumber = 1) {
  if (!selectedDiscipline) return;

  currentAssessmentChapter = chapterNumber;
  const key = `${selectedDiscipline.id}:chapter:${chapterNumber}`;
  const state = chapterStates.get(key);

  if (state?.approved) {
    return;
  }

  const initialQuestions = EduQuizData.assessments.filter(
    (question) =>
      question.disciplineId === selectedDiscipline.id &&
      question.chapterNumber === chapterNumber
  );
  const recoveryQuestions = EduQuizData.recoveryAssessments.filter(
    (question) =>
      question.disciplineId === selectedDiscipline.id &&
      question.chapterNumber === chapterNumber
  );

  if (initialQuestions.length !== 10 || recoveryQuestions.length !== 10) {
    return;
  }

  if (state?.recoveryAttemptUsed) {
    return;
  }

  assessmentMode = state?.initialAttemptUsed ? "recovery" : "initial";
  assessmentEngine = new EduQuizAssessmentEngine(
    initialQuestions,
    recoveryQuestions
  );
  if (state?.initialAttemptUsed) {
    assessmentEngine.initialResult =
      state.history?.initial || {
        category: "assessment",
        approved: false
      };
  }
  assessmentAnswers = [];
  assessmentPosition = 0;
  navigationHistory.push("chapters");
  showScreen("assessment");
  renderAssessmentQuestion();
}

function renderAssessmentQuestion() {
  const questions =
    assessmentMode === "recovery"
      ? EduQuizData.recoveryAssessments.filter(
          (question) =>
            question.disciplineId === selectedDiscipline.id &&
            question.chapterNumber === currentAssessmentChapter
        )
      : EduQuizData.assessments.filter(
          (question) =>
            question.disciplineId === selectedDiscipline.id &&
            question.chapterNumber === currentAssessmentChapter
        );

  activeAssessmentQuestions = questions;
  const question = questions[assessmentPosition];
  const title = document.getElementById("assessment-title");
  const copy = document.getElementById("assessment-copy");
  const progress = document.getElementById("assessment-progress");
  const category = document.getElementById("assessment-category");
  const answerList = document.getElementById("assessment-answer-list");

  category.textContent =
    assessmentMode === "recovery"
      ? "Recuperação provisória — não revisada"
      : "Avaliação provisória — não revisada";
  progress.textContent =
    `Questão ${assessmentPosition + 1} de ${questions.length}`;
  title.textContent = question.statement;
  copy.textContent = question.context;
  answerList.replaceChildren();

  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () =>
      submitAssessmentAnswer(optionIndex)
    );
    answerList.append(button);
  });
}

function submitAssessmentAnswer(answerIndex) {
  assessmentAnswers.push(answerIndex);
  const answerList = document.getElementById("assessment-answer-list");
  const question = activeAssessmentQuestions[assessmentPosition];
  Array.from(answerList.querySelectorAll("button")).forEach((button, index) => {
    button.disabled = true;
    button.classList.toggle("is-correct", index === question.correctAnswerIndex);
    button.classList.toggle("is-selected", index === answerIndex);
  });
  document.getElementById("assessment-copy").textContent =
    answerIndex === question.correctAnswerIndex
      ? `Resposta correta. ${question.explanation}`
      : `Resposta incorreta. ${question.explanation}`;

  if (answerIndex === question.correctAnswerIndex) {
    if (assessmentMode === "recovery") {
      xpEngine.addAlternativeQuestionCorrect(question.sourceQuestionId);
    } else {
      xpEngine.addMainQuestionCorrect(question.sourceQuestionId);
    }
    updateGamificationSummary();
  }

  if (assessmentPosition < activeAssessmentQuestions.length - 1) {
    assessmentPosition += 1;
    const nextButton = document.createElement("button");
    nextButton.type = "button";
    nextButton.className = "primary-button quiz-next-button";
    nextButton.textContent = "Próxima questão";
    nextButton.addEventListener("click", () => {
      if (activityTimer) activityTimer.stop();
      renderAssessmentQuestion();
      startActivityTimer();
    });
    answerList.append(nextButton);
    return;
  }

  const key = `${selectedDiscipline.id}:chapter:${currentAssessmentChapter}`;
  let result;

  if (assessmentMode === "initial") {
    result = assessmentEngine.evaluateInitial(assessmentAnswers);
    chapterStates.set(key, {
      initialAttemptUsed: true,
      recoveryAttemptUsed: false,
      approved: result.approved,
      history: assessmentEngine.getHistory()
    });
  } else {
    result = assessmentEngine.evaluateRecovery(assessmentAnswers);
    chapterStates.set(key, {
      initialAttemptUsed: true,
      recoveryAttemptUsed: true,
      approved: result.approved,
      history: assessmentEngine.getHistory()
    });
  }

  if (result.approved) {
    unlockEngine.approveChapter(
      selectedDiscipline.id,
      currentAssessmentChapter
    );
    xpEngine.addChapterBonus(
      selectedDiscipline.id,
      currentAssessmentChapter
    );
  }
  updateGamificationSummary();
  persistProgress();

  showAssessmentResult(result);
}

function showAssessmentResult(result) {
  const resultBox = document.getElementById("assessment-result");
  const answerList = document.getElementById("assessment-answer-list");
  const progress = document.getElementById("assessment-progress");

  progress.textContent = "Resultado registrado";
  answerList.replaceChildren();
  resultBox.hidden = false;

  if (result.approved) {
    resultBox.textContent =
      `Resultado: ${result.correctCount} de ${result.totalCount} acertos ` +
      `(${result.percentage}%). Capítulo aprovado provisoriamente.`;
  } else if (assessmentMode === "initial") {
    resultBox.textContent =
      `Resultado: ${result.correctCount} de ${result.totalCount} acertos ` +
      `(${result.percentage}%). Você pode revisar o conteúdo e fazer uma recuperação.`;
  } else {
    resultBox.textContent =
      `Resultado da recuperação: ${result.correctCount} de ${result.totalCount} ` +
      `acertos (${result.percentage}%). Este capítulo permanece pendente.`;
  }

  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "primary-button quiz-next-button";
  backButton.textContent = "Voltar ao mapa";
  backButton.addEventListener("click", () => {
    navigationHistory = [];
    showScreen("chapters");
    renderChapters();
  });
  answerList.append(backButton);
}

function updateGamificationSummary() {
  if (!gamificationEnabled) {
    return;
  }

  const xp = xpEngine.getTotal();
  const level = levelEngine.getLevel(xp);
  const xpSummary = document.getElementById("xp-summary");
  xpSummary.textContent = `${xp} XP`;
  xpSummary.title = `XP acumulado: ${xp}`;
  document.getElementById("level-summary").textContent =
    level.pending ? "Nível pendente" : level.label;
  const progressFill = document.getElementById("xp-progress-fill");
  const progressTrack = document.getElementById("xp-progress-track");
  const visualProgress = Math.min(xp, 100);
  progressFill.style.width = `${visualProgress}%`;
  progressTrack.setAttribute("aria-valuenow", String(visualProgress));
  progressTrack.setAttribute(
    "aria-valuetext",
    `${xp} XP acumulados`
  );
  document.getElementById("medal-summary").hidden =
    !unlockEngine.isFinalMedalEarned();
}

function setGamificationEnabled(enabled, persist = true) {
  gamificationEnabled = enabled;
  document.getElementById("gamification-summary").hidden = !enabled;
  const toggle = document.getElementById("gamification-toggle");
  const label = enabled ? "Ocultar recompensas" : "Mostrar recompensas";
  toggle.setAttribute("aria-label", label);
  toggle.querySelector(".header-button__text").textContent = label;
  if (enabled) {
    updateGamificationSummary();
  }
  if (persist && typeof EduQuizStorage !== "undefined") {
    persistProgress();
  }
}

function goBack() {
  const previousScreen = navigationHistory.pop();

  if (previousScreen) {
    showScreen(previousScreen);
    return;
  }

  if (currentScreen === "chapters" || currentScreen === "question") {
    showScreen("disciplines");
  } else if (currentScreen === "disciplines") {
    showScreen("home");
  }
}

document.addEventListener("click", (event) => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) {
    return;
  }

  const action = actionElement.dataset.action;
  if (action === "home") {
    navigationHistory = [];
    showScreen("home");
  } else if (action === "disciplines") {
    openDisciplines();
  } else if (action === "back") {
    goBack();
  }
});

document
  .getElementById("diagnostic-button")
  .addEventListener("click", openDiagnostic);
document
  .getElementById("gamification-toggle")
  .addEventListener("click", () =>
    setGamificationEnabled(!gamificationEnabled)
  );
document
  .getElementById("theme-toggle")
  .addEventListener("click", () => {
    preferences.theme = preferences.theme === "dark" ? "light" : "dark";
    applyPreferences();
    persistProgress();
  });
document
  .getElementById("settings-toggle")
  .addEventListener("click", (event) => {
    const button = event.currentTarget;
    const panel = document.getElementById("settings-panel");
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isExpanded));
    panel.hidden = isExpanded;
  });
document
  .getElementById("export-backup")
  .addEventListener("click", exportProgress);
document
  .getElementById("import-backup")
  .addEventListener("change", (event) => importProgress(event.target.files[0]));
document
  .getElementById("timer-duration")
  .querySelectorAll("[data-value]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      preferences.timerDuration = button.dataset.value;
      setSegmentedPreference("timer-duration", preferences.timerDuration);
      persistProgress();
      if (
        currentScreen === "question" ||
        currentScreen === "diagnostic" ||
        currentScreen === "assessment"
      ) {
        startActivityTimer();
      }
    });
  });
document
  .getElementById("text-size")
  .querySelectorAll("[data-value]")
  .forEach((button) => {
    button.addEventListener("click", () => {
      preferences.textSize = button.dataset.value;
      applyPreferences();
      persistProgress();
    });
  });
document
  .getElementById("reduce-motion")
  .addEventListener("change", (event) => {
    preferences.reduceMotion = event.target.checked;
    applyPreferences();
    persistProgress();
  });
document
  .getElementById("high-contrast")
  .addEventListener("change", (event) => {
    preferences.highContrast = event.target.checked;
    applyPreferences();
    persistProgress();
  });
document
  .getElementById("sound-enabled")
  .addEventListener("change", (event) => {
    preferences.soundEnabled = event.target.checked;
    persistProgress();
  });
document.querySelectorAll(".timer-pause").forEach((button) => {
  button.addEventListener("click", () => toggleActivityPause(button));
});

document.documentElement.dataset.app = "eduquiz";
restoreProgress();
renderDisciplines();

function initializePageMotion() {
  const preloader = document.querySelector(".preloader");
  if (preloader) {
    window.setTimeout(() => {
      preloader.classList.add("is-leaving");
      window.setTimeout(() => preloader.remove(), 720);
    }, 650);
  }

  const header = document.querySelector(".app-header");
  let lastScrollY = window.scrollY;
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 120 && currentScrollY > lastScrollY + 6) {
        header.classList.add("is-hidden");
      } else if (currentScrollY < lastScrollY - 6 || currentScrollY < 80) {
        header.classList.remove("is-hidden");
      }
      lastScrollY = currentScrollY;
      ticking = false;
    });
  }, { passive: true });

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!finePointer.matches || preferences.reduceMotion || reducedMotion) return;

  const glow = document.querySelector(".cursor-glow");
  let targetX = -300;
  let targetY = -300;
  let glowX = -300;
  let glowY = -300;

  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX - 130;
    targetY = event.clientY - 130;
  }, { passive: true });

  function animateGlow() {
    glowX += (targetX - glowX) * 0.12;
    glowY += (targetY - glowY) * 0.12;
    glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
    window.requestAnimationFrame(animateGlow);
  }
  window.requestAnimationFrame(animateGlow);

  document.querySelectorAll("[data-magnetic='true'], .primary-button").forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      element.style.transform = `translate3d(${x * 0.08}px, ${y * 0.08}px, 0)`;
    });
    element.addEventListener("mouseleave", () => {
      element.style.transform = "";
    });
  });
}

initializePageMotion();
