(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizAdaptiveDifficulty = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DIFFICULTIES = ["easy", "medium", "hard"];

  class AdaptiveDifficulty {
    constructor(initialDifficulty = "easy") {
      if (!DIFFICULTIES.includes(initialDifficulty)) {
        throw new Error("Dificuldade inicial inválida.");
      }

      this.difficulty = initialDifficulty;
      this.history = [];
      this.newResponses = 0;
      this.lastChange = null;
    }

    getDifficulty() {
      return this.difficulty;
    }

    getHistory() {
      return this.history.slice();
    }

    getNewResponseCount() {
      return this.newResponses;
    }

    restoreState(difficulty, history, newResponses) {
      if (!DIFFICULTIES.includes(difficulty)) {
        throw new Error("Dificuldade salva inválida.");
      }
      if (
        !Array.isArray(history) ||
        !history.every((result) => typeof result === "boolean") ||
        !Number.isInteger(newResponses) ||
        newResponses < 0
      ) {
        throw new Error("Estado adaptativo salvo inválido.");
      }

      this.difficulty = difficulty;
      this.history = history.slice(-5);
      this.newResponses = newResponses;
    }

    recordResponse(isCorrect, availableDifficulties) {
      if (typeof isCorrect !== "boolean") {
        throw new Error("A resposta válida deve ser verdadeira ou falsa.");
      }

      this.history.push(isCorrect);
      if (this.history.length > 5) {
        this.history.shift();
      }
      this.newResponses += 1;

      if (this.newResponses < 3) {
        return {
          changed: false,
          difficulty: this.difficulty,
          reason: "Histórico insuficiente para ajuste"
        };
      }

      if (this.history.length < 3) {
        return {
          changed: false,
          difficulty: this.difficulty,
          reason: "Histórico insuficiente para ajuste"
        };
      }

      const percentage =
        this.history.filter((result) => result).length /
        this.history.length *
        100;

      this.newResponses = 0;
      let target = this.difficulty;

      if (percentage < 50) {
        target = DIFFICULTIES[Math.max(0, DIFFICULTIES.indexOf(this.difficulty) - 1)];
      } else if (percentage >= 80) {
        target = DIFFICULTIES[Math.min(2, DIFFICULTIES.indexOf(this.difficulty) + 1)];
      }

      const available = Array.isArray(availableDifficulties)
        ? availableDifficulties
        : [];

      if (target !== this.difficulty && !available.includes(target)) {
        return {
          changed: false,
          difficulty: this.difficulty,
          reason: "Dificuldade indicada sem questões disponíveis"
        };
      }

      if (target === this.difficulty) {
        return {
          changed: false,
          difficulty: this.difficulty,
          reason: "Dificuldade mantida"
        };
      }

      const previousDifficulty = this.difficulty;
      this.difficulty = target;
      this.lastChange = {
        from: previousDifficulty,
        to: target,
        percentage,
        responses: this.history.length
      };

      return {
        changed: true,
        difficulty: target,
        reason:
          target === "easy"
            ? "Dificuldade reduzida"
            : "Dificuldade aumentada",
        percentage
      };
    }
  }

  return AdaptiveDifficulty;
});
