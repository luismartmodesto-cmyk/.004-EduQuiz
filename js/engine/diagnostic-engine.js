(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizDiagnosticEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function calculateInitialDifficulty(correctCount) {
    if (!Number.isInteger(correctCount) || correctCount < 0 || correctCount > 3) {
      throw new Error("O número de acertos deve estar entre 0 e 3.");
    }

    if (correctCount <= 1) {
      return "easy";
    }
    if (correctCount === 2) {
      return "medium";
    }
    return "hard";
  }

  class DiagnosticEngine {
    constructor(questions) {
      if (!Array.isArray(questions) || questions.length !== 3) {
        throw new Error("O diagnóstico deve conter exatamente 3 questões.");
      }

      const ids = new Set();
      questions.forEach((question) => {
        if (
          !question.id ||
          ids.has(question.id) ||
          !Array.isArray(question.options) ||
          question.options.length === 0 ||
          !Number.isInteger(question.correctAnswerIndex) ||
          question.correctAnswerIndex < 0 ||
          question.correctAnswerIndex >= question.options.length
        ) {
          throw new Error("Questão diagnóstica inválida.");
        }
        ids.add(question.id);
      });

      this.questions = questions;
    }

    evaluate(disciplineId, answers) {
      if (
        !disciplineId ||
        !Array.isArray(answers) ||
        answers.length !== this.questions.length
      ) {
        throw new Error("O diagnóstico deve receber uma resposta para cada questão.");
      }

      let correctCount = 0;
      const xpEvents = [];

      this.questions.forEach((question, index) => {
        const answerIndex = answers[index];
        if (!Number.isInteger(answerIndex)) {
          throw new Error("Todas as respostas do diagnóstico devem ser válidas.");
        }

        if (answerIndex === question.correctAnswerIndex) {
          correctCount += 1;
          xpEvents.push({
            id: `diagnostic:${disciplineId}:${question.id}:xp`,
            value: 5,
            rule: "diagnostic-question-correct"
          });
        }
      });

      return {
        disciplineId,
        category: "diagnostic",
        correctCount,
        difficulty: calculateInitialDifficulty(correctCount),
        xpEvents
      };
    }
  }

  DiagnosticEngine.calculateInitialDifficulty = calculateInitialDifficulty;
  return DiagnosticEngine;
});
