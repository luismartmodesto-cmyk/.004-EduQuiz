(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizUnlockEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class UnlockEngine {
    constructor() {
      this.approvedChapters = new Set();
    }

    approveChapter(disciplineId, chapterNumber) {
      if (!disciplineId || !Number.isInteger(chapterNumber) || chapterNumber < 1) {
        throw new Error("Capítulo inválido.");
      }
      this.approvedChapters.add(`${disciplineId}:${chapterNumber}`);
    }

    isChapterApproved(disciplineId, chapterNumber) {
      return this.approvedChapters.has(`${disciplineId}:${chapterNumber}`);
    }

    isChapterUnlocked(disciplineId, chapterNumber) {
      if (chapterNumber === 1) {
        return true;
      }
      return this.isChapterApproved(disciplineId, chapterNumber - 1);
    }

    getApprovedCount() {
      return this.approvedChapters.size;
    }

    isFinalMedalEarned() {
      return this.approvedChapters.size >= 6;
    }
  }

  return UnlockEngine;
});
