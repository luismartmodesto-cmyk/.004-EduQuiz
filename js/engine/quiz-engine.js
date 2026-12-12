(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizQuizEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class QuizEngine {
    constructor(questions) {
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error("É necessário informar pelo menos uma questão.");
      }

      questions.forEach((question) => {
        if (
          !Array.isArray(question.options) ||
          question.options.length === 0 ||
          !Number.isInteger(question.correctAnswerIndex) ||
          question.correctAnswerIndex < 0 ||
          question.correctAnswerIndex >= question.options.length
        ) {
          throw new Error("Questão inválida no motor de quiz.");
        }
      });

      this.questions = questions;
      this.position = 0;
      this.answered = false;
    }

    getCurrentQuestion() {
      return this.questions[this.position];
    }

    getPosition() {
      return this.position;
    }

    getLength() {
      return this.questions.length;
    }

    hasNext() {
      return this.position < this.questions.length - 1;
    }

    submitAnswer(answerIndex) {
      if (this.answered || !Number.isInteger(answerIndex)) {
        return null;
      }

      const question = this.getCurrentQuestion();
      if (answerIndex < 0 || answerIndex >= question.options.length) {
        return null;
      }

      this.answered = true;
      return {
        isCorrect: answerIndex === question.correctAnswerIndex,
        correctAnswerIndex: question.correctAnswerIndex,
        explanation: question.explanation
      };
    }

    next() {
      if (!this.answered || !this.hasNext()) {
        return false;
      }

      this.position += 1;
      this.answered = false;
      return true;
    }
  }

  return QuizEngine;
});
