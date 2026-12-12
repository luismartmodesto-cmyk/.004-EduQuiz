(function (root, factory) {
  const storage = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = storage;
  }
  root.EduQuizStorage = storage;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STORAGE_KEY = "eduquiz.progress";
  const FORMAT_VERSION = 1;
  const DISCIPLINES = new Set(["portugues", "matematica", "ciencias"]);
  const XP_RULES = new Map([
    ["main-question-correct", 5],
    ["alternative-question-correct", 5],
    ["diagnostic-question-correct", 5],
    ["chapter-approved-bonus", 20]
  ]);

  function createEmptyState() {
    return {
      version: FORMAT_VERSION,
      diagnostics: [],
      adaptive: [],
      chapters: [],
      xpEvents: [],
      gamificationEnabled: true,
      preferences: {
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

  function isObject(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function isAssessmentResult(result, category) {
    if (!isObject(result) || result.category !== category) {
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

  function hasValidChapterHistory(chapter) {
    if (chapter.history === undefined) {
      return true;
    }

    const history = chapter.history;
    if (
      !isObject(history) ||
      !isAssessmentResult(history.initial, "assessment") ||
      (history.recovery !== null &&
        !isAssessmentResult(history.recovery, "recovery"))
    ) {
      return false;
    }

    const hasRecovery = history.recovery !== null;
    if (
      !chapter.initialAttemptUsed ||
      chapter.recoveryAttemptUsed !== hasRecovery ||
      (hasRecovery && history.initial.approved)
    ) {
      return false;
    }

    return chapter.approved ===
      (history.initial.approved || Boolean(history.recovery?.approved));
  }

  function validateState(value) {
    if (!isObject(value) || value.version !== FORMAT_VERSION) {
      return { valid: false, reason: "Versão ou estrutura incompatível." };
    }

    if (
      !Array.isArray(value.diagnostics) ||
      !Array.isArray(value.adaptive) ||
      !Array.isArray(value.chapters) ||
      !Array.isArray(value.xpEvents) ||
      typeof value.gamificationEnabled !== "boolean"
    ) {
      return { valid: false, reason: "Estrutura de progresso inválida." };
    }

    if (value.preferences !== undefined) {
      const preferences = value.preferences;
      if (
        !isObject(preferences) ||
        !["30", "60", "120", "off"].includes(preferences.timerDuration) ||
        !["normal", "large"].includes(preferences.textSize) ||
        typeof preferences.reduceMotion !== "boolean" ||
        typeof preferences.highContrast !== "boolean" ||
        typeof preferences.soundEnabled !== "boolean" ||
        (preferences.theme !== undefined &&
          !["light", "dark"].includes(preferences.theme))
      ) {
        return { valid: false, reason: "Preferências de uso inválidas." };
      }
    }

    const diagnosticDisciplines = new Set();
    for (const diagnostic of value.diagnostics) {
      if (
        !isObject(diagnostic) ||
        typeof diagnostic.disciplineId !== "string" ||
        !DISCIPLINES.has(diagnostic.disciplineId) ||
        diagnosticDisciplines.has(diagnostic.disciplineId) ||
        !["easy", "medium", "hard"].includes(diagnostic.difficulty) ||
        !Number.isInteger(diagnostic.correctCount) ||
        diagnostic.correctCount < 0 ||
        diagnostic.correctCount > 3
      ) {
        return { valid: false, reason: "Diagnóstico inválido." };
      }
      diagnosticDisciplines.add(diagnostic.disciplineId);
    }

    const adaptiveDisciplines = new Set();
    for (const adaptive of value.adaptive) {
      if (
        !isObject(adaptive) ||
        typeof adaptive.disciplineId !== "string" ||
        !DISCIPLINES.has(adaptive.disciplineId) ||
        adaptiveDisciplines.has(adaptive.disciplineId) ||
        !["easy", "medium", "hard"].includes(adaptive.difficulty) ||
        !Array.isArray(adaptive.history) ||
        adaptive.history.length > 5 ||
        !adaptive.history.every((result) => typeof result === "boolean") ||
        !Number.isInteger(adaptive.newResponses) ||
        adaptive.newResponses < 0 ||
        adaptive.newResponses > 2
      ) {
        return { valid: false, reason: "Adaptatividade inválida." };
      }
      adaptiveDisciplines.add(adaptive.disciplineId);
    }

    const chapterKeys = new Set();
    for (const chapter of value.chapters) {
      if (
        !isObject(chapter) ||
        typeof chapter.key !== "string" ||
        !/^(portugues|matematica|ciencias):chapter:[1-2]$/.test(chapter.key) ||
        chapterKeys.has(chapter.key) ||
        typeof chapter.initialAttemptUsed !== "boolean" ||
        typeof chapter.recoveryAttemptUsed !== "boolean" ||
        typeof chapter.approved !== "boolean" ||
        (chapter.recoveryAttemptUsed && !chapter.initialAttemptUsed) ||
        !hasValidChapterHistory(chapter)
      ) {
        return { valid: false, reason: "Estado de capítulo inválido." };
      }
      chapterKeys.add(chapter.key);
    }

    const eventIds = new Set();
    for (const event of value.xpEvents) {
      if (
        !isObject(event) ||
        typeof event.id !== "string" ||
        eventIds.has(event.id) ||
        event.id.trim() === "" ||
        !XP_RULES.has(event.rule) ||
        event.value !== XP_RULES.get(event.rule)
      ) {
        return { valid: false, reason: "Eventos de XP inválidos." };
      }
      eventIds.add(event.id);
    }

    return { valid: true, reason: "" };
  }

  function load(storageArea) {
    if (!storageArea) {
      return {
        ok: false,
        state: createEmptyState(),
        reason: "Armazenamento indisponível."
      };
    }

    let raw;
    try {
      raw = storageArea.getItem(STORAGE_KEY);
    } catch (error) {
      return {
        ok: false,
        state: createEmptyState(),
        reason: "Não foi possível ler o progresso salvo."
      };
    }

    if (raw === null) {
      return { ok: true, state: createEmptyState(), reason: "Nenhum progresso salvo." };
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      return {
        ok: false,
        state: createEmptyState(),
        reason: "Os dados locais estão corrompidos."
      };
    }

    const validation = validateState(parsed);
    if (!validation.valid) {
      return {
        ok: false,
        state: createEmptyState(),
        reason: validation.reason
      };
    }

    return { ok: true, state: parsed, reason: "" };
  }

  function save(storageArea, state) {
    const validation = validateState(state);
    if (!validation.valid) {
      return { ok: false, reason: validation.reason };
    }

    try {
      storageArea.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true, reason: "" };
    } catch (error) {
      return {
        ok: false,
        reason: "Não foi possível gravar o progresso local."
      };
    }
  }

  return {
    STORAGE_KEY,
    FORMAT_VERSION,
    createEmptyState,
    validateState,
    load,
    save
  };
});
