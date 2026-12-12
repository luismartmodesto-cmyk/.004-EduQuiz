(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = engine;
  }
  root.EduQuizLevelEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class LevelEngine {
    constructor(thresholds = [null, null, null, null, null, null, null, null]) {
      if (!Array.isArray(thresholds) || thresholds.length !== 8) {
        throw new Error("A configuração deve conter oito níveis.");
      }

      this.thresholds = thresholds.slice();
    }

    getLevel(xp) {
      if (!Number.isInteger(xp) || xp < 0) {
        throw new Error("XP inválido.");
      }

      const pending = this.thresholds.some((threshold) => threshold === null);
      if (pending) {
        return {
          level: null,
          label: "Pendente",
          pending: true
        };
      }

      let level = 1;
      this.thresholds.forEach((threshold, index) => {
        if (xp >= threshold) {
          level = index + 1;
        }
      });
      return {
        level,
        label: `Nível ${level}`,
        pending: false
      };
    }
  }

  return LevelEngine;
});
