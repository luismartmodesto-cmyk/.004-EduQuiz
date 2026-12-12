"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const AdaptiveDifficulty = require("../../js/engine/adaptive-difficulty.js");

test("histórico insuficiente não ajusta dificuldade", () => {
  const engine = new AdaptiveDifficulty("easy");

  assert.equal(engine.recordResponse(false, ["easy", "medium"]).changed, false);
  assert.equal(engine.recordResponse(false, ["easy", "medium"]).changed, false);
  assert.equal(engine.getDifficulty(), "easy");
});

test("abaixo de 50 por cento reduz dificuldade até o limite", () => {
  const engine = new AdaptiveDifficulty("medium");

  engine.recordResponse(false, ["easy", "medium"]);
  engine.recordResponse(false, ["easy", "medium"]);
  const result = engine.recordResponse(false, ["easy", "medium"]);

  assert.equal(result.changed, true);
  assert.equal(result.difficulty, "easy");
  assert.equal(engine.recordResponse(false, ["easy"]).changed, false);
});

test("50 a 79 por cento mantém dificuldade", () => {
  const engine = new AdaptiveDifficulty("medium");

  engine.recordResponse(true, ["easy", "medium"]);
  engine.recordResponse(false, ["easy", "medium"]);
  const result = engine.recordResponse(true, ["easy", "medium"]);

  assert.equal(result.changed, false);
  assert.equal(result.difficulty, "medium");
});


test("80 por cento ou mais aumenta dificuldade", () => {
  const engine = new AdaptiveDifficulty("medium");

  engine.recordResponse(true, ["medium", "hard"]);
  engine.recordResponse(true, ["medium", "hard"]);
  const result = engine.recordResponse(true, ["medium", "hard"]);

  assert.equal(result.changed, true);
  assert.equal(result.difficulty, "hard");
});

test("janela usa as últimas cinco respostas", () => {
  const engine = new AdaptiveDifficulty("medium");

  [true, true, false, false, false].forEach((result) => {
    engine.recordResponse(result, ["easy", "medium", "hard"]);
  });

  assert.equal(engine.getHistory().length, 5);
});

test("limite máximo não aumenta além de difícil", () => {
  const engine = new AdaptiveDifficulty("hard");

  engine.recordResponse(true, ["hard"]);
  engine.recordResponse(true, ["hard"]);
  const result = engine.recordResponse(true, ["hard"]);

  assert.equal(result.changed, false);
  assert.equal(result.difficulty, "hard");
});

test("ausência da dificuldade indicada mantém a atual", () => {
  const engine = new AdaptiveDifficulty("easy");

  engine.recordResponse(true, ["easy"]);
  engine.recordResponse(true, ["easy"]);
  const result = engine.recordResponse(true, ["easy"]);

  assert.equal(result.changed, false);
  assert.equal(result.reason, "Dificuldade indicada sem questões disponíveis");
});
