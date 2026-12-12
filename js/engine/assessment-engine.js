(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizAssessmentEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class AssessmentEngine {
    constructor(initialQuestions, recoveryQuestions) {
      if (!Array.isArray(initialQuestions) || initialQuestions.length === 0) {
        throw new Error("A avaliação inicial deve conter questões.");
      }
      if (!Array.isArray(recoveryQuestions) || recoveryQuestions.length === 0) {
        throw new Error("A recuperação deve conter questões alternativas.");
      }

      this.initialQuestions = initialQuestions;
      this.recoveryQuestions = recoveryQuestions;
      this.initialAnswers = [];
      this.recoveryAnswers = [];
      this.recoveryAttemptUsed = false;
      this.initialResult = null;
      this.recoveryResult = null;
    }

    calculatePercentage(correctCount, totalCount) {
      if (
        !Number.isInteger(correctCount) ||
        !Number.isInteger(totalCount) ||
        correctCount < 0 ||
        totalCount <= 0 ||
        correctCount > totalCount
      ) {
        throw new Error("Resultado de avaliação inválido.");
      }

      return (correctCount / totalCount) * 100;
    }

    evaluateInitial(answers) {
      if (this.initialResult) {
        throw new Error("A avaliação inicial já foi registrada.");
      }
      if (!Array.isArray(answers) || answers.length !== this.initialQuestions.length) {
        throw new Error("A avaliação exige uma resposta para cada questão.");
      }

      const correctCount = this.countCorrect(this.initialQuestions, answers);
      const percentage = this.calculatePercentage(
        correctCount,
        this.initialQuestions.length
      );
      const approved = percentage >= 70;

      this.initialAnswers = answers.slice();
      this.initialResult = {
        category: "assessment",
        correctCount,
        totalCount: this.initialQuestions.length,
        percentage,
        approved
      };

      return this.initialResult;
    }

    evaluateRecovery(answers) {
      if (!this.initialResult) {
        throw new Error("A recuperação exige uma avaliação inicial.");
      }
      if (this.initialResult.approved) {
        throw new Error("Não existe recuperação após aprovação.");
      }
      if (this.recoveryAttemptUsed) {
        throw new Error("A recuperação já foi utilizada.");
      }
      if (!Array.isArray(answers) || answers.length !== this.recoveryQuestions.length) {
        throw new Error("A recuperação exige uma resposta para cada questão.");
      }

      this.recoveryAttemptUsed = true;
      const correctCount = this.countCorrect(this.recoveryQuestions, answers);
      const percentage = this.calculatePercentage(
        correctCount,
        this.recoveryQuestions.length
      );
      const approved = percentage >= 70;

      this.recoveryAnswers = answers.slice();
      this.recoveryResult = {
        category: "recovery",
        correctCount,
        totalCount: this.recoveryQuestions.length,
        percentage,
        approved
      };

      return this.recoveryResult;
    }

    countCorrect(questions, answers) {
      return questions.reduce((count, question, index) => {
        const answerIndex = answers[index];
        if (
          !Number.isInteger(answerIndex) ||
          answerIndex < 0 ||
          answerIndex >= question.options.length
        ) {
          throw new Error("Resposta de avaliação inválida.");
        }
        return count + (answerIndex === question.correctAnswerIndex ? 1 : 0);
      }, 0);
    }

    isChapterApproved() {
      if (this.initialResult && this.initialResult.approved) {
        return true;
      }
      return Boolean(this.recoveryResult && this.recoveryResult.approved);
    }

    canAttemptRecovery() {
      return Boolean(
        this.initialResult &&
        !this.initialResult.approved &&
        !this.recoveryAttemptUsed
      );
    }

    getHistory() {
      return {
        initial: this.initialResult,
        recovery: this.recoveryResult
      };
    }
  }

  return AssessmentEngine;
});
