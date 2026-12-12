(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizXpEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class XpEngine {
    constructor() {
      this.events = new Map();
    }

    addEvent(event) {
      if (
        !event ||
        typeof event.id !== "string" ||
        !Number.isInteger(event.value) ||
        event.value < 0 ||
        typeof event.rule !== "string"
      ) {
        throw new Error("Evento de XP inválido.");
      }

      if (this.events.has(event.id)) {
        return {
          added: false,
          xp: this.getTotal()
        };
      }

      this.events.set(event.id, Object.freeze({ ...event }));
      return {
        added: true,
        xp: this.getTotal()
      };
    }

    addMainQuestionCorrect(questionId) {
      return this.addEvent({
        id: `main-question:${questionId}:correct`,
        value: 5,
        rule: "main-question-correct"
      });
    }

    addAlternativeQuestionCorrect(questionId) {
      return this.addEvent({
        id: `alternative-question:${questionId}:correct`,
        value: 5,
        rule: "alternative-question-correct"
      });
    }

    addDiagnosticCorrect(disciplineId, questionId) {
      return this.addEvent({
        id: `diagnostic:${disciplineId}:${questionId}:correct`,
        value: 5,
        rule: "diagnostic-question-correct"
      });
    }

    addChapterBonus(disciplineId, chapterNumber) {
      return this.addEvent({
        id: `chapter:${disciplineId}:${chapterNumber}:approved`,
        value: 20,
        rule: "chapter-approved-bonus"
      });
    }

    getTotal() {
      return Array.from(this.events.values()).reduce(
        (total, event) => total + event.value,
        0
      );
    }

    getEvents() {
      return Array.from(this.events.values());
    }
  }

  return XpEngine;
});
