"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const DiagnosticEngine = require("../../js/engine/diagnostic-engine.js");
const AdaptiveDifficulty = require("../../js/engine/adaptive-difficulty.js");

const questions = [
  {
    id: "d-1",
    options: ["a", "b"],
    correctAnswerIndex: 0
  },
  {
    id: "d-2",
    options: ["a", "b"],
    correctAnswerIndex: 1
  },
  {
    id: "d-3",
    options: ["a", "b"],
    correctAnswerIndex: 0
  }
];

test("0 acertos define dificuldade facil", () => {
  assert.equal(DiagnosticEngine.calculateInitialDifficulty(0), "easy");
});

test("1 acerto define dificuldade facil", () => {
  assert.equal(DiagnosticEngine.calculateInitialDifficulty(1), "easy");
});

test("2 acertos definem dificuldade media", () => {
  assert.equal(DiagnosticEngine.calculateInitialDifficulty(2), "medium");
});

test("3 acertos definem dificuldade dificil", () => {
  assert.equal(DiagnosticEngine.calculateInitialDifficulty(3), "hard");
});

test("dificuldade do diagnóstico é aceita pelo motor adaptativo", () => {
  for (const correctCount of [0, 1, 2, 3]) {
    assert.doesNotThrow(
      () =>
        new AdaptiveDifficulty(
          DiagnosticEngine.calculateInitialDifficulty(correctCount)
        )
    );
  }
});

test("evento XP ocorre uma vez por acerto e nao por erro", () => {
  const engine = new DiagnosticEngine(questions);
  const result = engine.evaluate("matematica", [0, 1, 1]);

  assert.equal(result.correctCount, 2);
  assert.equal(result.difficulty, "medium");
  assert.equal(result.xpEvents.length, 2);
  assert.equal(
    new Set(result.xpEvents.map((event) => event.id)).size,
    result.xpEvents.length
  );
});

test("diagnostico exige exatamente tres questoes", () => {
  assert.throws(
    () => new DiagnosticEngine(questions.slice(0, 2)),
    /exatamente 3/
  );
});
