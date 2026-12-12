(function (root, factory) {
  const backup = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = backup;
  }
  root.EduQuizBackupImport = backup;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DISCIPLINES = new Set(["portugues", "matematica", "ciencias"]);
  const XP_RULES = new Map([
    ["main-question-correct", 5],
    ["alternative-question-correct", 5],
    ["diagnostic-question-correct", 5],
    ["chapter-approved-bonus", 20]
  ]);

  function parseJson(text) {
    if (typeof text !== "string" || text.trim() === "") {
      return { ok: false, reason: "O arquivo está vazio." };
    }

    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (error) {
      return { ok: false, reason: "O arquivo não contém JSON válido." };
    }

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      parsed.version !== 1
    ) {
      return { ok: false, reason: "Versão ou estrutura do backup incompatíveis." };
    }

    const validation = validateReferences(parsed);
    if (!validation.ok) {
      return validation;
    }

    const normalized = normalize(parsed);
    return { ok: true, state: normalized, totalXp: calculateXp(normalized) };
  }

  function validateReferences(state) {
    if (
      !Array.isArray(state.diagnostics) ||
      !Array.isArray(state.adaptive) ||
      !Array.isArray(state.chapters) ||
      !Array.isArray(state.xpEvents) ||
      typeof state.gamificationEnabled !== "boolean"
    ) {
      return { ok: false, reason: "Estrutura de progresso inválida." };
    }
    if (state.preferences !== undefined) {
      const preferences = state.preferences;
      if (
        !preferences ||
        !["30", "60", "120", "off"].includes(preferences.timerDuration) ||
        !["normal", "large"].includes(preferences.textSize) ||
        typeof preferences.reduceMotion !== "boolean" ||
        typeof preferences.highContrast !== "boolean" ||
        typeof preferences.soundEnabled !== "boolean" ||
        (preferences.theme !== undefined &&
          !["light", "dark"].includes(preferences.theme))
      ) {
        return { ok: false, reason: "Preferências de uso inválidas no backup." };
      }
    }

    for (const diagnostic of state.diagnostics) {
      if (
        !diagnostic ||
        typeof diagnostic.disciplineId !== "string" ||
        !DISCIPLINES.has(diagnostic.disciplineId) ||
        !["easy", "medium", "hard"].includes(diagnostic.difficulty) ||
        !Number.isInteger(diagnostic.correctCount) ||
        diagnostic.correctCount < 0 ||
        diagnostic.correctCount > 3
      ) {
        return { ok: false, reason: "Diagnóstico inválido no backup." };
      }
    }

    for (const adaptive of state.adaptive) {
      if (
        !adaptive ||
        typeof adaptive.disciplineId !== "string" ||
        !DISCIPLINES.has(adaptive.disciplineId) ||
        !["easy", "medium", "hard"].includes(adaptive.difficulty) ||
        !Array.isArray(adaptive.history) ||
        adaptive.history.length > 5 ||
        !adaptive.history.every((item) => typeof item === "boolean") ||
        !Number.isInteger(adaptive.newResponses) ||
        adaptive.newResponses < 0 ||
        adaptive.newResponses > 2
      ) {
        return { ok: false, reason: "Estado adaptativo inválido no backup." };
      }
    }

    const chapterKeys = new Set();
    for (const chapter of state.chapters) {
      if (
        !chapter ||
        typeof chapter.key !== "string" ||
        !/^(portugues|matematica|ciencias):chapter:[1-2]$/.test(chapter.key) ||
        chapterKeys.has(chapter.key) ||
        typeof chapter.initialAttemptUsed !== "boolean" ||
        typeof chapter.recoveryAttemptUsed !== "boolean" ||
        typeof chapter.approved !== "boolean"
      ) {
        return { ok: false, reason: "Referência de capítulo inválida no backup." };
      }
      if (chapter.recoveryAttemptUsed && !chapter.initialAttemptUsed) {
        return { ok: false, reason: "Recuperação sem avaliação inicial no backup." };
      }
      if (chapter.history !== undefined) {
        const history = chapter.history;
        const validInitial = isAssessmentResult(history?.initial, "assessment");
        const validRecovery =
          history?.recovery === null ||
          isAssessmentResult(history?.recovery, "recovery");
        const hasRecovery = history?.recovery !== null;

        if (
          !validInitial ||
          !validRecovery ||
          !chapter.initialAttemptUsed ||
          chapter.recoveryAttemptUsed !== hasRecovery ||
          (hasRecovery && history.initial.approved) ||
          chapter.approved !==
            (history.initial.approved || Boolean(history.recovery?.approved))
        ) {
          return { ok: false, reason: "Histórico de avaliação inválido no backup." };
        }
      }
      chapterKeys.add(chapter.key);
    }

    const eventIds = new Set();
    for (const event of state.xpEvents) {
      if (
        !event ||
        typeof event.id !== "string" ||
        event.id.trim() === "" ||
        eventIds.has(event.id) ||
        typeof event.rule !== "string" ||
        !XP_RULES.has(event.rule) ||
        event.value !== XP_RULES.get(event.rule)
      ) {
        return { ok: false, reason: "Evento de XP inválido ou duplicado no backup." };
      }
      eventIds.add(event.id);
    }

    return { ok: true, reason: "" };
  }

  function isAssessmentResult(result, category) {
    if (
      !result ||
      typeof result !== "object" ||
      Array.isArray(result) ||
      result.category !== category
    ) {
      return false;
    }

    if (
      category === "assessment" &&
      result.approved === false &&
      result.correctCount === undefined
    ) {
      return true;
    }

    return (
      Number.isInteger(result.correctCount) &&
      Number.isInteger(result.totalCount) &&
      result.totalCount > 0 &&
      result.correctCount >= 0 &&
      result.correctCount <= result.totalCount &&
      result.percentage === result.correctCount / result.totalCount * 100 &&
      typeof result.approved === "boolean" &&
      result.approved === (result.percentage >= 70)
    );
  }

  function normalize(state) {
    const xpEvents = [];
    const eventIds = new Set();

    state.xpEvents.forEach((event) => {
      if (!eventIds.has(event.id)) {
        eventIds.add(event.id);
        xpEvents.push({
          id: event.id,
          value: event.value,
          rule: event.rule
        });
      }
    });

    return {
      version: 1,
      diagnostics: state.diagnostics.map((item) => ({ ...item })),
      adaptive: state.adaptive.map((item) => ({
        ...item,
        history: item.history.slice(-5)
      })),
      chapters: state.chapters.map((item) => ({ ...item })),
      xpEvents,
      gamificationEnabled: state.gamificationEnabled,
      preferences: state.preferences || {
        timerDuration: "60",
        textSize: "normal",
        reduceMotion: false,
        highContrast: false,
        soundEnabled: false,
        theme: "light",
        pausedTimerRemaining: null
      }
    };
  }

  function calculateXp(state) {
    return state.xpEvents.reduce((total, event) => total + event.value, 0);
  }

  return { parseJson, validateReferences, normalize, calculateXp };
});
